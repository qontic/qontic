import '../../../shared/qontic-controls.js';
import { mountQonticShell } from '../../../shared/qontic-shell.js';
import { mountQonticMedia } from '../../../shared/qontic-media.js?v=2';
import { mountDistanceScale } from '../../../shared/qontic-overlays.js';
import { mountQonticShortcuts } from '../../../shared/qontic-shortcuts.js';
import { mountQonticQuiz } from '../../../shared/qontic-quiz.js?v=10';
import { mountQonticLevels } from '../../../shared/qontic-levels.js?v=3';
import { mountQonticDefaults } from '../../../shared/qontic-defaults.js?v=2';
import { APP_RELEASE } from './release.js?v=1.3.2';

const controls = document.querySelector('qontic-controls');
const canvas = document.getElementById('c');
const stage = document.querySelector('.hydrogen-stage');
const viewButtons = [...document.querySelectorAll('button[data-view]')];
const paneSections = [...document.querySelectorAll('[data-control-pane]')];

mountQonticShell({
  title: 'Hydrogen Atom',
  navigation: 'breadcrumbs',
  purpose: 'Explore hydrogen orbitals, their density and phase, and the electron trajectories of pilot-wave theory, with or without the spin term.',
  homeHref: '../../../index.html?tab=apps',
  version: `Hydrogen Atom · Version ${APP_RELEASE.version} · ${APP_RELEASE.date}`,
});

// The template header can wrap or be hidden. Budget its actual height in the
// stacked layout so the canvas and the jump to controls fit the first screen.
const header = document.getElementById('qontic-app-header');
function updateHeaderHeight() {
  stage.style.setProperty('--hydrogen-header-height', `${header.getBoundingClientRect().height}px`);
}
new ResizeObserver(updateHeaderHeight).observe(header);
updateHeaderHeight();

function setRunning(value) {
  hydrogenSimulation.setRunning(value);
  controls.setAttribute('running', String(value));
}

controls.addEventListener('qontic:start', () => setRunning(true));
controls.addEventListener('qontic:stop', () => setRunning(false));
controls.addEventListener('qontic:reset', () => hydrogenSimulation.reset());
controls.addEventListener('qontic:speed', event => hydrogenSimulation.setSpeed(event.detail.speed));
controls.addEventListener('qontic:theme', event => hydrogenSimulation.setTheme(event.detail.theme));
controls.addEventListener('qontic:interpretation', ({ detail }) => setInterpretation(detail.interpretation));
function applyInterpretation(id) {
  controls.setAttribute('interpretation', id);
  setInterpretation(id);
}
applyInterpretation(new URLSearchParams(location.search).get('interp') === 'cpn' ? 'cpn' : 'pw');
controls.addEventListener('qontic:tab', ({ detail }) => {
  for (const section of paneSections) section.hidden = section.dataset.controlPane !== detail.tab;
});

for (const button of viewButtons) button.addEventListener('click', () => {
  const view = button.dataset.view;
  document.body.dataset.view = view;
  for (const tab of viewButtons) {
    const selected = tab === button;
    document.getElementById(tab.dataset.view).hidden = !selected;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-pressed', String(selected));
  }
  if (view !== 'simulation') setRunning(false);
});

// Rotation uses an orthographic projection with a single length scale.
let lastScale, scaleFrame;
function refreshScale() {
  if (!scale.getVisible()) return;
  const next = hydrogenSimulation.getCanvasScale();
  if (next > 0 && next !== lastScale) {
    lastScale = next;
    scale.update();
  }
  scaleFrame = requestAnimationFrame(refreshScale);
}
const scale = mountDistanceScale({
  host: canvas.parentElement,
  getUnitsPerPixel() {
    const pmPerPixel = 52.9177 / hydrogenSimulation.getCanvasScale();
    return { x: pmPerPixel, y: pmPerPixel };
  },
  format: value => `${Number(value.toPrecision(3))} pm`,
  onVisibilityChange(visible) {
    if (visible) scaleFrame = requestAnimationFrame(refreshScale);
    else cancelAnimationFrame(scaleFrame);
  },
});
scale.setVisible(false);

