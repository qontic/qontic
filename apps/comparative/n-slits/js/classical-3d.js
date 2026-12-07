// 3D view for the classical baseline (Send: Marbles / Water wave). Drawing only: the
// physics and the state (marbles in flight, hits, the water field) come from
// classical-mode.js / classical-engine.js, which also run the 2D picture.
//
// World coordinates: the 2D canvas (x right, y down, in pixels) is laid on the floor,
// X = (x - W/2) u, Z = (y - H/2) u, with u = 4 / W; Y is up.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const WALL_H = 0.16, SCREEN_H = 0.16, WATER_AMP = 0.035, TRENCH_DEPTH = 0.14;

export function mountClassical3D({ host }) {
  const wrap = document.createElement('div');
  wrap.className = 'classical-3d';
  wrap.hidden = true;
  host.appendChild(wrap);
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  wrap.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 4 / 3, 0.05, 50);
  camera.position.set(-2.3, 2.5, 3.4);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0.15, 0, 0);
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI / 2.05;
  scene.add(new THREE.HemisphereLight(0xdfefff, 0x203040, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(-2, 4, 3);
  scene.add(sun);
  const help = document.createElement('div');
  help.className = 'classical-3d-help';
  // touch screens (OrbitControls): one finger rotates, two fingers pinch to zoom and move to pan
  help.textContent = matchMedia('(pointer: coarse)').matches ? 'Drag: rotate · Pinch: zoom · Two fingers: pan' : 'Drag: rotate · Wheel: zoom · Right-drag: pan';
  wrap.appendChild(help);

  let built = null;          // key of the static scene
  let stat = new THREE.Group(), dyn = new THREE.Group();
  scene.add(stat, dyn);
  let W = 800, H = 600, u = 4 / 800;
  const X = (x) => (x - W / 2) * u, Z = (y) => (y - H / 2) * u;

  const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0.05, ...extra });
  function box(x0, x1, z0, z1, y0, y1, material) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(Math.max(1e-4, x1 - x0), Math.max(1e-4, y1 - y0), Math.max(1e-4, z1 - z0)), material);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    return m;
  }
  function clear(group) {
    for (const top of [...group.children]) { group.remove(top); top.traverse((o) => { o.geometry?.dispose?.(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.uniforms?.field?.value?.dispose?.(); m.dispose(); }); }); }
  }
  // Segments of [0, H] that are not inside the given (sorted) intervals.
  function outside(gaps) {
    const out = []; let y = 0;
    for (const [a, b] of gaps) { if (a > y) out.push([y, a]); y = Math.max(y, b); }
    if (y < H) out.push([y, H]);
    return out;
  }

  // ---- static scene: board or water floor, wall, screen, trench --------------------
  let water = null, marbles = null, bars = null, floats = null, curve = null;
  function build(s) {
    clear(stat); clear(dyn); water = marbles = bars = floats = curve = null;
    ({ width: W, height: H } = s.L);
    u = 4 / W;
    const L = s.L, wallMat = mat(0x8a9bab), screenMat = mat(0x8a9bab);
    // wall with openings
    for (const [a, b] of outside(L.openings)) stat.add(box(X(L.wallX) - 0.015, X(L.wallX) + 0.015, Z(a), Z(b), 0, WALL_H, wallMat));
    const tick = mat(0x81e7f5, { emissive: 0x1c4a52 });
    for (const [a, b] of L.openings) for (const y of [a, b]) stat.add(box(X(L.wallX) - 0.02, X(L.wallX) + 0.02, Z(y) - 0.004, Z(y) + 0.004, 0, WALL_H + 0.01, tick));
    // screen
    if (s.mode === 'marbles') buildMarbles(s); else buildWater(s);
    built = s.key + '|' + s.mode;
  }

  function buildMarbles(s) {
    const L = s.L, board = mat(0x4a6578), tx = s.trenchX, tEnd = L.wallX - 3;
    // board: everything except the trench, which is open between its gaps
    stat.add(box(X(0), X(tx), Z(0), Z(H), -0.02, 0, board));
    const bx0 = L.screenX, bx1 = L.screenX + s.binTrenchW;
    stat.add(box(X(tEnd), X(bx0), Z(0), Z(H), -0.02, 0, board));
    stat.add(box(X(bx1), X(W), Z(0), Z(H), -0.02, 0, board));
    // bin trench at the screen: floor, sides and one divider per bin
    const nb = s.counts[0]?.length || 40, bh = H / nb;
    const dk = mat(0x0b1218), sd = mat(0x1a2631), dv = mat(0x8a9bab);
    stat.add(box(X(bx0), X(bx1), Z(0), Z(H), -TRENCH_DEPTH - 0.01, -TRENCH_DEPTH, dk));
    stat.add(box(X(bx0) - 0.004, X(bx0), Z(0), Z(H), -TRENCH_DEPTH, 0, sd));
    stat.add(box(X(bx1), X(bx1) + 0.004, Z(0), Z(H), -TRENCH_DEPTH, 0, sd));
    for (let i = 0; i <= nb; i++) stat.add(box(X(bx0), X(bx1), Z(i * bh) - 0.002, Z(i * bh) + 0.002, -TRENCH_DEPTH, 0.004, dv));
    const gaps = L.openings.map(([a, b]) => [a + L.r, b - L.r]).filter(([a, b]) => b > a).sort((p, q) => p[0] - q[0]);
    for (const [a, b] of gaps) stat.add(box(X(tx), X(tEnd), Z(a), Z(b), -0.02, 0, board));   // bridges at the slits
    const dark = mat(0x0b1218), side = mat(0x1a2631);
    for (const [a, b] of outside(gaps)) {
      stat.add(box(X(tx), X(tEnd), Z(a), Z(b), -TRENCH_DEPTH - 0.01, -TRENCH_DEPTH, dark));
      stat.add(box(X(tx) - 0.004, X(tx), Z(a), Z(b), -TRENCH_DEPTH, 0, side));
      stat.add(box(X(tEnd), X(tEnd) + 0.004, Z(a), Z(b), -TRENCH_DEPTH, 0, side));
    }
    const r = Math.max(0.004, L.r * u);
    marbles = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 14, 10), mat(0xffffff, { roughness: 0.25, metalness: 0.2 }), 1200);
    marbles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    marbles.count = 0;
    dyn.add(marbles);
    bars = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat(0xffffff), 60 * 8);
    bars.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    bars.count = 0;
    dyn.add(bars);
  }

  // Water: drawn on the graphics card. The display field D (complex, see
  // classical-mode.js) is uploaded once as a texture; each frame the vertex shader sets
  // the height A Re[D e^(-i omega t)] = A (D_re cos wt + D_im sin wt) and its slope, and
  // the fragment shader shades it as water: deep and shallow colour, a sky reflection
  // that grows at grazing angles (Fresnel) and a sun highlight. The incoming straight
  // wave in front of the wall is computed in the shader directly, A cos(k(x - L) - wt).
  const WATER_VS = `
    uniform sampler2D field; uniform vec2 texel; uniform float cw, sw, amp, worldPerTexel;
    uniform float analytic, kpx, phase, wallPx, worldPerPx;
    attribute vec2 px;
    varying vec3 vPos; varying vec3 vN; varying float vH;
    float hAt(vec2 t) { vec2 f = texture2D(field, t).rg; return amp * (f.x * cw + f.y * sw); }
    void main() {
      vec3 p = position; float h; vec3 n;
      if (analytic > 0.5) {
        float ph = kpx * (px.x - wallPx) - phase;
        h = amp * cos(ph);
        n = normalize(vec3(amp * sin(ph) * kpx / worldPerPx, 1.0, 0.0));
      } else {
        h = hAt(uv);
        float hx = hAt(uv + vec2(texel.x, 0.0)) - hAt(uv - vec2(texel.x, 0.0));
        float hz = hAt(uv + vec2(0.0, texel.y)) - hAt(uv - vec2(0.0, texel.y));
        vec2 sl = vec2(hx, hz) / (2.0 * worldPerTexel); float m = length(sl); if (m > 1.2) sl *= 1.2 / m;
        n = normalize(vec3(-sl.x, 1.0, -sl.y));
      }
      p.y = h;
      vec4 w = modelMatrix * vec4(p, 1.0);
      vPos = w.xyz; vN = n; vH = h;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`;
  const WATER_FS = `
    uniform float amp; uniform vec3 sunDir; uniform vec3 deep; uniform vec3 shallow; uniform vec3 skyLow; uniform vec3 skyHigh;
    varying vec3 vPos; varying vec3 vN; varying float vH;
    void main() {
      vec3 n = normalize(vN), v = normalize(cameraPosition - vPos);
      float fres = 0.04 + 0.96 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
      vec3 base = mix(deep, shallow, clamp(0.5 + 0.5 * vH / amp, 0.0, 1.0));
      vec3 r = reflect(-v, n);
      vec3 sky = mix(skyLow, skyHigh, clamp(r.y * 1.4, 0.0, 1.0));
      float spec = pow(max(dot(r, normalize(sunDir)), 0.0), 48.0) * 0.45;
      float diff = 0.8 + 0.35 * max(dot(n, normalize(sunDir)), 0.0);
      gl_FragColor = vec4(mix(base * diff, sky, fres) + spec, 1.0);
    }`;
  function waterMaterial(extra) {
    return new THREE.ShaderMaterial({
      vertexShader: WATER_VS, fragmentShader: WATER_FS, side: THREE.DoubleSide,
      uniforms: {
        field: { value: null }, texel: { value: new THREE.Vector2(1, 1) }, cw: { value: 1 }, sw: { value: 0 },
        amp: { value: WATER_AMP }, worldPerTexel: { value: 0.01 }, analytic: { value: 0 }, kpx: { value: 0.1 },
        phase: { value: 0 }, wallPx: { value: 0 }, worldPerPx: { value: 0.005 },
        sunDir: { value: new THREE.Vector3(-0.5, 1.0, 0.35) },
        deep: { value: new THREE.Color(0x0e4f74) }, shallow: { value: new THREE.Color(0x4fb3d6) },
        skyLow: { value: new THREE.Color(0x7aa3bd) }, skyHigh: { value: new THREE.Color(0xe6f3fc) },
        ...extra,
      },
    });
  }
  function grid2D(x0, x1, z0, z1, cols, rows, uvOf) {
    const geo = new THREE.PlaneGeometry(1, 1, cols - 1, rows - 1);
    const pos = geo.attributes.position, uvA = geo.attributes.uv, pxA = new Float32Array(pos.count * 2);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = j * cols + i, xp = x0 + (x1 - x0) * i / (cols - 1), yp = z0 + (z1 - z0) * j / (rows - 1);
      pos.setXYZ(k, X(xp), 0, Z(yp));
      const [tu, tv] = uvOf(xp, yp); uvA.setXY(k, tu, tv);
      pxA[2 * k] = xp; pxA[2 * k + 1] = yp;
    }
    geo.setAttribute('px', new THREE.BufferAttribute(pxA, 2));
    geo.computeBoundingSphere();
    return geo;
  }
  // Cascades: where the water reaches the wall (away from the slits) or the screen it
  // spills over the edge into a gutter, so no wave comes back. A cascade is a vertical
  // sheet of falling water whose brightness follows the water height at the edge: the
  // incoming wave at the wall (cos(-wt), the same all along), the field at the screen.
  const CASCADE_VS = `
    attribute vec2 px; varying vec2 vUv; varying vec2 vPx;
    void main() { vUv = uv; vPx = px; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
  const CASCADE_FS = `
    uniform float time, cw, sw, phase, fromField, texU, y0, stepPx, ny, gain; uniform sampler2D field;
    varying vec2 vUv; varying vec2 vPx;
    float hash(float n) { return fract(sin(n) * 43758.5453); }
    void main() {
      float h;
      if (fromField > 0.5) { vec2 f = texture2D(field, vec2(texU, ((vPx.y - y0) / stepPx + 0.5) / ny)).rg; h = f.x * cw + f.y * sw; }
      else h = cos(-phase);
      h *= gain;
      float spill = clamp(1.3 * h, 0.0, 1.0);
      float col = floor(vPx.y / 2.5);
      float st = fract(vUv.y * 5.0 - time * 1.6 + hash(col) * 7.0);
      float streak = smoothstep(0.0, 0.35, st) * smoothstep(1.0, 0.55, st);
      float a = (0.12 + 0.8 * spill) * (0.35 + 0.65 * streak) * (1.0 - 0.45 * vUv.y);
      gl_FragColor = vec4(mix(vec3(0.50, 0.72, 0.86), vec3(0.95, 0.98, 1.0), spill), a);
    }`;
  const GUTTER_DEPTH = 0.09;
  function cascadeSheet(xPx, z0, z1, uniforms) {
    const n = Math.max(2, Math.round((z1 - z0) / 2));
    const geo = new THREE.PlaneGeometry(1, 1, n - 1, 1);
    const pos = geo.attributes.position, uvA = geo.attributes.uv, pxA = new Float32Array(pos.count * 2);
    for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) {
      const k = j * n + i, yp = z0 + (z1 - z0) * i / (n - 1);
      pos.setXYZ(k, X(xPx), j === 0 ? 0 : -GUTTER_DEPTH, Z(yp));
      uvA.setXY(k, i / (n - 1), j); pxA[2 * k] = xPx; pxA[2 * k + 1] = yp;
    }
    geo.setAttribute('px', new THREE.BufferAttribute(pxA, 2));
    return new THREE.Mesh(geo, new THREE.ShaderMaterial({
      vertexShader: CASCADE_VS, fragmentShader: CASCADE_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { time: { value: 0 }, cw: { value: 1 }, sw: { value: 0 }, phase: { value: 0 }, fromField: { value: 0 }, texU: { value: 0 }, y0: { value: 0 }, stepPx: { value: 1 }, ny: { value: 1 }, gain: { value: 1 }, field: { value: null }, ...uniforms },
    }));
  }
  function gutter(x0, x1, z0, z1) {
    const dark = mat(0x061019), side = mat(0x0e2230);
    stat.add(box(X(x0), X(x1), Z(z0), Z(z1), -GUTTER_DEPTH - 0.01, -GUTTER_DEPTH, dark));
    stat.add(box(X(x1) - 0.004, X(x1), Z(z0), Z(z1), -GUTTER_DEPTH, 0.0, side));
  }

  function buildWater(s) {
    const L = s.L, g = s.water.grid, w = s.water;
    stat.add(box(X(0), X(W), Z(0), Z(H), -WATER_AMP - 0.06, -WATER_AMP - 0.04, mat(0x06121c)));
    // field texture (half floats: filterable on every WebGL2 device)
    const data = new Uint16Array(g.nx * g.ny * 2);
    for (let i = 0; i < g.nx * g.ny; i++) { data[2 * i] = THREE.DataUtils.toHalfFloat(w.dre[i]); data[2 * i + 1] = THREE.DataUtils.toHalfFloat(w.dim[i]); }
    const tex = new THREE.DataTexture(data, g.nx, g.ny, THREE.RGFormat, THREE.HalfFloatType);
    tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping; tex.needsUpdate = true;
    const xA = L.wallX + 1, xB = Math.min(L.screenX, g.x0 + (g.nx - 1) * g.step);
    const uvOf = (xp, yp) => [((xp - g.x0) / g.step + 0.5) / g.nx, ((yp - g.y0) / g.step + 0.5) / g.ny];
    const cols = Math.min(420, Math.max(60, Math.round((xB - xA) / 2))), rows = Math.min(320, Math.max(40, Math.round(H / 2)));
    const behind = new THREE.Mesh(grid2D(xA, xB, 0, H, cols, rows, uvOf), waterMaterial({
      field: { value: tex }, texel: { value: new THREE.Vector2(1 / g.nx, 1 / g.ny) }, worldPerTexel: { value: g.step * u },
    }));
    dyn.add(behind);
    const gPx = s.gutterPx, gx0 = L.wallX - 3 - gPx;
    const frontUniforms = () => ({ field: { value: tex }, analytic: { value: 1 }, kpx: { value: 2 * Math.PI / L.lambda }, wallPx: { value: L.wallX }, worldPerPx: { value: u } });
    const fronts = [new THREE.Mesh(grid2D(0, gx0, 0, H, 160, 4, () => [0, 0]), waterMaterial(frontUniforms()))];
    // water continues to the wall only in front of the slits
    for (const [a, b] of L.openings) fronts.push(new THREE.Mesh(grid2D(gx0, L.wallX - 1, a, b, 8, 4, () => [0, 0]), waterMaterial(frontUniforms())));
    fronts.forEach((m) => dyn.add(m));
    const cascades = [];
    for (const [a, b] of s.outsideOpenings) {
      gutter(gx0, L.wallX - 3, a, b);
      cascades.push(cascadeSheet(gx0, a, b, {}));
    }
    gutter(L.screenX, L.screenX + gPx, 0, H);
    cascades.push(cascadeSheet(L.screenX, 0, H, { fromField: { value: 1 }, field: { value: tex }, texU: { value: ((L.screenX - g.x0) / g.step + 0.5) / g.nx }, y0: { value: g.y0 }, stepPx: { value: g.step }, ny: { value: g.ny } }));
    cascades.forEach((m) => dyn.add(m));
    // floats on the screen line
    floats = new THREE.InstancedMesh(new THREE.SphereGeometry(0.016, 14, 10), mat(0xffe082, { roughness: 0.4 }), w.floats.length);
    floats.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    dyn.add(floats);
    // time-averaged intensity, standing upright just past the gutter, like the marbles'
    // bars: height = |psi|^2 at that point of the screen (filled), and |psi| (dashed)
    const xc = X(L.screenX + gPx + 8) + 0.03, y0 = -WATER_AMP - 0.035, hMax = 0.45;
    const zs = Array.from(w.screen, (_, i) => Z((i + 0.5) / w.screen.length * H));
    const makeCurve = (vals, color, opacity) => {
      const g = new THREE.Group(), pts = [], fill = [], idx = [];
      vals.forEach((v, i) => { pts.push(new THREE.Vector3(xc, v * hMax, zs[i])); fill.push(xc, 0, zs[i], xc, v * hMax, zs[i]); });
      for (let i = 0; i + 1 < vals.length; i++) { const a0 = 2 * i; idx.push(a0, a0 + 1, a0 + 2, a0 + 1, a0 + 3, a0 + 2); }
      const fg = new THREE.BufferGeometry();
      fg.setAttribute('position', new THREE.Float32BufferAttribute(fill, 3)); fg.setIndex(idx);
      g.add(new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false })));
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color })));
      g.position.y = y0;
      return g;
    };
    // the chosen curve stands upright past the gutter, like the marbles' bars; heights are
    // set per frame from the wave height (|psi| in proportion, |psi|^2 with its square)
    curve = {
      int: makeCurve(Array.from(w.screen, (v) => v / w.screenMax), 0xffe082, 0.35),
      amp: makeCurve(Array.from(w.screen, (v) => Math.sqrt(v / w.screenMax)), 0x9be7ff, 0.28),
      base: new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(xc, y0, Z(0)), new THREE.Vector3(xc, y0, Z(H))]), new THREE.LineBasicMaterial({ color: 0xffe082, transparent: true, opacity: 0.5 })),
    };
    dyn.add(curve.int, curve.amp, curve.base);
    water = { behind, fronts, cascades, tex };
  }

  // ---- per-frame update ----------------------------------------------------------
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v3 = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
  function update(s) {
    if (built !== s.key + '|' + s.mode) build(s);
    const L = s.L;
    if (s.mode === 'water' && water) {
      const c = Math.cos(s.phase), sn = Math.sin(s.phase);
      // wave height: A cm of the incoming wave, at the tank's own scale (world units per cm)
      const A = s.waveCm || 0.5, ampW = A * u / L.cm, gainV = A / 0.5;
      for (const m of [water.behind, ...water.fronts, ...water.cascades].map((o) => o.material)) { m.uniforms.cw.value = c; m.uniforms.sw.value = sn; m.uniforms.phase.value = s.phase; if (m.uniforms.time) m.uniforms.time.value = s.time; if (m.uniforms.amp) m.uniforms.amp.value = ampW; if (m.uniforms.gain) m.uniforms.gain.value = gainV; }
      if (curve) {
        const f = A / (s.waveMaxCm || 0.8), isAmp = s.curve === 'amp';
        curve.int.visible = !isAmp; curve.amp.visible = isAmp;
        curve.int.scale.y = Math.max(1e-4, f * f); curve.amp.scale.y = Math.max(1e-4, f);
      }
      s.water.floats.forEach((f, i) => {
        const h = ampW * (f.re * c + f.im * sn);
        m4.compose(v3.set(X(L.screenX) - 0.025, h + 0.008, Z(f.y)), q, sc.set(1, 1, 1));
        floats.setMatrixAt(i, m4);
      });
      floats.instanceMatrix.needsUpdate = true;
    } else if (s.mode === 'marbles' && marbles) {
      const r = Math.max(0.004, L.r * u);
      let n = 0;
      for (const m of s.flying) {
        if (n >= 1200) break;
        const k = m.fall === undefined ? 1 : Math.max(0, m.fall);
        const y = m.fall === undefined ? r : r - (1 - k) * (TRENCH_DEPTH + r);   // roll on the board, or drop into the trench
        m4.compose(v3.set(X(m.x), y, Z(m.y)), q, sc.set(1, 1, 1));
        marbles.setMatrixAt(n, m4);
        marbles.setColorAt(n, col.set(s.bySlit && m.slit >= 0 && m.x > L.wallX ? s.slitColor(m.slit) : '#d7e0e6'));   // coloured once through a slit
        n++;
      }
      marbles.count = n;
      marbles.instanceMatrix.needsUpdate = true;
      if (marbles.instanceColor) marbles.instanceColor.needsUpdate = true;
      // the histogram: one bar per bin, past the bin trench, stacked by slit, height = count
      const bins = s.counts[0]?.length || 0, binH = H / Math.max(1, bins);
      const total = bins ? s.counts[0].map((_, i) => s.counts.reduce((a, cnt) => a + cnt[i], 0)) : [];
      const maxCount = Math.max(8, ...total), hMax = 0.45;
      let b = 0;
      for (let i = 0; i < bins; i++) {
        let y0 = 0;
        for (let sl = 0; sl < s.counts.length; sl++) {
          const h = s.counts[sl][i] / maxCount * hMax;
          if (h <= 0) continue;
          m4.compose(v3.set(X(L.screenX + s.binTrenchW) + 0.05, y0 + h / 2, Z((i + 0.5) * binH)), q, sc.set(0.05, h, binH * u * 0.9));
          bars.setMatrixAt(b, m4);
          bars.setColorAt(b, col.set(s.bySlit ? s.slitColor(sl) : '#dfe8ee'));
          y0 += h; b++;
        }
      }
      bars.count = b;
      bars.instanceMatrix.needsUpdate = true;
      if (bars.instanceColor) bars.instanceColor.needsUpdate = true;
    }
    scene.background = col.set(s.background);
    controls.update();
    renderer.render(scene, camera);
  }

  function resize() {
    const w = Math.max(1, wrap.clientWidth), h = Math.max(1, wrap.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(wrap);

  return {
    setVisible(on) { wrap.hidden = !on; if (on) { built = null; resize(); } },
    get visible() { return !wrap.hidden; },
    update,
    invalidate() { built = null; },
  };
}
