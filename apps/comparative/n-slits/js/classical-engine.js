// Classical baseline for N-Slits: marbles (straight-line particles) and a water wave
// (Huygens wavelets from each open slit). Physics only, no DOM; importable from node.
//
// All lengths are canvas pixels (the canvas is shown at a fixed 4:3 aspect ratio, so a
// pixel is the same length in x and y). y grows downward, as on the canvas.
//
// Layout L = {
//   width, height,            canvas size
//   sourceX,                  x where marbles start (left edge)
//   wallX, screenX,           wall and screen positions
//   openings: [[top,bottom]]  open slits on the wall, any order, not overlapping
// }

// ---------------------------------------------------------------------------------------
// Random numbers: small seeded generator, so tests are reproducible.
export function makeRng(seed = 1) {
  let s = (seed >>> 0) || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

// ---------------------------------------------------------------------------------------
// Marbles. Each marble starts at x = sourceX at a uniform random height in [0, height]
// and flies in a straight line at a uniform random angle in [-spread, +spread] (radians).
// It stops at the wall unless it meets an opening; then it flies on to the screen.
// No bouncing off slit edges, no gravity: the simplest particle picture.

export const MARBLE_SPREAD = 10 * Math.PI / 180;

// Draw the random numbers of one marble (kept separate from the geometry, so the same
// marbles can be thrown at different slit configurations).
export function drawMarble(rng, L, spread = MARBLE_SPREAD) {
  return { y0: rng() * L.height, angle: (2 * rng() - 1) * spread };
}

// Where a marble goes for a given layout. A marble of radius r gets through only if it
// fits: its centre must pass at least r from both edges of the opening. Any other marble
// rolls into a trench that runs along the front of the wall (with gaps at the slits)
// and is gone; nothing bounces back.
export function flyMarble(m, L, r = 0) {
  const t = Math.tan(m.angle);
  const yWall = m.y0 + (L.wallX - L.sourceX) * t;
  let slit = -1;
  for (let i = 0; i < L.openings.length; i++) {
    const [a, b] = L.openings[i];
    if (yWall >= Math.min(a, b) + r && yWall <= Math.max(a, b) - r) { slit = i; break; }
  }
  if (slit < 0) return { yWall, slit: -1, yScreen: null };
  const yScreen = yWall + (L.screenX - L.wallX) * t;
  return { yWall, slit, yScreen };
}

// Geometric shadow on the screen of opening i: every marble through it lands inside.
export function marbleShadow(L, i, spread = MARBLE_SPREAD, r = 0) {
  const [a, b] = L.openings[i];
  const reach = (L.screenX - L.wallX) * Math.tan(spread);
  return [Math.min(a, b) + r - reach, Math.max(a, b) - r + reach];
}

// Real-world scale for the classical pictures: the canvas width stands for a 64 cm tank
// (a typical school ripple tank). Marbles are 1 cm across.
export const TANK_CM = 64;
export const MARBLE_CM = 1;
export const cmPerPx = (canvasWidth) => TANK_CM / canvasWidth;

// Counts per screen bin from a list of screen positions.
export function binHits(ys, height, bins) {
  const out = new Array(bins).fill(0);
  for (const y of ys) {
    if (y === null || y < 0 || y >= height) continue;
    out[Math.min(bins - 1, Math.floor(y / height * bins))]++;
  }
  return out;
}

// ---------------------------------------------------------------------------------------
// Water wave. A straight wave of wavelength lambda arrives at the wall, crest lines
// parallel to it, so it has the same phase at every point of the wall. Each open slit
// re-emits it as a row of circular wavelets (Huygens). In two dimensions a circular
// wavelet falls off as 1/sqrt(r):
//     psi(P) = sum over points j in the openings of  w_j * exp(i k r_j) / sqrt(k r_j)
// The surface height at time t is Re[psi exp(-i omega t)]; a float bobs with amplitude
// |psi|, and the time-averaged intensity is |psi|^2. Reflections from the wall and the
// tank edges are left out. This is the textbook Huygens-Fresnel picture (e.g. Hecht,
// Optics, ch. 10), adequate when the slits are a few wavelengths wide or narrower.

export function huygensPoints(L, lambda, perWavelength = 8) {
  const pts = [];
  L.openings.forEach(([a, b], slit) => {
    const lo = Math.min(a, b), hi = Math.max(a, b), w = hi - lo;
    const n = Math.max(3, Math.ceil(w / lambda * perWavelength));
    const dy = w / n;
    for (let j = 0; j < n; j++) pts.push({ y: lo + (j + 0.5) * dy, w: dy / lambda, slit });
  });
  return pts;
}

export function fieldAt(x, y, pts, L, lambda, slits = null) {
  const k = 2 * Math.PI / lambda;
  let re = 0, im = 0;
  const dx = x - L.wallX;
  if (dx <= 0) return [0, 0];
  for (const p of pts) {
    if (slits && !slits.includes(p.slit)) continue;
    const dy = y - p.y;
    const r = Math.sqrt(dx * dx + dy * dy);
    const kr = k * r;
    const a = p.w / Math.sqrt(kr);
    re += a * Math.cos(kr);
    im += a * Math.sin(kr);
  }
  return [re, im];
}

// Complex field on a grid covering the region behind the wall, cell size `step` px.
export function waveGrid(L, lambda, step = 4, pts = huygensPoints(L, lambda)) {
  const x0 = L.wallX + step / 2;
  const nx = Math.max(1, Math.ceil((L.width - x0) / step));
  const ny = Math.max(1, Math.ceil(L.height / step));
  const re = new Float32Array(nx * ny), im = new Float32Array(nx * ny);
  for (let iy = 0; iy < ny; iy++) {
    const y = (iy + 0.5) * step;
    for (let ix = 0; ix < nx; ix++) {
      const [a, b] = fieldAt(x0 + ix * step, y, pts, L, lambda);
      re[iy * nx + ix] = a; im[iy * nx + ix] = b;
    }
  }
  return { x0, y0: step / 2, step, nx, ny, re, im };
}

// Time-averaged intensity |psi|^2 at n points along the screen, y from 0 to height.
export function screenIntensity(L, lambda, n = 300, slits = null, pts = huygensPoints(L, lambda)) {
  const out = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const y = (i + 0.5) / n * L.height;
    const [a, b] = fieldAt(L.screenX, y, pts, L, lambda, slits);
    out[i] = a * a + b * b;
  }
  return out;
}

// ---------------------------------------------------------------------------------------
// Matching the water wavelength to the quantum picture. The quantum engine draws lengths
// with different scales in x and y (px per nm: sx along the beam, sy across it), so its
// fringe spacing on the canvas is  lambda_nm * D_nm / d_nm * sy. Water is drawn with equal
// scales; its far-field spacing is  lambda_px * D_px / d_px. With D_px = D_nm * sx and
// d_px = d_nm * sy, equal spacing needs  lambda_px = lambda_nm * sy^2 / sx.
// Switching between water and electrons then shows fringes at the same places.
export function waterLambdaPx(lambdaNm, sx, sy, min = 6, max = 160) {
  const v = lambdaNm * sy * sy / sx;
  return Math.min(max, Math.max(min, v));
}