mountQonticMedia({
  stage,
  controls,
  scaleControl: scale,
  filename: 'hydrogen-atom',
  getShareUrl: () => { const u = new URL(hydrogenShareUrl()); u.searchParams.set('level', levels.level()); return u.href; },
  axesControl: { getVisible: () => showAxes, setVisible: visible => { if (visible !== showAxes) toggleAxes(); } },
  getCanvases: () => [canvas, scale.canvas],
  beginRecording() {
    const wasRunning = hydrogenSimulation.isRunning();
    setRunning(true);
    return wasRunning;
  },
  endRecording(wasRunning) { setRunning(wasRunning); },
});

// Touch devices: shorter default trails, so 50 electrons stay smooth.
if (matchMedia('(pointer: coarse)').matches) {
  const trail = document.getElementById('sTR');
  trail.value = 400;
  trail.dispatchEvent(new Event('input'));
}

// Levels of detail (Basic · Standard · Expert), as in N-Slits.
//   Basic:    the four suggested states, the two guidance laws, the number of electrons, the two views.
//   Standard: every orbital and superposition, trajectory settings, P(r) and projections.
//   Expert:   the spin direction and j-states for the spin term, the spinor presets, diagnostics.
// A setting hidden by the level returns to its default; the user's own choice is kept
// and comes back when the level shows the setting again.
const BASIC_STATES = new Set(['orb:0', 'sup:px', 'orb:3', 'sup:sp']);   // 1s, 2pₓ, 2p₊₁, 1s + 2p₀
const stateKey = () => (superKey !== 'none' ? `sup:${superKey}` : `orb:${orbIdx}`);
function stateAllowed(key, level) {
  if (level === 'expert') return true;
  if (key.startsWith('sup:spin_')) return false;
  return level === 'standard' || BASIC_STATES.has(key);
}
function setState(key) {
  const [kind, id] = key.split(':');
  if (kind === 'sup') {
    const menu = document.getElementById('superSel');
    menu.value = id;
    menu.dispatchEvent(new Event('change'));
  } else selectPureOrbital(Number(id));
}
const slider = (id) => {
  const input = document.getElementById(id);
  return { get: () => Number(input.value), set: (v) => { input.value = v; input.dispatchEvent(new Event('input')); }, value: Number(input.value) };
};
// The state has three tiers, so it is handled here, before the shared helper applies the
// other settings: a state the new level hides is replaced by 2p₊₁ and comes back when the
// level shows it again, unless the user has chosen another state in the meantime.
let keptState = null;
controls.addEventListener('qontic:level', ({ detail }) => {
  const key = stateKey();
  if (!stateAllowed(key, detail.level)) {
    keptState = key;
    setState('orb:3');
  } else if (keptState && stateAllowed(keptState, detail.level)) {
    const kept = keptState;
    keptState = null;
    if (key === 'orb:3' && kept !== key) setState(kept);
  }
});
const spinIsDefault = () => !spinEnabled || (spinMode === 'product' && Math.abs(spinTheta) < 1e-6 && Math.abs(spinPhi) < 1e-6);
// Spin direction sliders: on a spinor preset or a j-state the direction is not in use, so the slider is
// moved without rebuilding the spinor (its input handler would turn the preset into a product state).
const spinAngle = (id) => {
  const input = document.getElementById(id);
  return {
    get: () => Number(input.value),
    set: (v) => {
      if (stateKey().startsWith('sup:spin_') || spinMode === 'jstate') {
        input.value = v;
        if (id === 'sSpinTheta') spinTheta = v / 100; else spinPhi = v / 100;
        document.getElementById(id === 'sSpinTheta' ? 'vSpinTheta' : 'vSpinPhi').textContent = `${(v / 100).toFixed(2)}rad`;
      } else { input.value = v; input.dispatchEvent(new Event('input')); }
    },
  };
};
// Moving the spin direction can change the state from one channel to two: refresh the texts.
for (const id of ['sSpinTheta', 'sSpinPhi']) document.getElementById(id).addEventListener('input', () => { _syncSpinUI(); _syncVizUI(); updateInfo(); });
const levelOfState = () => (stateKey().startsWith('sup:spin_') || !spinIsDefault() ? 'expert' : BASIC_STATES.has(stateKey()) ? 'basic' : 'standard');
// A link that names a level lower than its state needs is corrected before the levels are mounted,
// so that the level's defaults do not overwrite the state the link asked for.
{
  const url = new URL(location.href), ORDER = ['basic', 'standard', 'expert'], asked = url.searchParams.get('level');
  if (ORDER.includes(asked) && ORDER.indexOf(levelOfState()) > ORDER.indexOf(asked)) {
    url.searchParams.set('level', levelOfState());
    history.replaceState(history.state, '', url);
  }
}
const levels = mountQonticLevels({
  controls,
  storageKey: 'qontic-hydrogen-atom',
  rememberLinkLevel: false,   // a level that comes from a link is for that visit only
  settings: [
    // The guidance law itself (Standard / With spin) is a Core control at every level. Expert adds the
    // spin direction and the j-states; below Expert the spin is up along z.
    { id: 'spin-mode', min: 'expert', get: () => spinMode,
      set: (mode) => { if (spinMode === mode) return; const radio = document.getElementById(mode === 'jstate' ? 'spinModeJst' : 'spinModeProd'); if (radio) radio.checked = true; setSpinMode(mode); }, value: 'product' },
    { id: 'spin-theta', min: 'expert', ...spinAngle('sSpinTheta'), value: 0 },
    { id: 'spin-phi', min: 'expert', ...spinAngle('sSpinPhi'), value: 0 },
    // Touch screens use shorter trails by default (set below, after this mount).
    { id: 'trail', min: 'standard', ...slider('sTR'), value: matchMedia('(pointer: coarse)').matches ? 400 : 800 },
    { id: 'step', min: 'standard', ...slider('sDT') },
    { id: 'radial', min: 'standard', get: () => showInset, set: (on) => { if (showInset !== on) toggleInset(); }, value: false },
    { id: 'projections', min: 'standard', get: () => showProjections, set: (on) => { if (showProjections !== on) toggleProjections(); }, value: false },
  ],
  // A link to a state or a guidance law that a lower level hides opens at the level that shows it.
  minimumLevel: levelOfState,
  onChange(level) {
    // Spinor presets are an Expert choice: not selectable below it (disabled also covers browsers that show hidden options).
    const group = document.getElementById('spinPresetGroup');
    group.hidden = group.disabled = level !== 'expert';
    // The level may have changed the state or the spin direction: redraw what describes them.
    _syncSpinUI(); _syncVizUI(); updateInfo();
  },
});

