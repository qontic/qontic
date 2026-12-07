// Classical baseline in N-Slits: send marbles or a water wave through the same slits
// before sending electrons. Physics in classical-engine.js; this file draws it.
//
// The quantum engine is left untouched. While Marbles or Water wave is chosen, this
// module covers the canvas with its own picture, takes over Start / Stop / Reset, and
// hides the controls that only make sense for quantum particles (views, which-slit
// detectors, Nice fringes). The slit geometry comes from the quantum engine, so the
// slit count, open slits, width, separation, screen distance and wavelength sliders act
// on marbles and water too.
import {
  makeRng, drawMarble, flyMarble, binHits, huygensPoints, waveGrid, screenIntensity,
  waterLambdaPx, MARBLE_CM, cmPerPx,
} from './classical-engine.js?cache=te488';

// Okabe–Ito order, as the slit colours of the electron mode (colour-blind safe)
const SLIT_COLORS = ['#56b4e9', '#e69f00', '#009e73', '#f0e442', '#cc79a7', '#d55e00', '#8f9bff', '#e0e0a0'];

export function mountClassicalMode({ engine }) {
  const host = document.getElementById('canvas-container');
  const bar = document.getElementById('experiment-bar');
  if (!host || !bar || !engine?.layout) return null;

  // ---- controls ------------------------------------------------------------------------
  const pick = document.createElement('label');
  pick.className = 'classical-pick';
  pick.title = 'What goes through the slits. Marbles and Water wave show what ordinary particles and ordinary waves do with the same slits; Electrons is the quantum experiment.';
  pick.innerHTML = '<span>Send</span><select id="classical-source" aria-label="What is sent through the slits">'
    + '<option value="quantum">Electrons</option><option value="marbles">Marbles</option><option value="water">Water wave</option></select>';
  bar.prepend(pick);
  const select = pick.querySelector('select');
  const ptype = document.getElementById('particleType');
  const syncQuantumLabel = () => { select.options[0].textContent = ptype?.value === 'neutron' ? 'Neutrons' : 'Electrons'; };
  ptype?.addEventListener('change', syncQuantumLabel);
  syncQuantumLabel();

  const panel = document.createElement('div');
  panel.id = 'classical-panel';
  panel.hidden = true;
  panel.innerHTML = '<label class="cl-only-marbles" title="Colour each marble, and its part of the pile, by the slit it went through."><input type="checkbox" id="cl-by-slit"> Colour by slit</label>'
    + '<label class="cl-only-water" title="Draw the crest lines: straight before the wall, circles from each slit after it. Bright bands are where crests from different slits cross."><input type="checkbox" id="cl-crests"> Show crests</label>'
    + '<label class="cl-only-water cl-row" title="Which curve to draw on the right: the time-averaged intensity |ψ|² (what pairs with counts of marbles or electrons) or the amplitude |ψ| (the largest height the water reaches)."><span>Curve</span> <select id="cl-curve"><option value="int">Intensity |ψ|²</option><option value="amp">Amplitude |ψ|</option></select></label>'
    + '<label class="cl-only-water cl-row" title="Height of the incoming wave\'s crests above still water. The pattern does not move: the waves add, so doubling the height doubles |ψ| everywhere and multiplies |ψ|² by four."><span>Wave height</span> <input type="range" id="cl-height" min="0.1" max="0.8" step="0.05" value="0.5"> <output id="cl-height-val">0.50 cm</output></label>';
  (document.getElementById('slit-count-bar') || bar).after(panel);
  const bySlit = panel.querySelector('#cl-by-slit');
  const crests = panel.querySelector('#cl-crests');
  const curveSel = panel.querySelector('#cl-curve');
  const heightIn = panel.querySelector('#cl-height'), heightOut = panel.querySelector('#cl-height-val');
  // Wave height A (cm) of the incoming wave; the curves' scale is fixed at the largest A.
  const A_DEFAULT = 0.5, A_MAX = 0.8;
  const waveCm = () => { const v = +heightIn.value; return isFinite(v) && v > 0 ? v : A_DEFAULT; };
  const gain = () => waveCm() / A_DEFAULT;
  // 3D: the toolbar's 3D button (top right) switches the marbles / water 3D view while
  // they are shown; with Electrons it keeps its own job (the 3D wave surface).
  let threeOn = false, view3d = null, view3dLoading = null;
  const surfaceBtn = () => document.querySelector('.qontic-media-toolbar button[aria-label="3D wave surface"]');

  const cv = document.createElement('canvas');
  cv.id = 'classicalCanvas';
  cv.width = 800; cv.height = 600;
  cv.hidden = true;
  host.appendChild(cv);
  const ctx = cv.getContext('2d');

  const caption = document.createElement('p');
  caption.id = 'classical-caption';
  caption.className = 'classical-caption';
  caption.setAttribute('aria-live', 'polite');
  caption.hidden = true;
  host.after(caption);

  // ---- state ---------------------------------------------------------------------------
  let mode = 'quantum', running = false, raf = null, lastNow = null, passThrough = false;
  let t = 0, spawnDebt = 0, rng = makeRng(20270119);
  let flying = [], hits = [];          // marbles in the air; marbles on the screen {y, slit}
  let layoutKey = '', L = null, slitIds = [];
  let water = null;                     // {key, lambda, pts, grid, ref, screen, screenMax}
  const off = document.createElement('canvas');
  const offCtx = off.getContext('2d');

  const speed = () => { const v = +document.getElementById('animationStep')?.value; return isFinite(v) && v > 0 ? v / 2 : 1; };
  const bg = () => (window.teBackground?.() === 'black' ? '#000' : '#344f63');
  const light = () => document.body.classList.contains('qontic-light');

  function readLayout() {
    const g = engine.layout();
    if (!g) return false;
    const openings = g.openings.map((o, i) => ({ o, id: g.slitIds?.[i] ?? i })).sort((a, b) => a.o[0] - b.o[0]);
    const lamNm = +document.getElementById('wavelength')?.value || 50;
    const key = [g.width, g.height, g.wallX.toFixed(1), g.detectorX.toFixed(1), openings.map(({ o }) => o[0].toFixed(1) + ':' + o[1].toFixed(1)).join(','), lamNm, g.toCanvasX.toFixed(5), g.toCanvasY.toFixed(5)].join('|');
    if (key === layoutKey) return false;
    layoutKey = key;
    L = { width: g.width, height: g.height, sourceX: 0, wallX: g.wallX, screenX: g.detectorX, openings: openings.map(({ o }) => o) };
    slitIds = openings.map(({ id }) => id);
    L.lambda = waterLambdaPx(lamNm, g.toCanvasX, g.toCanvasY);
    L.sx = g.toCanvasX; L.sy = g.toCanvasY;
    L.cm = cmPerPx(g.width);                 // cm per canvas pixel
    L.r = MARBLE_CM / 2 / L.cm;              // marble radius in pixels
    updateUnits(true);
    return true;
  }

  function resetRun() {
    t = 0; spawnDebt = 0; flying = []; hits = []; rng = makeRng(20270119); lastNow = null;
  }

  // ---- water field (recomputed when the geometry or wavelength changes) ---------------
  function ensureWater() {
    if (!L) return;
    if (water && water.key === layoutKey) return;
    const pts = huygensPoints(L, L.lambda, 6);
    // About 15 grid points per wavelength (at least 1.5 px), only up to the screen.
    const step = Math.max(1.5, Math.min(3, L.lambda / 15));
    const grid = waveGrid({ ...L, width: L.screenX + 2 * step }, L.lambda, step, pts);
    // Display field. |psi| falls off as 1/sqrt(r) and is very large right at the slits,
    // so the picture shows D = psi/|psi| * (|psi|/ref)^GAMMA: the phase (crests and
    // troughs) is exact, the amplitude is compressed so that weak waves stay visible and
    // still water (|psi| near 0, the dark bands) stays still. ref = 90th percentile of |psi|.
    const GAMMA = 0.35;
    const mags = [];
    for (let i = 0; i < grid.re.length; i += 7) mags.push(Math.hypot(grid.re[i], grid.im[i]));
    mags.sort((a, b) => a - b);
    const ref = mags[Math.floor(mags.length * 0.9)] || 1;
    const compress = (re, im) => { const m = Math.hypot(re, im); if (!(m > 0)) return [0, 0]; const f = Math.pow(m / ref, GAMMA) / m; return [re * f, im * f]; };
    const dre = new Float32Array(grid.re.length), dim = new Float32Array(grid.re.length);
    for (let i = 0; i < dre.length; i++) { const [a, b] = compress(grid.re[i], grid.im[i]); dre[i] = a; dim[i] = b; }
    const screen = screenIntensity(L, L.lambda, 300, null, pts);
    let screenMax = 0; for (const v of screen) screenMax = Math.max(screenMax, v);
    // Complex field at the floats on the screen.
    const floats = [];
    for (let i = 0; i < 30; i++) {
      const y = (i + 0.5) / 30 * L.height;
      let re = 0, im = 0, k = 2 * Math.PI / L.lambda;
      for (const p of pts) { const r = Math.hypot(L.screenX - L.wallX, y - p.y), a = p.w / Math.sqrt(k * r); re += a * Math.cos(k * r); im += a * Math.sin(k * r); }
      const [dr, di] = compress(re, im);
      floats.push({ y, re: dr, im: di });
    }
    // Display field along the screen edge, for the cascade there (200 points).
    const edge = [];
    for (let i = 0; i < 200; i++) {
      const y = (i + 0.5) / 200 * L.height;
      let re = 0, im = 0; const k = 2 * Math.PI / L.lambda;
      for (const p of pts) { const r = Math.hypot(L.screenX - L.wallX, y - p.y), a = p.w / Math.sqrt(k * r); re += a * Math.cos(k * r); im += a * Math.sin(k * r); }
      const [dr, di] = compress(re, im);
      edge.push({ re: dr, im: di });
    }
    water = { key: layoutKey, pts, grid, dre, dim, ref: 1, screen, screenMax: screenMax || 1, floats, edge, img: null };
  }

  // ---- drawing -------------------------------------------------------------------------
  function drawWall() {
    const { wallX, openings, height } = L;
    ctx.save();
    ctx.strokeStyle = '#8a9bab'; ctx.lineWidth = 6; ctx.lineCap = 'butt';
    ctx.beginPath();
    let cursor = 0;
    for (const [a, b] of openings) { if (a > cursor) { ctx.moveTo(wallX, cursor); ctx.lineTo(wallX, a); } cursor = Math.max(cursor, b); }
    if (cursor < height) { ctx.moveTo(wallX, cursor); ctx.lineTo(wallX, height); }
    ctx.stroke();
    ctx.strokeStyle = '#81e7f5'; ctx.lineWidth = 1.5;
    for (const [a, b] of openings) { ctx.beginPath(); ctx.moveTo(wallX - 9, a); ctx.lineTo(wallX + 9, a); ctx.moveTo(wallX - 9, b); ctx.lineTo(wallX + 9, b); ctx.stroke(); }
    // screen (water only: marbles end in the bin trench)
    if (mode === 'marbles') { ctx.restore(); return; }
    ctx.strokeStyle = '#8a9bab'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(L.screenX, 0); ctx.lineTo(L.screenX, height); ctx.stroke();
    ctx.restore();
  }

  function label(text, x, y, align = 'left', color = '#eef6fb') {
    ctx.save();
    ctx.font = '600 13px Inter, Arial, sans-serif';
    ctx.textAlign = align; ctx.textBaseline = 'top';
    ctx.fillStyle = 'rgba(0,0,0,.45)';
    const w = ctx.measureText(text).width;
    const x0 = align === 'right' ? x - w - 6 : align === 'center' ? x - w / 2 - 3 : x - 3;
    ctx.fillRect(x0, y - 2, w + 9, 19);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  // The trench in front of the wall: 1.5 cm wide, with gaps where a marble fits through
  // a slit (the opening less one marble radius on each side).
  const trenchX = () => L.wallX - 3 - 1.5 / L.cm;
  // The bin trench at the screen: 1.5 cm wide, split into bins at least 1.25 cm long
  // (a marble is 1 cm), so each marble drops into one bin. The histogram counts them.
  const binTrenchW = () => 1.5 / L.cm;
  const nBins = () => Math.max(16, Math.min(60, Math.floor(L.height * L.cm / 1.25)));
  function drawBinTrench(counts, maxCount) {
    const x0 = L.screenX, w = binTrenchW(), n = nBins(), bh = L.height / n;
    ctx.save();
    const g = ctx.createLinearGradient(x0, 0, x0 + w, 0);
    g.addColorStop(0, '#0f1820'); g.addColorStop(0.5, '#05090d'); g.addColorStop(1, '#0f1820');
    ctx.fillStyle = g; ctx.fillRect(x0, 0, w, L.height);
    // marbles collected in each bin: the bin fills up as marbles land
    for (let i = 0; i < n; i++) {
      const c = counts[i] || 0; if (!c) continue;
      ctx.fillStyle = `rgba(223,232,238,${(0.12 + 0.55 * Math.min(1, c / maxCount)).toFixed(3)})`;
      ctx.fillRect(x0 + 1, i * bh + 1, w - 2, bh - 2);
    }
    ctx.strokeStyle = 'rgba(160,190,210,.45)'; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= n; i++) { const y = Math.round(i * bh) + 0.5; ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); }
    ctx.moveTo(x0 + 0.5, 0); ctx.lineTo(x0 + 0.5, L.height); ctx.moveTo(x0 + w - 0.5, 0); ctx.lineTo(x0 + w - 0.5, L.height);
    ctx.stroke();
    ctx.restore();
  }
  function drawTrench() {
    const x0 = trenchX(), w = L.wallX - 3 - x0;
    const gaps = L.openings.map(([a, b]) => [a + L.r, b - L.r]).filter(([a, b]) => b > a);
    ctx.save();
    let y = 0;
    const seg = (y0, y1) => {
      if (y1 <= y0) return;
      const g = ctx.createLinearGradient(x0, 0, x0 + w, 0);
      g.addColorStop(0, '#0f1820'); g.addColorStop(0.5, '#05090d'); g.addColorStop(1, '#0f1820');
      ctx.fillStyle = g; ctx.fillRect(x0, y0, w, y1 - y0);
      ctx.strokeStyle = 'rgba(160,190,210,.35)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.stroke();
    };
    for (const [a, b] of gaps) { seg(y, a); y = b; }
    seg(y, L.height);
    ctx.restore();
  }

  function drawMarbles() {
    const { screenX, width, height } = L;
    drawTrench();
    // bins: the marbles that dropped into each bin of the trench at the screen; the
    // histogram to the right counts them, stacked by slit
    const nb = nBins(), binH = height / nb;
    const nSl = L.openings.length;
    const counts = marbleCounts();
    const total = counts.length ? counts[0].map((_, i) => counts.reduce((a, c) => a + c[i], 0)) : new Array(nb).fill(0);
    const maxCount = Math.max(8, ...total);
    drawBinTrench(total, maxCount);
    const hx = screenX + binTrenchW() + 8, room = width - hx - 8;
    for (let i = 0; i < nb; i++) {
      let x = hx;
      for (let s = 0; s < nSl; s++) {
        const len = counts[s][i] / maxCount * room;
        if (len <= 0) continue;
        ctx.fillStyle = bySlit.checked ? SLIT_COLORS[slitIds[s] % 8] : 'rgba(223,232,238,.85)';
        ctx.fillRect(x, i * binH + 0.5, len, binH - 1);
        x += len;
      }
    }
    // marbles in the air
    for (const m of flying) {
      const k = m.fall === undefined ? 1 : Math.max(0, m.fall);
      ctx.globalAlpha = 0.25 + 0.75 * k;
      // colour by slit only once the marble has gone through it
      ctx.fillStyle = bySlit.checked && m.slit >= 0 && m.x > L.wallX ? SLIT_COLORS[slitIds[m.slit] % 8] : '#c9d3da';
      ctx.beginPath(); ctx.arc(m.x, m.y, Math.max(1.5, L.r) * (0.35 + 0.65 * k), 0, 2 * Math.PI); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalAlpha = 1;
    label('marbles', 10, 10);
    label('marbles in each bin', width - 8, 10, 'right');
  }

  // Gutter for the water cascades: 1.2 cm wide.
  const gutterPx = () => 1.2 / L.cm;
  function outsideOpenings() {
    const out = []; let y = 0;
    for (const [a, b] of [...L.openings].sort((p, q) => p[0] - q[0])) { if (a > y) out.push([y, a]); y = Math.max(y, b); }
    if (y < L.height) out.push([y, L.height]);
    return out;
  }
  // A cascade drawn from above: a dark gutter, a foamy lip whose brightness follows the
  // water height h(y) at the edge (crests spill, troughs do not), and streaks of falling
  // water moving into the gutter.
  function drawCascade(x0, w, segments, heightAt) {
    const fall = (t * 0.9 * (L.width / 800) * 60) % w;
    ctx.save();
    for (const [y0, y1] of segments) {
      if (y1 - y0 < 1) continue;
      const gr = ctx.createLinearGradient(x0, 0, x0 + w, 0);
      gr.addColorStop(0, '#0d2233'); gr.addColorStop(1, '#03080d');
      ctx.fillStyle = gr; ctx.fillRect(x0, y0, w, y1 - y0);
      for (let y = y0; y < y1; y += 3) {
        const spill = Math.max(0, Math.tanh(1.3 * heightAt(y)));
        const a = 0.22 + 0.78 * spill;
        ctx.fillStyle = `rgba(225,242,252,${a.toFixed(3)})`;
        ctx.fillRect(x0, y, 3.5, 2.4);                                   // the lip
        const seed = Math.sin(y * 12.9898) * 43758.5453, jitter = (seed - Math.floor(seed)) * w;
        for (let n = 0; n < 2; n++) {                                     // falling streaks
          const sx = x0 + 3 + ((fall + jitter + n * w / 2) % (w - 3));
          ctx.fillStyle = `rgba(200,230,248,${(a * (1 - (sx - x0) / w) * 0.8).toFixed(3)})`;
          ctx.fillRect(sx, y, Math.min(5, w / 3), 1.6);
        }
      }
    }
    ctx.restore();
  }

  function drawWater() {
    ensureWater();
    const { wallX, screenX, width, height, lambda } = L;
    const k = 2 * Math.PI / lambda, phase = 2 * Math.PI * (t * waterSpeed() / lambda);
    const c = Math.cos(phase), s = Math.sin(phase);
    const hi = light() ? [210, 236, 250] : [170, 225, 245], lo = light() ? [40, 90, 140] : [12, 40, 70], mid = [(hi[0] + lo[0]) / 2, (hi[1] + lo[1]) / 2, (hi[2] + lo[2]) / 2];
    const col = (v) => { v = Math.tanh(1.3 * v); const a = (v + 1) / 2; return [lo[0] + (hi[0] - lo[0]) * a, lo[1] + (hi[1] - lo[1]) * a, lo[2] + (hi[2] - lo[2]) * a]; };
    // The water is drawn pixel by pixel at the screen's own resolution (up to ~1 M
    // pixels), from 0 to the screen. Behind the wall the surface height
    // v = Re[D exp(-i omega t)] is computed on the coarse grid (about 15 points per
    // wavelength) and interpolated per pixel; colour is applied after interpolation, so
    // crests stay sharp instead of being smeared by scaling up a coloured image. A light
    // from the upper left shades the slopes, as the lamp does in a ripple tank.
    const { grid } = water;
    const { nx, ny, step } = grid;
    const n = nx * ny;
    if (!water.V || water.V.length !== n) { water.V = new Float32Array(n); water.GX = new Float32Array(n); water.GY = new Float32Array(n); }
    const V = water.V, GX = water.GX, GY = water.GY;
    for (let i = 0; i < n; i++) V[i] = water.dre[i] * c + water.dim[i] * s;
    for (let iy = 0; iy < ny; iy++) for (let ix = 0; ix < nx; ix++) {
      const i = iy * nx + ix;
      const xl = ix > 0 ? i - 1 : i, xr = ix < nx - 1 ? i + 1 : i;
      const yu = iy > 0 ? i - nx : i, yd = iy < ny - 1 ? i + nx : i;
      GX[i] = (V[xr] - V[xl]) / (((xr - xl) || 1) * step);
      GY[i] = (V[yd] - V[yu]) / ((((yd - yu) / nx) || 1) * step);
    }
    const dpr = window.devicePixelRatio || 1;
    const sc = Math.max(1, Math.min(dpr, Math.sqrt(1.0e6 / (screenX * height))));
    const W = Math.max(1, Math.round(screenX * sc)), H = Math.max(1, Math.round(height * sc));
    if (off.width !== W || off.height !== H || !water.img || water.img.width !== W || water.img.height !== H) {
      off.width = W; off.height = H; water.img = offCtx.createImageData(W, H);
    }
    // colour lookup: a in [0, 1] -> rgb
    const lutKey = light() ? 'l' : 'd';
    if (water.lutKey !== lutKey) {
      const lut = new Uint8ClampedArray(256 * 3);
      for (let j = 0; j < 256; j++) { const q = j / 255; for (let ch = 0; ch < 3; ch++) lut[3 * j + ch] = lo[ch] + (hi[ch] - lo[ch]) * q; }
      water.lut = lut; water.lutKey = lutKey;
    }
    const lut = water.lut, d = water.img.data;
    const LX = -0.55, LY = -0.35;                     // light direction (upper left)
    // tanh through lookup tables (no Math.tanh per pixel)
    if (!water.th) { const th = new Float32Array(2049); for (let j = 0; j <= 2048; j++) th[j] = Math.tanh((j - 1024) / 256); water.th = th; }
    const th = water.th;
    const T = (x) => { let j = (x * 256 + 1024) | 0; return th[j < 0 ? 0 : j > 2048 ? 2048 : j]; };
    const ik = 1 / k;
    const G = gain();
    const shade = (v, gx, gy) => {
      let a = 0.5 + 0.4 * T(2.4 * G * v) + 0.16 * T(1.1 * G * (gx * LX + gy * LY) * ik);
      a = a < 0 ? 0 : a > 1 ? 1 : a;
      return (a * 255) | 0;
    };
    // per-column interpolation weights
    const colI = new Int32Array(W), colF = new Float32Array(W), colX = new Float32Array(W);
    for (let px = 0; px < W; px++) {
      const x = (px + 0.5) / sc; colX[px] = x;
      let fx = (x - grid.x0) / step; if (fx < 0) fx = 0; if (fx > nx - 1.001) fx = nx - 1.001;
      colI[px] = fx | 0; colF[px] = fx - (fx | 0);
    }
    // incoming plane wave in front of the wall: one value per column
    const inc = new Uint8Array(W);
    for (let px = 0; px < W; px++) { const ph = k * (colX[px] - wallX) - phase; inc[px] = shade(Math.cos(ph), -k * Math.sin(ph), 0); }
    for (let py = 0; py < H; py++) {
      let fy = (py + 0.5) / sc / step - 0.5; if (fy < 0) fy = 0; if (fy > ny - 1.001) fy = ny - 1.001;
      const iy = fy | 0, wy = fy - iy, row0 = iy * nx, row1 = row0 + nx;
      let o = py * W * 4;
      for (let px = 0; px < W; px++, o += 4) {
        let j;
        if (colX[px] < wallX) j = inc[px];
        else {
          const ix = colI[px], wx = colF[px];
          const i00 = row0 + ix, i01 = i00 + 1, i10 = row1 + ix, i11 = i10 + 1;
          const w00 = (1 - wx) * (1 - wy), w01 = wx * (1 - wy), w10 = (1 - wx) * wy, w11 = wx * wy;
          j = shade(V[i00] * w00 + V[i01] * w01 + V[i10] * w10 + V[i11] * w11,
                    GX[i00] * w00 + GX[i01] * w01 + GX[i10] * w10 + GX[i11] * w11,
                    GY[i00] * w00 + GY[i01] * w01 + GY[i10] * w10 + GY[i11] * w11);
        }
        d[o] = lut[3 * j]; d[o + 1] = lut[3 * j + 1]; d[o + 2] = lut[3 * j + 2]; d[o + 3] = 255;
      }
    }
    offCtx.putImageData(water.img, 0, 0);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, screenX, height);
    ctx.restore();
    // past the screen: calm background for the intensity curve
    const g = gutterPx();
    ctx.fillStyle = `rgb(${mid[0] * 0.55 | 0},${mid[1] * 0.55 | 0},${mid[2] * 0.55 | 0})`;
    ctx.fillRect(screenX, 0, width - screenX, height);
    if (crests.checked) drawCrests(phase);
    // Cascades: the water spills over the edge into a gutter in front of the wall (away
    // from the slits) and past the screen, so no wave comes back. The spill is strongest
    // where a crest arrives.
    const wallH = gain() * Math.cos(-phase);                       // incoming wave at the wall face
    drawCascade(wallX - 3 - g, g, outsideOpenings(), () => wallH);
    const e = water.edge;
    drawCascade(screenX, g, [[0, height]], (y) => { const f = e[Math.min(e.length - 1, Math.max(0, Math.floor(y / height * e.length)))]; return gain() * (f.re * c + f.im * s); });
    // floats on the screen line, just before the edge: size follows the local surface height
    for (const f of water.floats) {
      const v = Math.tanh(1.3 * gain() * (f.re * c + f.im * s));
      ctx.fillStyle = v > 0 ? '#ffe082' : '#8d6e63';
      ctx.beginPath(); ctx.arc(screenX - 5, f.y, 2.5 + 3 * Math.abs(v), 0, 2 * Math.PI); ctx.fill();
    }
    // the chosen curve along the screen, on a fixed scale (full width = largest wave
    // height): |psi| grows in proportion to the wave height, |psi|^2 with its square
    const x0c = screenX + g + 8, room = width - x0c - 8, f = waveCm() / A_MAX;
    const amp = curveSel.value === 'amp';
    const val = (v) => (amp ? f * Math.sqrt(v / water.screenMax) : f * f * v / water.screenMax);
    ctx.save();
    ctx.beginPath(); ctx.moveTo(x0c, 0);
    water.screen.forEach((v, i) => ctx.lineTo(x0c + val(v) * room, (i + 0.5) / water.screen.length * height));
    ctx.lineTo(x0c, height); ctx.closePath();
    ctx.fillStyle = amp ? 'rgba(155,231,255,.28)' : 'rgba(255,224,130,.35)'; ctx.fill();
    ctx.strokeStyle = amp ? '#9be7ff' : '#ffe082'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
    label('water wave', 10, 10);
    label(amp ? '|ψ| amplitude: largest height' : '|ψ|² intensity (time average)', width - 8, 10, 'right', amp ? '#9be7ff' : '#ffe082');
  }

  function drawCrests(phase) {
    const { wallX, screenX, height, lambda } = L;
    const shift = (phase / (2 * Math.PI)) % 1;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.2;
    // straight crests in front of the wall: k(x - wallX) - phase = 2 pi m
    for (let m = 0; ; m--) { const x = wallX + lambda * (m + shift); if (x < 0) break; if (x <= wallX) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke(); } }
    // circles from each slit centre behind it: k r - phase = 2 pi n
    ctx.beginPath(); ctx.rect(wallX, 0, screenX - wallX, height); ctx.clip();
    const rMax = Math.hypot(screenX - wallX, height);
    L.openings.forEach(([a, b], i) => {
      const yc = (a + b) / 2;
      ctx.strokeStyle = bySlitCrest(i);
      for (let n = 0; ; n++) { const r = lambda * (n + shift); if (r > rMax) break; if (r <= 0) continue; ctx.beginPath(); ctx.arc(wallX, yc, r, -Math.PI / 2, Math.PI / 2); ctx.stroke(); }
    });
    ctx.restore();
  }
  const bySlitCrest = (i) => { const c = SLIT_COLORS[slitIds[i] % 8]; return c + 'cc'; };

  // Speeds scale with the canvas, so the picture looks the same at every window size.
  const marbleSpeed = () => 0.24 * (L?.width || 800) * speed();
  const waterSpeed = () => 0.09 * (L?.width || 800) * speed();

  function marbleCounts() {
    return Array.from({ length: L.openings.length }, (_, sl) => binHits(hits.filter((h) => h.slit === sl).map((h) => h.y), L.height, nBins()));
  }
  const waterPhase = () => 2 * Math.PI * (t * waterSpeed() / L.lambda);

  // 3D view (three.js, loaded the first time it is used).
  function want3d() { return threeOn && mode !== 'quantum'; }
  function sync3d() {
    const on = want3d();
    if (on && !view3d) {
      if (!view3dLoading) view3dLoading = import('./classical-3d.js?cache=te488').then((m) => { view3d = m.mountClassical3D({ host }); sync3d(); draw(); })
        .catch((e) => { console.error('3D view unavailable', e); threeOn = false; view3dLoading = null; syncSurfaceBtn(); });
      return;
    }
    view3d?.setVisible(on);
    cv.hidden = mode === 'quantum' || on;
  }
  function syncSurfaceBtn() {
    const b = surfaceBtn(); if (!b) return;
    if (mode === 'quantum') { b.style.removeProperty('display'); return; }
    // shown at every level with marbles and water (with electrons it starts at Standard)
    const shot = document.querySelector('.qontic-media-toolbar button[aria-label="Screenshot"]');
    b.style.setProperty('display', shot ? getComputedStyle(shot).display : 'inline-flex', 'important');
    b.setAttribute('aria-pressed', String(threeOn));
    b.title = threeOn ? 'Back to the flat picture' : 'Show the marbles or the water in 3D. Drag to rotate, wheel or pinch to zoom.';
  }
  function draw3d() {
    if (mode === 'water') ensureWater();
    view3d.update({
      key: layoutKey, mode, L, water, phase: mode === 'water' ? waterPhase() : 0, time: t * speed(),
      gutterPx: gutterPx(), outsideOpenings: outsideOpenings(),
      flying, counts: mode === 'marbles' ? marbleCounts() : [], binTrenchW: L ? binTrenchW() : 0, curve: curveSel.value, waveCm: waveCm(), waveMaxCm: A_MAX, bySlit: bySlit.checked,
      slitColor: (sl) => SLIT_COLORS[slitIds[sl] % 8], trenchX: trenchX(), light: light(), background: bg(),
    });
  }

  function draw() {
    if (!L) return;
    if (want3d() && view3d?.visible) { draw3d(); updateCaption(); return; }
    // Back the canvas at the screen's pixel density (capped), draw in layout pixels.
    const dpr = Math.min(window.devicePixelRatio || 1, Math.sqrt(4e6 / (L.width * L.height)));
    const bw = Math.round(L.width * Math.max(1, dpr)), bh = Math.round(L.height * Math.max(1, dpr));
    if (cv.width !== bw || cv.height !== bh) { cv.width = bw; cv.height = bh; }
    ctx.setTransform(bw / L.width, 0, 0, bh / L.height, 0, 0);
    ctx.fillStyle = bg();
    ctx.fillRect(0, 0, L.width, L.height);
    if (mode === 'marbles') drawMarbles(); else drawWater();
    drawWall();
    drawScale();
    updateCaption();
  }

  // Real-world scale: a 10 cm bar and the main lengths in cm, bottom left.
  function drawScale() {
    const bar = 10 / L.cm, x = 14, y = L.height - 16;
    ctx.save();
    ctx.strokeStyle = '#eef6fb'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x, y); ctx.lineTo(x + bar, y); ctx.lineTo(x + bar, y - 5); ctx.stroke();
    ctx.restore();
    const f = (v) => (v < 10 ? v.toFixed(1) : v.toFixed(0)) + ' cm';
    const w = L.openings.length ? (L.openings[0][1] - L.openings[0][0]) * L.cm : 0;
    const parts = mode === 'water' ? ['wavelength ' + f(L.lambda * L.cm)] : ['marbles ' + f(MARBLE_CM)];
    if (L.openings.length) parts.push('slits ' + f(w) + ' wide');
    if (L.openings.length > 1) parts.push(f(sepCm()) + ' apart');
    parts.push('screen ' + f((L.screenX - L.wallX) * L.cm) + ' away');
    label('10 cm', x + bar + 8, y - 12);
    label(parts.join(' · '), x, y - 40);
  }
  const sepCm = () => +valueNm('slit-separation') * L.sy * L.cm;
  const valueNm = (id) => { const g = document.getElementById(id + '-group'); const v = g?.getValueInFirstUnit?.(); return isFinite(+v) ? +v : +document.getElementById(id)?.value; };

  // Units: the quantum sliders are in nm. With marbles or water their numbers are shown
  // in cm of the 64 cm tank instead (the slider itself is unchanged).
  const CM_ROWS = {
    'slit-separation': () => sepCm(),
    'detector-distance': () => +valueNm('detector-distance') * L.sx * L.cm,
    'screen-height': () => +valueNm('screen-height') * L.sy * L.cm,
    'wavelength': () => L.lambda * L.cm,
  };
  const HIDE_ROWS = ['source-position-group'];
  function updateUnits(on) {
    for (const [id, cm] of Object.entries(CM_ROWS)) {
      const group = document.getElementById(id + '-group'); if (!group) continue;
      const hideEls = [document.getElementById(id + '-input'), document.getElementById(id + '-units'), ...group.querySelectorAll('.analytical-unit')];
      let span = group.querySelector('.cl-cm');
      if (!span) { span = document.createElement('span'); span.className = 'cl-cm'; group.append(span); }
      hideEls.forEach((el) => { if (el) el.style.display = on ? 'none' : ''; });
      span.hidden = !on;
      if (on && L) { const v = cm(); span.textContent = (v < 10 ? v.toFixed(1) : v.toFixed(0)) + ' cm'; }
    }
    // Slit width (Standard): show the drawn opening in cm.
    const sw = document.getElementById('packet-slit-width')?.parentElement;
    if (sw) {
      const num = sw.querySelector('input[type=number]'), out = sw.querySelector('output');
      let span = sw.querySelector('.cl-cm');
      if (!span) { span = document.createElement('span'); span.className = 'cl-cm'; sw.append(span); }
      [num, out].forEach((el) => { if (el) el.style.display = on ? 'none' : ''; });
      span.hidden = !on;
      if (on && L?.openings.length) { const v = (L.openings[0][1] - L.openings[0][0]) * L.cm; span.textContent = v.toFixed(1) + ' cm (opening)'; }
    }
    // Rows with no meaning for marbles or water (the source is the left edge).
    for (const id of HIDE_ROWS) { const el = document.getElementById(id); if (el) el.style.display = on ? 'none' : ''; }
    for (const id of ['packet-length', 'packet-source-width']) { const row = document.getElementById(id)?.parentElement; if (row) row.style.display = on ? 'none' : ''; }
  }

  function updateCaption() {
    if (mode === 'marbles') {
      const n = hits.length;
      caption.textContent = `Marbles (1 cm) fly in straight lines. Those that do not fit through a slit fall into the trench in front of the wall; the others go on to the screen and drop into the bins there; the bars count the marbles in each bin. Each open slit makes its own pile; ${slitIds.length > 1 ? `with ${slitIds.length} slits open the bins show the ${slitIds.length === 2 ? 'two' : slitIds.length} piles added together. ` : ''}${n ? n + ' marble' + (n === 1 ? '' : 's') + ' in the bins.' : running ? '' : 'Press Start.'}`;
    } else {
      caption.textContent = 'A water wave goes through each slit and spreads out in circles; where it reaches the wall or the screen it spills into a gutter, so nothing comes back. Where crest meets crest the floats bob hard (bright bands on the right); where crest meets trough they stay still (dark bands). Change the wavelength or the slit separation and watch the bands move.';
    }
  }

  // ---- animation -----------------------------------------------------------------------
  function step(dt) {
    t += dt;
    if (mode !== 'marbles') return;
    const v = marbleSpeed();
    spawnDebt += dt * 160 * speed();
    while (spawnDebt >= 1 && flying.length < 900) {
      spawnDebt -= 1;
      const m = drawMarble(rng, L), f = flyMarble(m, L, L.r);
      flying.push({ x: L.sourceX, y: m.y0, vx: v * Math.cos(m.angle), vy: v * Math.sin(m.angle), slit: f.slit, yScreen: f.yScreen });
    }
    if (spawnDebt > 1) spawnDebt = 1;
    const keep = [];
    const tx = trenchX();
    for (const m of flying) {
      if (m.fall !== undefined) {           // dropping into the trench: shrink and fade
        m.fall -= dt / 0.35;
        if (m.land) {                       // into its bin: the dividers guide it to the bin's centre
          const q = Math.min(1, (1 - Math.max(0, m.fall)) * 2.5);
          m.x = m.fx + (m.bx - m.fx) * q; m.y = m.fy + (m.by - m.fy) * q;
        } else { m.x += m.vx * dt * 0.25; m.y += m.vy * dt * 0.25; }
        if (m.fall > 0) keep.push(m);
        else if (m.land) hits.push({ y: m.yScreen, slit: m.slit });   // landed in its bin
        continue;
      }
      m.x += m.vx * dt; m.y += m.vy * dt;
      if (m.slit < 0 && m.x >= tx) { m.fall = 1; keep.push(m); continue; }
      if (m.slit >= 0 && m.x >= L.screenX) {
        if (m.yScreen >= 0 && m.yScreen < L.height) {
          // the bin it falls into is fixed by where it reaches the screen (as counted)
          const bh = L.height / nBins();
          m.fall = 1; m.land = true;
          m.fx = m.x; m.fy = m.y; m.bx = L.screenX + binTrenchW() / 2;
          m.by = (Math.min(nBins() - 1, Math.floor(m.yScreen / bh)) + 0.5) * bh;
          keep.push(m);
        }
        continue;
      }
      if (m.y < -10 || m.y > L.height + 10) continue;
      keep.push(m);
    }
    flying = keep;
    if (hits.length > 20000) hits.splice(0, hits.length - 20000);
  }

  function loop(now) {
    raf = null;
    if (mode === 'quantum') return;
    if (readLayout()) { flying = []; hits = []; }
    if (running) {
      const dt = lastNow === null ? 0 : Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      step(dt);
    }
    draw();
    // Keep the quantum engine quiet while the classical picture is shown.
    if (window.isAnimating) { passThrough = true; document.getElementById('startButton')?.click(); passThrough = false; setStartLabel(); }
    raf = requestAnimationFrame(loop);
  }

  const startBtn = document.getElementById('startButton');
  const setStartLabel = () => { if (startBtn && mode !== 'quantum') startBtn.textContent = running ? 'Stop' : 'Start'; };

  // Start / Stop / Reset belong to the classical picture while it is shown. A capture
  // listener on the document runs before the app's own handlers on the buttons.
  document.addEventListener('click', (e) => {
    if (mode === 'quantum' || passThrough) return;
    const id = e.target?.closest?.('button')?.id;
    if (id === 'startButton') {
      e.stopImmediatePropagation(); e.preventDefault();
      running = !running; lastNow = null; setStartLabel();
    } else if (e.target?.closest?.('.qontic-media-toolbar button[aria-label="3D wave surface"]')) {
      e.stopImmediatePropagation(); e.preventDefault();
      threeOn = !threeOn; syncSurfaceBtn(); sync3d(); draw();
    } else if (id === 'resetButton') {
      e.stopImmediatePropagation(); e.preventDefault();
      resetRun(); running = false; setStartLabel(); draw();
    }
  }, true);

  function setMode(next, { save = true } = {}) {
    if (!['quantum', 'marbles', 'water'].includes(next)) next = 'quantum';
    if (next === mode) return;
    const wasQuantum = mode === 'quantum';
    if (wasQuantum && window.isAnimating) { passThrough = true; startBtn?.click(); passThrough = false; }
    mode = next;
    select.value = mode;
    const on = mode !== 'quantum';
    document.body.classList.toggle('classical-on', on);
    document.body.classList.toggle('classical-marbles', mode === 'marbles');
    document.body.classList.toggle('classical-water', mode === 'water');
    cv.hidden = !on; panel.hidden = !on; caption.hidden = !on;
    sync3d();
    if (!on) { const b = surfaceBtn(); if (b) b.setAttribute('aria-pressed', 'false'); syncSurfaceBtn(); }
    // The view switch (Orthodox / Pilot Wave / Many Worlds) belongs to quantum particles.
    // Its [hidden] attribute is overridden by display:grid in the shared controls CSS, so set display here.
    const seg = document.querySelector('qontic-controls')?.shadowRoot?.querySelector('.qontic-interp-seg');
    if (seg) seg.style.display = on ? 'none' : '';
    // Engine and Expert tabs (analytical / numerical engine, Many-Worlds and flow options) are quantum only.
    const sr = document.querySelector('qontic-controls')?.shadowRoot;
    sr?.querySelectorAll('button[data-tab="engine"], button[data-tab="expert"]').forEach((b) => {
      b.style.display = on ? 'none' : '';
      if (on && b.classList.contains('active')) sr.querySelector('button[data-tab="core"]')?.click();
    });
    running = false; resetRun();
    if (on) {
      // The 3D wave view is remembered between visits; under the marbles or water its
      // button is hidden, so it would reappear on returning to Electrons. Switch it off.
      // (only when coming from Electrons, and judged by the electron view itself: the button's
      // pressed state belongs to the marbles / water 3D while they are shown)
      const surf = surfaceBtn();
      if (wasQuantum && surf && host.classList.contains('packet-surface-3d')) { passThrough = true; surf.click(); passThrough = false; }
      layoutKey = ''; readLayout(); syncSurfaceBtn();
      if (startBtn) startBtn.textContent = 'Start';
      if (!raf) raf = requestAnimationFrame(loop);
    } else {
      if (raf) cancelAnimationFrame(raf); raf = null;
      updateUnits(false);
      if (startBtn) startBtn.textContent = window.isAnimating ? 'Stop' : 'Start';
      try { engine.redraw(); } catch (_) {}
    }
    window.dispatchEvent(new CustomEvent('qontic:classical-mode', { detail: { mode } }));
    if (save) {
      const u = new URL(location.href);
      if (mode === 'quantum') u.searchParams.delete('send'); else u.searchParams.set('send', mode);
      history.replaceState(history.state, '', u);
    }
  }

  select.addEventListener('change', () => setMode(select.value));
  bySlit.addEventListener('change', () => { if (mode !== 'quantum') draw(); });
  crests.addEventListener('change', () => { if (mode !== 'quantum') draw(); });
  curveSel.addEventListener('change', () => { if (mode !== 'quantum') draw(); });
  heightIn.addEventListener('input', () => { heightOut.textContent = waveCm().toFixed(2) + ' cm'; if (mode !== 'quantum') draw(); });


  // ?send=marbles or ?send=water opens on that picture (for course links).
  const initial = new URLSearchParams(location.search).get('send');
  if (initial === 'marbles' || initial === 'water') setTimeout(() => setMode(initial, { save: false }), 0);

  function setRunning(on) { if (mode === 'quantum') return; running = !!on; lastNow = null; setStartLabel(); }
  function resetClassical() { if (mode === 'quantum') return; resetRun(); running = false; setStartLabel(); draw(); }
  return { setMode, setRunning, reset: resetClassical, get mode() { return mode; }, get running() { return running; }, get hits() { return hits.length; }, get layout() { return L; }, get water() { return water; } };
}