// A link that names a level below what its state needs still opens at the level that shows the state.
if (levels.rank(levelOfState()) > levels.rank(levels.level())) levels.set(levelOfState(), { remember: false });

// Restore default settings: the plain address is the default state. The remembered level is
// forgotten too, so the next person at a shared computer starts at Basic.
mountQonticDefaults({ host: document.getElementById('sidebar'), clear: () => levels.forget(),
  title: 'Put every setting of this simulation back to its starting value, and the level back to Basic.' });

// Phones show two lines of the caption under the atom; a tap opens or closes the rest.
{
  const story = document.querySelector('.hydrogen-story');
  story.addEventListener('click', () => { if (matchMedia('(max-width: 600px)').matches) story.classList.toggle('open'); });
}

// Wide screens: the readouts (energy, n l m, mean radius, time) sit in the row under the atom,
// next to the camera buttons, so the control panel needs no scrollbar. Narrow screens keep them
// in their own panel after the controls.
{
  const readouts = document.querySelector('.hydrogen-diagnostics'), home = readouts.parentElement;
  const row = document.querySelector('.hydrogen-stage-actions'), wide = matchMedia('(min-width: 1001px)');
  const place = () => { (wide.matches ? row : home).append(readouts); readouts.classList.toggle('inline', wide.matches); };
  wide.addEventListener('change', place); place();
}

// Sidebar fade when more content is below (laptops with short screens).
{
  const side = document.querySelector('.hydrogen-sidebar');
  const mark = () => side.classList.toggle('more-below', side.scrollHeight - side.scrollTop - side.clientHeight > 4);
  side.addEventListener('scroll', mark, { passive: true });
  new ResizeObserver(mark).observe(side);
  [...side.children].forEach(child => new ResizeObserver(mark).observe(child));
  window.addEventListener('resize', mark);
  mark();
}

mountQonticShortcuts({
  target: canvas,
  togglePlayback: () => setRunning(!hydrogenSimulation.isRunning()),
  reset: () => hydrogenSimulation.reset(),
  screenshot: () => document.querySelector('#qontic-media-tools button[aria-label="Screenshot"]')?.click(),
});

// ── Quiz tab (shared module): predict before watching ──────────────────────
// Each question shows a still image of |ψ|² only, without electrons.
function drawDensity(canvas, plane, halfWidth) {
  const g = canvas.getContext('2d');
  const light = document.body.classList.contains('light');
  const half = halfWidth || 1.8 * Math.max(...comps.map(c => exactR(c.n, c.l))) * 1.15;
  const N = 240, vals = new Float32Array(N * N);
  let maxV = 1e-30;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const u = -half + (i + 0.5) * 2 * half / N, w = half - (j + 0.5) * 2 * half / N;
    const d = plane === 'xy' ? densityAt(u, w, 0, 0) : densityAt(u, 0, w, 0);
    vals[j * N + i] = d; if (d > maxV) maxV = d;
  }
  const img = new ImageData(N, N);
  for (let k = 0; k < N * N; k++) {
    const vn = Math.pow(vals[k] / maxV, DENS_GAMMA), [r, gg, bb] = sliceCol(vn);
    img.data[k * 4] = r; img.data[k * 4 + 1] = gg; img.data[k * 4 + 2] = bb; img.data[k * 4 + 3] = 255;
  }
  const tmp = document.createElement('canvas');
  tmp.width = N; tmp.height = N;
  tmp.getContext('2d').putImageData(img, 0, 0);
  g.imageSmoothingEnabled = true;
  g.drawImage(tmp, 0, 0, canvas.width, canvas.height);
  const [h, v] = plane === 'xy' ? ['x', 'y'] : ['x', 'z'];
  g.strokeStyle = light ? 'rgba(20,40,70,.5)' : 'rgba(200,220,255,.45)'; g.lineWidth = 1;
  g.beginPath(); g.moveTo(12, canvas.height / 2); g.lineTo(canvas.width - 12, canvas.height / 2);
  g.moveTo(canvas.width / 2, canvas.height - 12); g.lineTo(canvas.width / 2, 12); g.stroke();
  g.fillStyle = light ? '#1a2540' : '#cfe0ff'; g.font = '13px Inter, system-ui, sans-serif';
  g.fillText(h, canvas.width - 20, canvas.height / 2 - 6); g.fillText(v, canvas.width / 2 + 6, 20);
}
function prepare(select, reading = 'pw') {
  return () => {
    if (interp !== reading) applyInterpretation(reading);
    clearSpin();
    select();
    hydrogenSimulation.reset();
    setRunning(false);
  };
}
const orbital = label => () => selectPureOrbital(ORBITALS.findIndex(o => o.label === label));
const superposition = key => () => {
  const menu = document.getElementById('superSel');
  menu.value = key;
  menu.dispatchEvent(new Event('change'));
};
const A = {
  still: { id: 'still', label: 'They stay still' },
  circleZ: { id: 'circleZ', label: 'They circle the z axis' },
  upDown: { id: 'upDown', label: 'They move back and forth, mostly along z, without circling' },
  radial: { id: 'radial', label: 'Each moves in and out along its own radius' },
};
const PW = 'Pilot wave, standard guidance law (no spin term).';
mountQonticQuiz({
  panel: document.getElementById('quiz'),
  tab: document.querySelector('button[data-view="quiz"]'),
  simulationTab: document.querySelector('button[data-view="simulation"]'),
  intro: 'Questions 1–5 use pilot-wave theory with the standard guidance law v = (ħ/mₑ) Im(∇ψ/ψ), without the spin term of Physics § 4. The Simulation tab opens with the spin term, so its electrons move differently (in 1s they circle); the quiz switches to the standard law, and “With spin term” in the Core tab switches back. Each dot in the simulation is the electron of a separate atom.',
  shuffle: true,
  score: true,
  shareLink: true,
  questions: [
    { question: `${PW} The 1s ground state (m = 0). How do the electrons move?`,
      answer: 'still', caption: '1s: |ψ|² in the xz plane.',
      answers: [A.still, A.circleZ, A.radial, { id: 'random', label: 'They jiggle around at random, like molecules in a gas' }],
      prepare: prepare(orbital('1s')), draw: c => drawDensity(c, 'xz'),
      plain: 'Nothing moves them: ψ is real here, apart from an overall phase that is the same everywhere, and the guidance law needs a phase that changes from place to place.',
      explain: 'v = Im(∇ψ/ψ) = 0 for a real ψ, so each electron stays where it started. With the spin term of Physics § 4 they would move; the statistics are the same either way.' },
    { question: `${PW} The 2p₊₁ state (m = +1). How do the electrons move?`,
      answer: 'circleZ', caption: '2p₊₁: |ψ|² in the xy plane; the z axis points out of the page.',
      answers: [A.still, A.circleZ, A.upDown, A.radial],
      prepare: prepare(orbital('2p₊₁')), draw: c => drawDensity(c, 'xy'),
      plain: 'The phase of ψ winds once around the z axis, and the electrons go round the way it winds. For m = +1 that is anticlockwise seen from +z; the picture of |ψ|² alone does not show the direction.',
      explain: 'ψ ∝ exp(iφ), so v points along increasing φ with vᵩ = 1/(r sinθ) in atomic units: each electron circles z at fixed height and radius, faster near the axis. In 2p₋₁ they go the other way.' },
    { question: `${PW} The orbital 2p_x, the dumbbell along x from chemistry. How do the electrons move?`,
      answer: 'still', caption: '2p_x: |ψ|² in the xy plane.',
      answers: [A.still, { id: 'swingX', label: 'They swing along x, from one lobe to the other' }, { id: 'circleX', label: 'They circle the x axis' }, A.circleZ],
      prepare: prepare(superposition('px')), draw: c => drawDensity(c, 'xy'),
      plain: 'They stay still: 2p_x is an equal mix of an anticlockwise and a clockwise state, and the two motions cancel.',
      explain: '2p_x = (2p₋₁ − 2p₊₁)/√2 is real, so Im(∇ψ/ψ) = 0. Nothing swings between the lobes: |ψ|² does not change in time. 2p_x and 2p₊₁ have the same energy; only 2p₊₁ carries angular momentum about z.' },
    { question: `${PW} An equal superposition of 1s and 2p₀. How do the electrons move?`,
      answer: 'upDown', caption: '1s + 2p₀: |ψ|² in the xz plane at t = 0.',
      answers: [A.still, A.circleZ, A.upDown, { id: 'away', label: 'They drift away from the nucleus and do not come back' }],
      prepare: prepare(superposition('sp')), draw: c => drawDensity(c, 'xz'),
      plain: 'The density sloshes up and down the z axis every 405 attoseconds, and each electron moves back and forth with it.',
      explain: 'Both states have m = 0, so nothing circles. Each electron follows a closed, curved path in a plane containing z, mostly up and down with a smaller radial part; most do not cross the nucleus. The electrons stay distributed as |ψ|².' },
    { question: `${PW} An equal superposition of 1s and 2s. How do the electrons move?`,
      answer: 'radial', caption: '1s + 2s: |ψ|² in the xz plane at t = 0.',
      answers: [A.still, A.circleZ, A.upDown, A.radial],
      prepare: prepare(superposition('ss')), draw: c => drawDensity(c, 'xz'),
      plain: 'Both states are round, so the density swells and shrinks every 405 attoseconds; each electron moves in and out along its own radius.',
      explain: 'The phase of ψ depends only on r, so v points along r. Unlike 1s + 2p₀, no direction is singled out, so nothing moves preferentially along z.' },
    { question: 'How many radial nodes (spheres, other than at infinity, where |ψ|² = 0) does the 3s state have?',
      answer: 'two', caption: '3s: |ψ|² in the xz plane.', drawAfterAnswer: true,
      shuffle: false,
      answers: [{ id: 'zero', label: 'None' }, { id: 'one', label: 'One' }, { id: 'two', label: 'Two' }, { id: 'three', label: 'Three' }],
      prepare: prepare(orbital('3s')), draw: c => drawDensity(c, 'xz', 14),
      plain: 'Two: the picture shows three bright shells separated by two dark spheres.',
      explain: 'A state has n − l − 1 radial nodes: 3 − 0 − 1 = 2. All n = 3 states have the same energy, −13.6/9 eV = −1.51 eV. The P(r) inset (Simulation → Display) shows the nodes as zeros of the radial probability.' },
    { question: 'Orthodox reading (textbook quantum mechanics): what does the 2p₊₁ picture tell you about the electron between measurements?',
      answer: 'prob', caption: '2p₊₁: |ψ|² in the xy plane.', watch: false,
      answers: [
        { id: 'current', label: 'It moves around the z axis, along the probability current' },
        { id: 'cloud', label: 'It is spread out over the ring, like a cloud of charge' },
        { id: 'unknown', label: 'It has a definite position that we do not know' },
        { id: 'prob', label: 'Only the probabilities of where a measurement would find it' },
      ],
      prepare: prepare(orbital('2p₊₁'), 'cpn'), draw: c => drawDensity(c, 'xy'),
      plain: 'The orthodox reading assigns the electron no position between measurements; |ψ|² gives the probabilities of the results.',
      explain: 'Reading the probability current as the electron’s motion, and saying it has a definite but unknown position, is what pilot-wave theory does. The charge cloud is Schrödinger’s early picture, close to the mass density of GRW collapse theory. None of these is the textbook reading.' },
    { question: 'An equal superposition of 1s and 2p₀. Which of these do all readings of quantum mechanics agree on?',
      answer: 'slosh', caption: '1s + 2p₀: |ψ|² in the xz plane at t = 0.',
      answers: [
        { id: 'slosh', label: '|ψ|² sloshes up and down z every 405 attoseconds' },
        { id: 'jump', label: 'The electron jumps between 1s and 2p₀ every 405 attoseconds' },
        { id: 'move', label: 'Each electron moves up and down z' },
        { id: 'static', label: 'Nothing changes: both states are stationary' },
      ],
      prepare: prepare(superposition('sp'), 'cpn'), draw: c => drawDensity(c, 'xz'),
      plain: 'The density itself oscillates: that is a prediction of quantum mechanics, whatever one says about the electron.',
      explain: 'There are no jumps: the state stays a superposition, and an energy measurement gives 1s or 2p₀ with probability ½ at any time. Moving electrons are the pilot-wave reading. The watch view uses the Orthodox reading, so you see only |ψ|².' },
  ],
  onWatch: () => {
    // A quiz state that the current level does not list is shown at the level that lists it.
    if (levels.rank(levelOfState()) > levels.rank(levels.level())) levels.set(levelOfState(), { remember: false });
    setRunning(true);
  },
});
