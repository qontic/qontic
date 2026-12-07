# N-Slits · two engines (preview)

Draft copy of N-Slits 3.0 (apps/comparative/n-slit-analytical, published, unchanged) with a second, numerical engine.


## 4.13.4 — 2026-12-06
Pablo: Views paragraphs must not start with a parenthesis. The authors of each view (added in 4.13.3) now close the view's first paragraph as a plain sentence; the Expert arrows paragraph starts "At Expert level, in the analytical engine, …"; the Pilot Wave assumption and nonlocality sentences shortened.

## 4.13.3 — 2026-12-06
Pablo: "follow all the recommendations" from the 4.13.1 review, including the five left for him. No change to the model.
- Views, fairness (Hannah): Basic now states each view's debt, not only Orthodox's (Pilot Wave: starting positions spread like |ψ|², an assumption; nonlocal guidance with entangled particles, not shown; Many Worlds: why branch weight acts as a probability is debated). Who proposed each view (Bohr, Heisenberg; de Broglie, Bohm; Everett). Standard Views in the app's order (Orthodox, Pilot Wave, Many Worlds); the Direct PW details moved out of the Pilot Wave description; one spelling (Pilot Wave, Many Worlds, no hyphen) everywhere on screen.
- Many Worlds counter: "Branches"/"Branch records" → "Screen records" (it counts possible screen records, not worlds); "the world splits at each hit" → "show the branching at each hit"; Basic caption "results in one branch".
- Quiz: Q3 "a place that cannot be predicted" (false in Pilot Wave) → "a place the wave does not fix"; Q4 and Physics "which slit the electron went through" → "at which slit the electron is found".
- Physics (Tomás): the lengths are illustrative: a 50 nm electron moves at 14.5 km/s; real electron experiments use tens of keV (Tonomura et al., Am. J. Phys. 57, 117 (1989)), 50 nm is an ultracold neutron, neutron double slits used about 2 nm (Zeilinger et al., Rev. Mod. Phys. 60, 1067 (1988)); both checked against Crossref. Symbols: the set of detected slits is S and Englert's distinguishability P (D was used for four things).
- Class mode (Leila, Raj, Priya): opening Electrons switches the picture to electrons; shared links drop ?class= (a link carries a setup, not the class session); the code box says "Code for the next part" instead of naming the next stage; the Quiz says which questions it shows and why (they follow Send); the page keeps room below the code box so it covers no controls.
- Basic and Standard: the predicted curve appears with the first hit (it showed the fringes before any run); the legend says so. The histogram says "few hits: bars enlarged" while the low-count scale applies (Kofi).
- Basic Physics: a plain water-wave paragraph (|ψ|² defined as the intensity); the technical water text moved to Standard. "Each wave packet (one pulse of the wave)" in the caption.
- Phones (Priya): landscape keeps the picture within the screen height; 3D hints for touch ("Pinch: zoom · Two fingers: pan"); keyboard-shortcut line hidden on touch screens; larger slit, D, level and tab buttons; panel text at least 12 px.
- Light theme: dark teal focus ring (shared/qontic-app.css; was cyan, 1.6:1 on white); the view name in the dark header readable.

## 4.13.2 — 2026-12-05
Fixes from a ten-student simulated review of 4.13.1 (project doc 2026-12-05-n-slits-4.13.2-student-review). No change to the model.
- Bug: with detectors, hits kept from a Pilot Wave run showed in Orthodox and Many Worlds in their slit colours (green, yellow, pink with 5 slits) though the legend names only the record colours. Bars and markers are now counted under the record of their slit.
- Bug: the Pilot Wave hit legend showed a green swatch while the dots are drawn in the hit colour (blue).
- Bug: the Fringes readout said "no fringes: the slit beams barely overlap" whenever the measured spacing was more than 50% from λ(D−L)/d, also where the beams overlap fully (near field, or one maximum on the screen). It now says "no regular fringe spacing to measure" and gives λ(D−L)/d above Basic.
- Bug: closing a slit before the first run drew a dashed "earlier setting" curve and "(front: earlier)" although no wave had crossed the wall.
- Bug: old share links with more than 8 slits (from the 16-slit versions) loaded a broken state; the first 8 slits are kept.
- Bug: tooltips said Direct PW is on by default (it is off since 4.x).
- Pilot Wave, Basic caption: "each particle makes one hit" contradicted "most particles hit the wall"; it now says each one that gets through a slit makes one hit.
- Marbles and water: the Direct PW and Many Worlds slow-motion checkboxes and the "D = which-slit detector" key are hidden; the stray "Wavelength: the Wavelength λ slider." line is removed; the marbles caption counts the open slits and no longer says "Press Start." during a run; colour by slit uses the Okabe–Ito colours of the electron mode (slits 3 and 4 were green and red).
- Physics: the water curves are on a fixed scale only for the slits as set (each slit setting is scaled to its own peak, so one slit and two cannot be compared by height); "Nice fringes" → "Best settings".
- Class lock (shared/qontic-class-lock.js v2): while locked the page behind the wait screen is inert, so keyboard users cannot Tab into it and start a run unseen; a wrong code in the "Next" box now says "Not the code: try again".

## 4.13.1 — 2026-12-05
App Standard cleanup (audit item 2). No change to the physics or the display.
- Tests: all 14 pass again. Three had gone stale as the app changed: model-checks.cjs looked for old labels and code (Part./packet, cyan/orange two-slit colours, Direct PW opening, detector reset); resize-state.cjs lacked the per-slit state and slit-geometry.js; source-packet.mjs asserted the old single-hit histogram scale. Each now checks the current behaviour (the histogram test checks both regimes: markers fitted at low counts, the prediction's expected-count scale once the peak holds 25 counts).
- Physics text on the histogram corrected: it said curve, counts and error bars always share one scale; at low counts the markers are fitted to the panel and the scales meet only once the predicted peak holds about 25 counts.
- "Reset all settings" renamed "Restore default settings" (App Standard wording); it now also clears the remembered canvas size (qontic-n-slits-canvas-size, added in 4.12.0, was missed).
- References checked against Crossref: Englert PRL 77, 2154 (1996); Brandt, Dahmen, Gjonaj and Stroh, Phys. Lett. A 249, 265 (1998); Oriols, Martín and Suñé, Phys. Rev. A 54, 2594 (1996).

## 4.13.0 — 2026-12-05
- Class lock (Pablo: students should get each part of the app when the class reaches it, not before). A class link, `index.html?class=<any name>`, opens on "Wait for your instructor" with a code box. Three stages, each opened by a code the instructor shows: Water wave (with Marbles), then Electrons (with the Physics and Views tabs), then the Quiz tab. A code opens its stage and every earlier one; a small "Next: …" box at the bottom right takes the next code. The stage reached is kept for the browser tab (sessionStorage), so a reload does not lock again.
- Codes for now: RIPPLE, DOTS, SCORE (stored as SHA-256 hashes in qontic-template.js). Not a security feature: the page without `?class` is open as before. It keeps a room in step.
- Shared module `shared/qontic-class-lock.js` (stages and what they lock are given by the app), so other apps can adopt it.
- Checked: headless Chrome at 1440 and 390 px: locked start; wrong code refused; RIPPLE opens water with Electrons disabled in Send and Quiz, Physics, Views hidden; setting Electrons by script is bounced back to water; reload keeps the stage; DOTS and SCORE open the rest; a later code skips ahead; without `?class` nothing changes; no console errors. Node tests unchanged (source-packet.mjs fails as before 4.13).

## 4.12.1 — 2026-12-03
- "Add detectors" deleted, not hidden (Pablo). The button, its label and tooltip code and its sync function are gone. Best settings, which removed detectors by clicking that button, now calls clearAllDetectors() (double-slit.js) directly.
- The canvas can now be stretched to the window's right edge (Pablo: it stopped short). The page column is capped at 1758 px and centred; with a custom size the cap is lifted with the panel kept in place, and the canvas sits at the left of its column so its right edge follows the mouse. Double-click the grip restores the default layout.
- Checked: headless Chrome at 1440 and 2560 px: drag to the right edge reaches 1421 and 2541 px, panel does not move; Best settings with a detector on clears it; no console errors.

## 4.12.0 — 2026-12-03
- Canvas resizable with the mouse (Pablo): a grip at the bottom-right corner sets width and height (Shift keeps proportions, arrow keys step, double-click returns to full width at 4:3). The size is remembered in localStorage. Hidden in the expanded view, which has its own shared grip, and on phones. App-local (js/canvas-resize.js); a candidate for the shared template.
- "Add detectors" button removed from the panel (Pablo: its label overflowed, and the D toggles under the slits do the same). The element stays hidden because Best settings clears detectors through it. Help and Physics text updated.
- Checked: headless Chrome, drag to 714 × 566 px, reload keeps the size, expanded view unaffected, double-click restores 1040 × 779; electrons and water; no console errors.

## 4.11.1 — 2026-12-03
- Send menu on the same row as the two buttons (Pablo: more compact panel). Row font 13 px so all three fit at 340 px.
- "Nice fringes" renamed "Best settings", with a neutral tooltip, so the label does not tell students what electrons will do before they predict it (Pablo). Behaviour unchanged; it was already hidden for marbles and water.
- Separation-limit note rewritten (Pablo found it unclear): "8 slits 760 nm apart do not fit in front of the source, so the separation is set to 109 nm. With fewer slits it goes back to 760 nm."

## 4.11.0 — 2026-12-02
- Water: one curve at a time, chosen with a new water-only **Curve** menu (Intensity |ψ|² / Amplitude |ψ|) (Pablo).
- Water: **Wave height** slider, 0.1–0.8 cm, default 0.5 cm (Pablo). Sets the incoming crest height: 2D contrast, 3D surface height (at the tank's scale), floats and cascades. The curves are on a fixed scale (full width at 0.8 cm), so |ψ| grows in proportion and |ψ|² with the square, while the pattern stays put (linear waves). Physics text explains this and the limit (large waves are not linear).

## 4.10.3 — 2026-12-02
- Water: both |ψ|² (filled, yellow) and |ψ| (dashed, light blue) on the right, each scaled to its own maximum, in 2D and 3D (Pablo). Legend in 2D replaces "how hard the floats bob". Physics text: which one pairs with counts (|ψ|²), and that |ψ| here is uncompressed while the floats use the display compression.

## 4.10.2 — 2026-12-02
- 3D water: the intensity curve stands upright just past the screen gutter (height = |ψ|², filled, translucent), like the marbles' bars, instead of lying flat on the floor (Pablo). Physics text: the curve is |ψ|², the time average of the height squared; |ψ| is the largest height a float reaches; |ψ|² is what pairs with counts per bin.

## 4.10.1 — 2026-12-02
- Marbles no longer look split between two bins (Pablo). A marble reaching the screen near a divider was drawn falling straight down onto it. Now the bin is fixed by where the marble reaches the screen (the same bin it is counted in) and, as it drops, the dividers guide it to the centre of that bin, in 2D and 3D. Counts unchanged.

## 4.10.0 — 2026-12-02
- Marbles: a bin trench at the screen (Pablo: like the trench at the wall, more realistic). 1.5 cm wide, split into bins of at least 1.25 cm (a marble is 1 cm; 38 bins for the default 48 cm screen, was 60 histogram bins narrower than a marble). A marble reaching the screen drops into the bin in front of it and is counted when it lands; each bin lightens as it fills, and the histogram right of the trench counts the marbles in each bin. The screen line and the scatter of dots are gone. 3D: the same trench with dividers cut into the board, marbles drop into it, bars stand past it. Physics unchanged (same landing points; only the bin width changed).

## 4.9.2 — 2026-12-02
- 2D water: the zone about 40–60° from the beam still looked blurred (Pablo). Cause: physics, not drawing. It is the single-slit diffraction minimum (sin θ = λ/a: 41° for λ = 2.7 cm, a = 4.1 cm), where |ψ| is 4–11% of its value straight ahead over a wide band (computed with the engine at 25 cm). With display exponent 1/2 those waves showed at about 30% contrast, which read as a smear. Exponent now 0.35 (also in 3D, floats and cascades, which share the same display field): the small waves there show as crisp crests, and the true nodal lines stay as thin calm seams. Physics text updated with the reason.

## 4.9.1 — 2026-12-02
- Sharper 2D water (Pablo: still blurry in places). Cause: the surface was coloured on a coarse grid (up to 3 px per point) and the coloured image was then scaled up, which smeared the crests, more so on high-density screens where the canvas itself was stretched. Now the height is interpolated per pixel and coloured afterwards, at the screen's own pixel density (capped at about 1 M pixels for the water), with steeper contrast and slope shading from a light at the upper left, as in a ripple tank. The 2D canvas is backed at the device pixel ratio. Physics unchanged: same field, same compression.
- Checked: headless Chrome at device scale 1 and 2, desktop and phone, 2D and 3D; tests/classical.mjs 20/20; no console errors. Software rendering in headless Chrome drops to about 40 frames per second at scale 1; to be checked on real hardware.

## 4.9.0 — 2026-12-02
- Water cascades (Pablo: more realistic). In front of the wall (away from the slits) and past the screen, the water spills over the edge into a 1.2 cm gutter, so no wave comes back: the visible reason for the model's no-reflection assumption, as the trench is for marbles. The foam follows the water height at the edge: at the wall the whole cascade pulses with the incoming wave; at the screen crests spill and troughs do not, so the cascade is lively at the bright bands and calm at the dark ones. Drawn in 2D (gutter, foamy lip, falling streaks) and in 3D (gutters cut in front of the wall and past the screen, water reaching the wall only at the slits, translucent falling sheets drawn by a shader that reads the same field). In 3D the screen wall is gone for water: the water ends in the cascade.
- Physics text: cascades explained; a real cascade or beach absorbs most of a wave, not all; the model assumes all.
- Checked: headless Chrome (software WebGL), 2D and 3D, desktop and phone; no console errors.

## 4.8.2 — 2026-12-02
- Water in 2D sharper (Pablo: blurry in places). The field is now computed on a grid of about 15 points per wavelength (was ~7, a 4 px grid stretched to the screen), and only up to the screen. The display shows Re[D e^−iωt] with D = (ψ/|ψ|)(|ψ|/ψ_ref)^½: crests and troughs exactly where they are, amplitude compressed so weak waves far from the slits are crisp instead of washed out (they looked blurred), dark bands still still.
- Water in 3D drawn on the graphics card (Pablo: bumpy, not like water). The field D is uploaded once as a texture; the shader sets the height and slope every frame (smooth motion, no per-frame work on the processor), on a mesh about 2 px fine. Water shading: deep-to-shallow colour, sky reflection growing at grazing angles (Fresnel), soft sun highlight. Heights no longer clipped (the old tanh flattened the crests). The incoming straight wave is computed in the shader.
- Checked: headless Chrome (software WebGL), 2D and 3D water, desktop and phone; no console errors.

## 4.8.1 — 2026-12-02
- The marbles / water 3D view is switched by the toolbar's 3D button (top right), the same button as the electrons' 3D wave surface (Pablo), instead of a box in the Core panel. With marbles or water the button is shown at every level (with electrons it starts at Standard, as before). Choosing Marbles or Water still switches the electron 3D surface off; returning to Electrons leaves it off.

## 4.8.0 — 2026-12-02
- 3D for marbles and water (Pablo). A 3D box next to Colour by slit / Show crests: water as a moving surface (height = Re[ψe^−iωt], the same field as the 2D picture, compressed for display), the incoming straight wave, the wall, the screen with its floats, and the time-averaged intensity on the floor past the screen; marbles as balls on a board, with a real trench in front of the wall (gaps at the slits) that they drop into, and the pile on the screen as bars stacked by slit. Drag to rotate, wheel or pinch to zoom, right-drag to pan. three.js is loaded only when 3D is first ticked (new js/classical-3d.js, drawing only).
- Colour by slit now colours a marble only after it has gone through a slit (before, it was coloured from the start, as if it knew).
- Checked: headless Chrome (software WebGL) at 1440×1000 and 390×844, water and marbles in 3D, back to Electrons; no console errors.

## 4.7.3 — 2026-12-02
- Fix: returning from Marbles or Water wave to Electrons showed the 3D wave view (Pablo). Cause: the 3D view is remembered between visits; if it had been on, it stayed on under the marbles or water with its button hidden, and appeared on Electrons. Choosing Marbles or Water wave now switches 3D off (the remembered setting too). Checked headless with the 3D setting stored: Electrons comes back flat.

## 4.7.2 — 2026-12-02
- Marbles no longer bounce (Pablo: marbles bouncing back make a mess). A 1.5 cm trench runs along the front of the wall, with gaps where a marble fits through a slit; a marble that would hit the wall or clip a slit edge drops into it (drawn shrinking and fading). Which marbles get through is the same rule as 4.6.1 (centre at least one radius from both edges). The bounce engine of 4.7.1 (marblePath) and its tests are removed.
- tests/classical.mjs back to 20 checks.

## 4.7.1 — 2026-12-02
- Marbles bounce (Pablo: being absorbed by the wall did not look real). Each marble is a hard 1 cm ball that bounces elastically off the wall face (x velocity reversed) and off the slit edges (velocity reflected about the line from the edge to the ball's centre). Marbles that hit the wall come back out of the picture; marbles that clip an edge are deflected, some through the slit, some back. No marble–marble collisions, no friction, spin or gravity. The whole path is computed at launch (js/classical-engine.js marblePath) and animated at constant speed.
- tests/classical.mjs: 26 checks (added: head-on face bounce, angle in = angle out at the face, every edge bounce touches the edge at distance r and obeys v′ = v − 2(v·n)n, no path crosses the wall outside a slit, all that pass clear both edges by r, two-slit pile still = slit 1 + slit 2 bin by bin).

## 4.7.0 — 2026-12-02
- Quiz for marbles and water (Pablo). With Send on Marbles or Water wave the Quiz tab shows eight predict-before-you-watch questions instead of the electron quiz, at every level: two-slit marbles (two piles); closing a slit leaves the other pile unchanged; water bands; opening a second slit can make the water still; one slit gives one broad band; longer wavelength and closer slits spread the bands; which one adds like "slit 1 + slit 2" (marbles). Each question sets Send, the slits and the geometry; Watch it runs the marbles or the water; leaving the quiz puts back the user's Send, slits, separation and wavelength. Switching Send back to Electrons brings back the electron quiz.
- Quiz pictures: marbles drawn as balls in front of the wall, water as straight wavefronts.
- Checked: headless Chrome, all eight questions (Send, slits, separation and wavelength as intended), Watch it (classical run starts, electrons stay off), leaving restores; electron quiz back on Electrons; no console errors.

## 4.6.2 — 2026-12-02
- Audit of every control at Basic, Standard and Expert with Marbles or Water wave chosen (Pablo: the quiz only makes sense for electrons). Hidden while marbles or water are shown, restored on Electrons:
  - Quiz and Views tabs (electron quiz; the three views).
  - Engine and Expert tabs of the control panel (analytical/numerical engine, Many-Worlds and flow options).
  - Advanced: Particle (electron/neutron), Slit extent, Slit balance, Tail length, Packet interval, Source to wall, Screen pixels.
  - Display: Wave, Probability curve, Screen hits, Sensor band, Slit wall, Screen and Distance-scale opacities; Arrows and Streamlines; the floating phase key.
  - Toolbar: Grid, Coordinates and measure (in addition to 4.6.1's 3D, Edit geometry, Pilot-Wave field, Arrows, Distance scale). Keys V (view) and W (wave display) do nothing.
- Kept: Send, Number of slits, open/close slits, Wavelength (water), Slit separation, Screen distance, Screen length, Slit width (shown as the opening in cm), Speed, Start/Stop/Reset, Background, Light theme, Physics tab (classical section first), Screenshot, Record video, Share link (keeps ?send=), Expand.
- Checked: headless Chrome at each level in water mode, then back to Electrons (tabs, toolbar and controls as before); Expand works; no console errors.

## 4.6.1 — 2026-12-02
- Marbles and water in real units (Pablo: nm make no sense for them). The picture stands for a 64 cm ripple tank; slit separation, screen distance, screen length and wavelength show cm instead of nm while Marbles or Water wave is chosen; a 10 cm bar and the main lengths are drawn on the canvas. Source to wall, packet length and source width are hidden (marbles start at the left edge; the water wave arrives straight).
- Marbles are 1 cm across, drawn to scale, and pass a slit only if they fit (a marble touching an edge is stopped). Fewer in flight, so they can be told apart.
- 3D, Edit geometry, Pilot-Wave field and Arrows buttons hidden while Marbles or Water wave is shown. Clicking 3D there switched the hidden electron picture to 3D, which then appeared on returning to Electrons (the likely cause of the 3D view Pablo saw; not reproduced by selecting Electrons alone).
- Physics text corrected: the water and electron bands coincide in the centre (first band within ~1%, second ~4% at the default settings) but part farther out; the water picture uses exact path lengths (bands spread with angle on a flat screen, near field), the electron engine the small-angle approximation. 4.6.0 said they sit at the same places.
- tests/classical.mjs: 20 checks (added: marbles of finite size clear both edges and land in the shrunk shadow; fraction through = (opening − diameter)/wall; tank scale).

## 4.6.0 — 2026-12-02
- New **Send** selector above the picture: Electrons (unchanged), **Marbles** or **Water wave** through the same slits, as a classical baseline before the quantum experiment (PHYS 100, first class). Built into N-Slits rather than as a new app, per the App Standard (overlap rule, freeze).
- Marbles: straight lines from the left edge, random height, ±10° spread; each open slit casts its own pile and the pile on the screen is the exact sum of the single-slit piles. Colour by slit (option).
- Water wave: Huygens wavelets from each open slit (amplitude ∝ 1/√r), surface height Re[ψe^−iωt] animated, floats on the screen line, time-averaged intensity |ψ|² on the right; Show crests draws the crest lines. Its wavelength in pixels is λ s_y²/s_x, so the bright bands sit where the electrons' bands do.
- Slit count, open slits, width, separation, screen distance and the Wavelength slider act on both. Views, which-slit detectors and Nice fringes are hidden while Marbles or Water is chosen. ?send=marbles or ?send=water opens on that picture.
- Physics tab: new section "Marbles and water: the classical baseline". New engine js/classical-engine.js (no DOM) with tests/classical.mjs (17 checks: two-slit fringes at r₂−r₁ = mλ, single-slit first minimum at w sinθ = λ, centre ×4, total intensity conserved, marble piles additive, wavelength matching).

## 4.5.9 — 2026-11-28
- A fresh page (and Reset all settings) starts at 2× speed at every level (Pablo; was 1×). A saved speed is kept.

## 4.5.8 — 2026-11-28
- Numerical 3D: the wave colours come again from the engine's picture (a 97 × 65 copy, every frame); heights stay on the GPU-sampled ψ. Pablo saw the phase colours move unevenly with 4.5.7, where the colours were computed from single grid points of ψ read back a frame late.

## 4.5.7 — 2026-11-28
- Numerical 3D smoother: ψ is sampled on the GPU at the 97 × 65 mesh points and read back asynchronously (pixel buffer and fence, one frame late), every frame; with the Classic palette the colours are computed from those samples. Before: a copy of the 640 × 480 WebGL picture and a whole-field readPixels (both stall the GPU) plus a 307,000-cell loop, heights only every 40–120 ms. Profile (software GPU): readPixels/drawImage stalls and the JS loop gone.

## 4.5.6 — 2026-11-28
- Time between packets (analytical engine, Auto interval): the next packet now starts so that its first hits come about 0.5 s after the last hits of the previous one (period = passage of ±2σₓ + 0.5 s at the chosen speed). Before, each packet waited until the previous one was finished and then crossed the whole picture (8–9 s without hits at 1×). Measured at 1×, Orthodox: gaps 0.5–0.9 s (were 8.5 s). Many Worlds slow motion still sends one packet at a time; the numerical engine still runs one packet at a time (one computed wave).
- 3D view smoother: (1) the old objects were disposed before the new ones were drawn, so three.js recompiled every shader program each frame; (2) the analytical engine computed heights and colours for all 640 × 480 cells per frame though the mesh samples 97 × 65. Now programs are kept and only the sampled cells are computed (JS time per 3D frame from ~25% to ~1% in the profile). Numerical 3D heights read from the GPU every 40 ms (was 120 ms).

## 4.5.5 — 2026-11-28
- Pilot Wave particle colour is one setting for both engines (was separate, numerical default By slit): same default (Uniform, green) and the same choice in the analytical and numerical engines.

## 4.5.4 — 2026-11-28
- Pilot Wave particles and trajectories green by default (#00c853; was red, lost against the red/blue wave; Basic had used slit colours until 4.4). A saved red default becomes green. With Uniform colour the hits on the screen keep the blue hit colour, apart from the green curve. Particle and trajectory colour swatches (Display) shown at every level (were Standard and up).

## 4.5.3 — 2026-11-28
- Reset all settings (Display tab) now gives exactly what a first-time visitor sees: it clears every N-Slits key (was missing packet and flow settings, arrows, Many Worlds slow motion, level and others), returns to Basic, and drops the share-link settings from the address. Checked: Expert/Pilot Wave/6 slits/numerical/200 per packet link → Reset → identical to a fresh page.

## 4.5.2 — 2026-11-28
- Direct PW checkbox shown in the Pilot Wave view at every level (was Expert only), off by default.

## 4.5.1 — 2026-11-27
- Direct PW off by default (Pablo): Pilot Wave shows every particle sent, including the ~86% that stop at the wall at the default settings, so the screen fills more slowly. A stored choice is kept; the control stays at Expert. Physics text updated.

## 4.5 — 2026-11-27
- Numerical controls simplified. Engine tab: Wall (Reflecting / Absorbing; Mask at Expert), a Numerical defaults button, Current (Expert), and "Closing a slit during a run" folded (Expert); its Blade is now "Blade material" and says it does not change the wall (Pablo's link had Wall: Reflecting with Blade: Absorbing, closing time 7: the wall was not absorbing). Trails, half-life and particle size moved to the Display tab (numerical engine, Pilot Wave only).
- Below Expert, a line lists Expert-only numerical settings still in use (Mask wall, Pauli current, absorbing blade, closing time, replay, show change) with Numerical defaults to reset them.
- Checked with Pablo's link: Standard shows "Expert settings in use: absorbing blade, closing time 7 σₓ/v"; Numerical defaults clears it; Display block only in numerical Pilot Wave; no page errors.

## 4.4 — 2026-11-27
- Changing the level changes nothing but which controls are shown (Pablo). Removed: hidden controls reset to defaults below their level (screen length and distance, source position, packet and slit widths, particle colour, Direct PW, slit extent and balance, tail, interval, detector pixels, flow); Basic speed 3×; Basic's own packet count; Basic slit-separation cap (700 nm), at most 4 slits and λ ≥ 30 nm; Basic forcing the analytical engine and dropping the One-particle preset; Expert numerical options (current, blade, closing time, replay, show change, trails) and the Mask wall reset below Expert. The engine label shows at Basic when the numerical engine is on. Values saved by the old level defaults are restored once. Fresh page: 30 particles per packet at every level (was 400 above Basic).
- Checked: Expert (6 slits, 250 nm, screen 2000, distance 1500, λ 25, numerical, 200 per packet) and Standard (4 slits, 500 nm) through Basic/Standard/Basic/Expert: every value and the scale identical at each step; old saved values restored; notebook unaffected; no page errors.

## 4.3.3 — 2026-11-27
- Bug: switching level could draw the slits (and the wave) off-centre. Basic resets hidden geometry controls to their defaults (screen length 1200 nm, screen distance, source position); the value was written without the input's change handler, so the picture kept the previous screen's centring (e.g. Standard with screen 2000 nm → Basic: four slits shifted up by 400 nm). Level defaults now go through the control's change handler. Checked: Standard 2000/500 nm and 800/206 nm, 4 slits, Basic ↔ Standard twice: slits symmetric at every step.

## 4.3.2 — 2026-11-27
- Many Worlds Slow motion and the packet count are coupled: ticking Slow motion sets Particles per packet to 1, unticking brings the previous number back; choosing more than one particle unticks it. At Basic, choosing one particle per packet in Many Worlds ticks it (unless turned off at Basic). The box is no longer ticked by default at Basic with 30 per packet. Checked at Standard and Basic, and the notebook's Many Worlds buttons.

## 4.3.1 — 2026-11-27
- One packet-count control at every level: "Particles per packet" in Core (Basic included). The Basic-only "Electrons per wave" slider is gone; Basic still keeps its own value (default 30) and the Standard/Expert value comes back when leaving Basic. The label no longer changes with the view (was Hits / packet or Part./packet). Captions, Many Worlds note, Views text and quiz say particles per packet.

## 4.3 — 2026-11-27
- The packet count (Hits / packet, Part./packet) moved from Advanced to Core at Standard and Expert (Basic keeps Electrons per wave in Core). Captions say Core.
- Many Worlds: the branch count is shown at the top right of the picture at every level (same number as Branch records; in embeds below the Open in N-Slits link).

## 4.2 — 2026-11-27
- Many Worlds: the split (slow motion) is drawn only with one electron per packet; it no longer forces the count to 1 or locks the Electrons per wave / Part./packet controls. With more, each hit multiplies the Branch records (now shown at every level, Basic included) and the screen fills as in the other views; a note under Slow motion says so. At Basic the split still stops after 3 hits of a run.
- Numerical engine, Orthodox and Many Worlds: the computed wave is dimmed in proportion to the packet's particles detected on the screen (one particle: it disappears at the hit, as in the analytical engine); kept during a split; Pilot Wave keeps the whole wave. Before, the wave kept arriving at the screen after the hit and the split.
- Views text updated (Basic Try this; slow-motion paragraph).
- Checked: Basic MW 1 per wave splits for 3 hits then counts; 30 per wave no split, Branch records 100^150 shown; numerical Orthodox opacity 1 → 0 at the hit → 1 for the next packet; no page errors.

## 4.1.1 — 2026-11-27
- Embed mode: on narrow screens the settings panel and readouts fold under a Controls button (picture first); the page reports its height to the notebook, which sizes the frame (phone frames 1,100 → ~500 px). Arrows panel larger (R 60 px) and, on narrow screens, below the picture instead of over it.

## 4.1 — 2026-11-27
- Arrows at a point P (toolbar button; link keys arrows=1, arrowsY=<nm from the screen centre, down positive>). Analytical engine only. A gold P on the screen (drag, or arrow keys) with dashed lines from each open slit; a panel draws each open slit's term of the computed wave at P (sourceComponents) as an arrow, added tip to tail, with the sum; readouts r₂ − r₁ in λ (two slits), |ψ₁+ψ₂|² and |ψ₁|²+|ψ₂|², in units of the central peak with all slits open. With which-slit records the arrows are not added (one sum per record). Nothing is reset when P moves. Used by Part 3 of the Double Slit notebook.
- Checked: centre 1.00 / 0.50; first dark band (y = 83–86 nm at λ 50, d 300, D 1000) r₂ − r₁ = −0.49 λ, |sum|² = 0.10 (the minimum of the app's curve, not zero: at P the two beams differ in strength); next bright band 0.71; one slit at the centre 0.25.

## 4.0.2 — 2026-11-27
- Basic "Electrons per wave" slider: during a run, every frame reset it to the value in use, so dragging did nothing (it worked only while stopped). The slider now keeps the dragged value and applies it on release. Checked: drag during a run 30 → 87 → 7.
- Embed mode: the notebook's set-up buttons apply a set-up to the running app (view, slits, λ, geometry, electrons per wave, speed) without reloading; set-ups that change level, engine or preset still reload. A link's speed is now applied.
- All module imports get a new cache key (te402); the 4.0 imports still used the 3.x key te31.

## 4.0.1 — 2026-11-27
- Embed mode for the Double Slit notebook: `?embed=1` hides header, footer, shortcut hint and level switch, keeps settings frame-local (memory only), adds an "Open in N-Slits ↗" link (full URL without embed/level). Links can set Basic electrons per wave (packetCount with level=basic) and start the run (run=1). Share links never carry embed or level.

## 4.0 — 2026-11-27
- Published as N-Slits 4.0 (= 1.0-dev.31), at apps/comparative/n-slits, id `n-slits`. Replaces N-Slits 3.0 and the numerical double-slit and N-slit apps; their old addresses redirect here (the numerical ones open the numerical engine at Standard).

## 1.0-dev.31 — 2026-11-27
- Background travels in share links like the other display options: a link from a black screen carries bg=black and opens black (and is remembered); a link without it opens grey. Checked: link from black → fresh browser black; link without bg in a black browser → grey.

## 1.0-dev.30 — 2026-11-23
- Title is "N-Slits" (page header, browser tab, catalogue entry, version line); "two engines" removed.

## 1.0-dev.29 — 2026-11-22
- Share links: the Engine tab now shows the linked numerical options (Current, Blade, Closing time, Replay; before only the data was set and the buttons showed the defaults); Show change and its gain travel in the link.
- "Apply slit changes when the packet reaches the wall" survives a reload and travels in share links.
- Found by the second persistence sweep on dev.28 (157 checks; remaining differences: Background is a per-browser display preference and is not in share links).

## 1.0-dev.28 — 2026-11-22
Exhaustive review: scripted sweep of every control (124 controls, 54 level × engine × view × tab contexts, 2513 actions, no JS errors) plus a persistence check, then three reviewers (one per level) working from the evidence. Fixes:
- Numerical conditioning: a trial particle passes only if it leaves the wall's exit face without being absorbed (before: the wall mid-plane, so particles absorbed in the back half of the Mask/Absorbing layer counted); conditioning now works with detectors (validity checked before the records are set up); absorption random numbers are seeded by the particle's own seed (replays repeat them, fresh packets get new ones); the pass fraction is updated only from completed packets. Checked: Mask wall and detector runs, 400/400 conditioned particles not absorbed.
- Many Worlds at Basic: slow motion splits the first 3 hits of each run, then switches off with a note; plain wording at Basic (place, probability, "the dot lands · the world splits"); "Branch to follow" label; "Weights" instead of "Prob.".
- Controls: Wave range, Color scale and the W hint hidden with the Classic palette (Show menu reappears when another palette is chosen); flow overlay and packet interval disabled in the numerical engine, slit balance outside the Mask wall, blades with the Mask wall, trail half-life hidden with Lines, each with the reason in its tooltip; Electrons per wave shows the number in use; a detector is removed when only one slit is left open; particle colour pickers hidden at Basic; tooltips for every Display row; plain Basic tooltips (slit separation, Nice fringes, separation limit); Try-it preset restores the "apply at the wall" tick; energy as 6.02×10⁻⁴ eV; shorter phase-key caption.
- Persistence: packet settings, flow settings, engine choice and which-slit detectors survive a reload; the engine chosen above Basic comes back after visiting Basic; Background buttons show the stored choice after a reload; share links no longer carry the level twice.
- Texts: validity numbers for λ ≤ 70 nm; Classic phase colouring described; numerical conditioning in every view described (first packet after a change, Replay clicks); Pauli current: corrected argument and sign convention (+z out of the screen, y upward, shift ≈ λ/4π); Direct PW tooltips and Slit width/extent tooltips (numerical openings are physical); about 13% of Direct PW paths cross outside the drawn opening; arrows/streamlines text Expert-only; 3D text for both engines; fringe readout labelled "(analytical curve)" in the numerical engine and "up to about 15%"; Basic texts say "hit" (flash plus a bar) instead of "dot", explain wave colours and that slit changes start a new run; Pilot Wave captions without "Direct PW" below Expert; legend "dots = hits per pixel with ±√n error bars · strip at the screen = the same counts as a bar chart".
- Quiz: Q2 starts at 600 nm and gives the measured factor; Q3 says hit; Q4 without the dip claim; Q10 answer qualified ("in this model"); Q12 notes the first packet; Q15 Pauli argument and sign; Q16 Mask/reflection corrected.

## 1.0-dev.27 — 2026-11-22
- Basic Core: "Electrons per wave" slider (1–100, default 30), the number of electrons each drawn wave stands for. Stored separately for Basic; the Standard/Expert hits-per-packet value is kept and comes back. Locked to 1 while Many Worlds slow motion is on. Cleared by Reset all settings. Quiz explanation updated.
- Checked: slider at Basic only, value carried to the run (caption "one electron" at 1), level round trip, MW lock, reload; te69, te12x, te27x; no console errors.

## 1.0-dev.26 — 2026-11-21
- Many Worlds slow-motion splitting works in the numerical engine: numerical hits go through the same branch split, with weights from the computed screen flux.
- Numerical hits are conditioned on passing a slit in every view (Orthodox and Many Worlds too, as the analytical engine counts only screen detections); Pilot Wave follows the Direct PW setting.
- 3D view: the screen curve and hits lie flat on a light panel beyond the screen instead of standing up; camera re-centred.
- The drawn slit openings are the same in every view (Direct PW no longer draws its ±3σ sampling window), so slits no longer grow when switching to Pilot Wave.
- Checked: numerical MW split (100 branches, one followed), 3D screenshot, Orthodox vs Pilot Wave slit region pixel-identical at Basic, te69, te12x, te27x, te73; no console errors.

## 1.0-dev.25 — 2026-11-21
- Direct PW (postselection on passing a slit) on by default at every level (Expert can switch it off). Pilot Wave now records as many hits per packet as the other views: at Basic 150 vs 150 in 20 s (before: 24, with 155 particles stopped at the wall). Caption and Physics text updated.
- Direct PW in the numerical engine. Each packet also moves invisible trial particles from |ψ₀|²; those that cross the wall are shown in the next packet from the same start, slot and seed (motion and absorption draws are deterministic for an unchanged wave). Exact conditioned samples: in the check, 400 of 400 shown particles passed in every conditioned packet. The first packet after a start or a change is unconditioned. setShutter/setSpin no longer count unchanged values as changes.
- 3D view works in the numerical engine (heights from the computed field, colours from the picture).
- Numerical trails default to Lines (stored Glow moved once).
- Checked: hit counts by view (Basic, Expert), numerical Direct PW over four packets, numerical 3D screenshot, te69, te12x, te27x, unit tests; no console errors.

## 1.0-dev.24 — 2026-11-21
- Display tab: Background Grey (default) or Black, both engines; stored per browser, cleared by Reset all settings.
- Numerical Pilot Wave glow trails are cleared when the next packet starts (and on reset). The fade now goes in steps of at least 15%: tiny per-frame fades are lost on an 8-bit canvas, which left faint trails on the screen for good.
- Checked: background pixels (black 0,0,0; grey 52,79,99), numerical Pilot Wave run on black, te69, te12x; no console errors.

## 1.0-dev.23 — 2026-11-21
- Classic palette back on the slate-grey background used before dev.17 (both engines), instead of black. The wave now fades into the background where it is weak (alpha = brightness), so it looks the same as before on black but leaves no dark halo on grey. Phase-key caption "Faint: weak wave · vivid: strong wave".
- Checked: screenshots of the analytical engine at Basic and the numerical engine at Standard; no console errors.

## 1.0-dev.22 — 2026-11-21
- Many Worlds at Basic now shows the world splitting at each hit. The slow-motion branching option is visible at Basic and on by default there (remembered if the user switches it off). Plain label "Slow motion: the world splits at each hit", a one-line hint on what each small picture is, and a Basic status line without "Born weight".
- Basic caption reads "one electron" when a wave stands for one electron.
- Basic Views "Try this" for Many Worlds describes the splitting.
- Checked: headless run at Basic (100 branches shown, one followed), Standard unchanged, regression scripts with no console errors.

## 1.0-dev.21 — 2026-11-21
Fixes and changes from the ten-student review of dev.20 (context/2026-11-21-n-slits-two-engines-ten-student-review.md); Pablo approved all recommendations.
Bugs
- Slit separation slider moves both ways again (dev.13 kept the larger of old and new values). The user's separation is taken from the user's own slider/box changes and from app setters (Nice fringes, links).
- Direct PW and the particle Color menu really hidden at Basic (their rows were created after the level tagging; now tagged at creation).
- Fringe readout: peaks down to 8% of the maximum count, so a few fringes are found (λ 50, d 200, D−L 2000 now reads ≈ 434 nm instead of "no fringes"); the tooltip says why it can differ from λ(D−L)/d; with Nice fringes the same spacing everywhere.
- Nice fringes removes detectors first, starts the run (as its tooltip said), un-highlights; plain caption at Basic ("Wavelength 50 nm, slits 630 nm apart, screen 3000 nm away: 7 bright bands about 235 nm apart").
- Share links keep the level (hash wins over ?level=), λ at Basic, the wall, current, blade, closing time, absorber and replay.
- The header view label is hidden on the Quiz tab (Q5 gave away its answer).
- Changing the current (Schrödinger / Pauli) starts a new run in the numerical engine (the record was a mix of two currents).
- Numerical engine after a live slit change: the earlier prediction stays (dashed) and the stats say "(front: earlier)" until the change reaches the screen.
- Try-it preset sets its own wall, blade, closing time and current. Show change is disabled while detectors are on. Switching view while paused redraws the picture. Typed values outside a range show the range. Escape closes the palette chooser; its Close no longer overlaps the title. Screenshots are named n-slits-two-engines-*.png. Missing space in the numerical caption; numerical Orthodox/Many Worlds caption says the hits are drawn from the computed flux and that its sharp-edged slits differ from the analytical soft ones.
Text
- Quiz: Q3 "cannot be predicted" (not "random"), Watch it sends one electron per packet; Q4 "the two single-slit bumps, added"; Q6 cross-reference; Q9 "the Orthodox view"; Q10 "in the analytical engine"; last question no longer relies on the Expert-only Mask.
- Views: the Orthodox paragraph now states its open question (what counts as a measurement, why the state reduces), as the other views state theirs.
- Basic text plainer (high point / low point instead of crest/trough, "in every view", "the wave guides its path", wavelength defined; Basic Many Worlds and Pilot Wave captions without |ψ|², branch records or "paraxial").
- Physics: λ(D−L)/d throughout, grid formula with its margins, reflecting-wall L1 24%, absorbing transmission 15–18%.
Changes (decisions A–I)
- A. With detectors, Orthodox and Many Worlds give each hit its record (drawn from |ψ_b|²/Σ|ψ|² at that pixel): hits and bars take the record's slit colour (stacked bars at Basic) and the D that fired flashes.
- B. Basic runs at 3× by default (the speed set before comes back above Basic).
- C. Basic caption: "Each wave you see stands for 30 electrons sent one at a time; each electron makes one dot."
- D. Phase key hidden at Basic; docked key 150 px; its caption "Dark: no wave · bright: strong wave".
- E. One slit-colour order for any number of slits and both engines (sky blue, orange, bluish green, yellow, …; first four distinguishable with red–green colour blindness, checked with the palette validator).
- F. Views as three buttons ("View: Orthodox | Pilot Wave | Many Worlds"; shared controls, optional interpretation-style="segmented").
- G. λ up to 70 nm; default 50 nm at every level (Basic range 30–70 nm).
- H. Basic caps the slit separation at 700 nm (slits stay on the picture); the user's value comes back above Basic.
- I. Standard Physics opens with a summary: λ = h/p, |ψ₁+ψ₂|², d sin θ = mλ, Δy ≈ λ(D−L)/d, single-slit bump, detectors, views.
Checked: fresh Basic (λ 50, 3×, 30–70 nm, separation max 700, three view buttons, no phase key); slider down and up by keys; detector run with record-coloured stacked bars and D flash; Nice fringes (detectors removed, run started, one spacing); Standard summary visible only at Standard; λ 50 d 200 D−L 2000 readout; quiz label hidden; share links (expert numerical options and level; Basic λ 45) after reload; numerical live close "(front: earlier)"; regression (te12, te15, te26, te27, te37, te39, blocker test), unit tests; phone and desktop screenshots; no page errors.

## 1.0-dev.20 — 2026-11-21
Pablo: no good place for the phase key on the canvas; agreed to put it under the picture.
- The phase key is docked by default at the left of the caption under the picture (112 px), where it covers nothing. Its ⇱ button floats it over the canvas (drag, resize, fold to an icon, as in dev.18–19); ⇲ puts it back. The choice is remembered.
Checked: docked on desktop and phone (390 px), float → fold → unfold → dock, saved mode; no page errors.

## 1.0-dev.19 — 2026-11-21
Pablo: make the phase key resizable.
- Phase key resizable from its top-left corner (the bottom-right corner stays put), 120–320 px wide; the size is remembered with the position. Smaller fold button.
Checked: resize from 168 to 120 px keeps the bottom-right corner, size saved; no page errors.

## 1.0-dev.18 — 2026-11-21
Pablo: make the wave phase key floating and foldable to an icon, placed by the hit histogram and probability curve.
- The Classic phase key is now a floating panel over the canvas (was painted on the field): it starts at the bottom right, over the screen histogram and curve; drag it anywhere; the "–" button folds it to a round phase-colour icon, and a tap on the icon opens it again (Enter/Space too). Position and folded state are remembered. On narrow screens it starts as the icon. Shown only with the Classic palette and while Show change is off.
Checked: default position over the histogram, fold, drag the icon, unfold, remembered state, hidden with Heat; no page errors.

## 1.0-dev.17 — 2026-11-21
Pablo: unify the colours of the two engines; make the numerical look the default and put it in the wave palette list; add a heat palette (cold blue, hot red).
- Wave palette list (Display → Wave): new first entry **Classic**, the default for both engines: phase in blue/red over a purple density on a black background, the phase key in the corner, a grey metal wall (the numerical N-slit app's look). The analytical engine now draws it with the same formula as the numerical shader (I = (1 − e^(−20ρ))^½, same phase colours and mix). The Show menu is hidden with Classic (it shows phase and density together).
- New palette **Heat**: cold blue to hot red through a light middle (diverging; suits cos θ and densities).
- The Engine tab's "Colours: Classic / App colours" row is gone: the palette decides in both engines. A saved palette equal to the old default (Blue) moves to Classic once; any other saved choice is kept.
- With which-slit detectors the analytical engine keeps drawing each record in its slit colour (on black with Classic), as the caption explains.
Checked: fresh page opens with Classic; analytical and numerical runs side by side (same colours); Heat in the analytical engine; detector records on black; regression (view/colour switching, live detectors, quiz walk); no page errors.

## 1.0-dev.16 — 2026-11-21
Pablo: the 1×/2×/4× zoom buttons on the canvas are not useful; remove them.
- Zoom bar removed (it came with the dev.8 port of the numerical app). The view stays at 1×; the distance scale and grid code still accept a zoom factor of 1.
Checked: no zoom bar at any level, run starts, no page errors.

## 1.0-dev.15 — 2026-11-21
Pablo: two green curves (solid and dotted) in the numerical engine are unclear; is the Mask wall needed (it looks like Absorbing); the brown engine label on the canvas is too loud.
- Screen curves in the numerical engine: the comparison curve (analytical prediction) is now dashed purple (was dark brown, read as green) and is drawn only once the numerical curve exists; before the first numerical packet reaches the screen the single curve is the analytical one, and the caption says so. The caption names both lines with swatches: "solid curve = numerical prediction (computed flux) · dashed = analytical prediction, for comparison".
- Mask vs Absorbing, measured (one packet each, default geometry): Absorbing lets 15.2% reach the screen, 5 bright fringes, L1 27% from the analytical curve; Mask 13.8%, 3 fringes, L1 8%; Absorbing vs Mask L1 31%. Not the same: Absorbing has sharp-edged openings in a thick wall (more diffraction); Mask has the analytical engine's Gaussian openings and is the like-with-like check of the two engines. Mask is now an Expert option (below Expert a Mask choice falls back to Reflecting and comes back at Expert). Physics text gives the numbers.
- Engine label on the canvas: short ("Analytical" / "Numerical"), small, translucent rounded tag in the corner, theme-aware (was a brown/blue box with long white text).
Checked: numerical run at Standard (curves and caption before and after the first packet), Mask hidden at Standard and restored at Expert, screenshots; no page errors.

## 1.0-dev.14 — 2026-11-21
Pablo: at Basic the dots without error bars look poor, use a histogram; and why does the wave change colour when a detector is added?
- Basic draws the screen hits as a histogram: one bar per screen pixel growing from the screen, in the hit colour (slit colours in Pilot Wave, By slit). Curve and bars share a scale with a 15% margin, so the tallest bars stay inside. Caption: "bars = hits so far at each place". Standard and Expert keep dots with ±√n.
- Detector colours explained. With a which-slit detector the state behind the wall is a sum of parts tied to different detector records; they no longer interfere and have no common phase, so each part is drawn in its slit's colour instead of the phase palette. The caption now says so in plain words at Basic ("with a detector the wave behind the wall splits into parts that no longer interfere; each colour is one part: slit 1 (detector fired) · slit 2 (no detector fired)") and more technically above Basic; it replaces the old one-line legend.
Checked: Basic run in Orthodox and Pilot Wave (histogram), detector captions at Basic (2 slits) and Standard (3 slits, detector on slit 2), screenshots; no page errors.

## 1.0-dev.13 — 2026-11-20
Fixes from a three-reviewer review of dev.12 (QA tester, introductory-physics teacher, quantum-foundations physicist; context/2026-11-20-n-slits-two-engines-three-reviewer-review.md) and Pablo's four decisions.
- **Blocker:** in the analytical engine, opening or closing a slit during a run restarted the run and wiped the hits (since dev.1: the comparison of old and new settings included the geometry object, which holds the slit states). The run now continues, the earlier prediction shows dashed until the change reaches the screen, and "Apply slit changes when the packet reaches the wall" and quiz Watch for the closing question work again.
- **Slit buttons (decision 1):** the number button only opens or closes the slit; a small D under each open slit puts a which-slit detector on it. Clicking the last open slit shakes the button (one slit stays open). The detector button says what it does: "Add detectors" / "Remove detectors".
- **Basic hits (decision 2):** 30 hits per packet at Basic (your number comes back above Basic), no ±√n bars and no sensor band at Basic; the caption explains the green flash where an electron arrives; the Basic Physics says that each packet stands for many electrons sent separately and one electron gives one dot.
- **Pauli (decision 3):** the current (Schrödinger / Pauli ↑ / Pauli ↓, renamed from "Guiding law") is a model choice used in every view: screen flux, green curve and hits follow it in all three views, so switching view never changes the record; Pilot-Wave paths use v = j/ρ of the chosen current. Row moved out of the Pilot Wave box (Expert). Physics and quiz text updated.
- **Basic Views and quiz (decision 4):** a one-page Views text at Basic (Orthodox, Pilot Wave, Many Worlds, each with a "Try this"); five new first-look questions at Basic (close a slit; slits closer; one electron; detector on one slit; which view draws paths). Standard has 13 questions, Expert 16.
- **Hidden settings take defaults:** below their level, controls take their fresh-page values and come back at their level (also across reloads): apply-at-wall, Show, screen distance and length, particle type, source width, packet length, slit width, particle colour (By slit at Basic), Direct PW, slit extent, slit balance, tail length, packet interval, source-to-wall distance, screen pixels, flow arrows/streamlines, slow-motion branching. Basic really caps the model at 4 slits; λ runs 30–50 nm at Basic and a first visit at Basic starts at 40 nm.
- **Basic clutter removed:** toolbar shows Screenshot, Video, Share, Expand, Distance scale (Wave range, Grid, Coordinates, 3D, Edit geometry from Standard); Pilot-Wave field button only in the Pilot Wave view; no wave-range panel over the source, no flow box, no slow-motion branching or Branch records, no engine badge, no W shortcut.
- **Fringes stat:** measured on the predicted pattern ("spacing ≈ … nm"); "no fringes: the slit beams barely overlap" when there are none (e.g. λ ≤ 25 nm at the default geometry); the textbook λ(D−L)/d is added from Standard on; tooltip defines D, L, d.
- **Source width** no longer shrinks the slit separation for good: the panel says when the separation is limited, and your separation comes back when the limit allows.
- **Zoom:** the distance scale and the coordinate grid follow the zoom and pan.
- **Quiz:** leaving the quiz restores view, slits, detectors, particle colour and apply-at-wall as well as the engine; links to a question carry the level and work at every level ("Copy link to this question" shown).
- **Smaller:** Basic legend uses the hit colour; "What is the difference?" link readable; Reset Defaults renamed "Reset all settings" and now also resets the numerical options; share links carry level and engine; "Show" hidden in Classic colours; view names spelled the same in header and button; "Src. Pos." → "Source to wall", "Det. Pixels" → "Screen pixels", Display "Detector" → "Screen"; "1 hit"/"1 particle"; Physics step count matches the Engine note; phone level buttons 40 px.
Checked: blocker test (clock continues through a slit click, "(front: earlier)"); slit/D toggles; level defaults and restore (slit balance 60 → 0 at Basic → 60 at Expert; 6 slits → 4 at Basic); λ 20/25 → no fringes, 30–45 measured; source width 100 → separation 113 with note, 400 → 300 restored; zoom 4× scale 20 nm; quiz 5/13/16, restore, ?level=standard&quiz=9; regression at Expert (view/colour switching, live detectors records 1e-6, Show change, quiz walk, record partition L1 0.029, Engine tab); unit tests; desktop and phone screenshots. Not changed: the numerical engine still draws the new prediction at once after a live slit change.

## 1.0-dev.12 — 2026-11-20
Pablo: the Engine tab text is far too long, the app is too complicated for beginners, and the blade is not explained; proposed a level switch. Agreed: Basic · Standard · Expert, Basic for first-time visitors.
- **Level switch** (shared controls, optional `levels` / `level` / `tab-levels` attributes; `data-level-min` / `data-level-max` on any element). Remembered; `?level=basic|standard|expert` sets it. Changing level shows or hides controls; it does not reset the run.
  - **Basic:** Core and Display tabs only; analytical engine; up to 4 slits; Nice fringes, detectors, slit buttons, λ, slit separation; Display: wave, curve, hits, wall, detector; stats: fringe spacing and hits; short caption; Physics shows a one-page "What you see" (no equations, explains the slit-button cycle open → closed → detector); quiz has the 5 first-look questions.
  - **Standard:** adds the Engine tab (switch, Wall, Colours, One particle), Advanced (particle, source width, packet length, slit width, hits per packet), screen distance and length, Show options, colour scale, sensor band, scales, all stats, full Physics, 8 quiz questions.
  - **Expert:** everything, including the new "Closing a slit during a run" box (one line of explanation; a "Try it" preset that closes slit 2 as the packet reaches the wall with Show change on; Blade, Closing time, Absorber W/E, Replay clicks, Show change), guiding law, trails, slit extent/balance, tail length, packet interval, source position, detector pixels, flow arrows; all 11 questions.
  - Below Expert, the expert numerical options take their defaults (not saved), so a hidden control never changes the physics.
- Engine tab introduction cut to one line with a link to Physics → "Two engines".
- **Slit seemed to cycle in the numerical engine:** "Replay clicks" was on by default, so each new packet reopened the slit and closed it again at the time of the click. Now off by default (old saved settings drop it), Expert only. Quiz presets no longer turn it on.
- Shared quiz: `reset(prepare)` for an app that changes its question list.
Checked: headless runs at Expert (view/colour switching, live detectors, Show change, quiz, record partition, Engine tab) and at each level (visible controls, tabs, quiz length, preset closes slit 2 at the wall, Basic returns to the analytical engine and keeps saved expert options); screenshots 1440×1000 and 390×844. `tests/source-packet.mjs` fails one assertion; it fails identically in N-Slits 3.0 (pre-existing).

## 1.0-dev.11 — 2026-11-20
Fixes from a review by ten simulated students (all ten found the Engine tab the right place).
Physics and numerics
- Particle absorption in the numerical engine used a `fract(sin)` random number, which loses precision on GPUs: with Wall: Mask the absorbing particles fell short of the wave (87 hits where 134 were expected). Now an integer hash: 135 vs 134.
- Detector records: each grid point behind the wall is assigned to the nearest open slit (sharp partition). The wave before the first detector goes to a record of its own (d0); removing a detector merges its slit back into d0 without restarting. Records sum to the total wave to 1e-6.
- Pauli guidance: the spin term now also enters the flux used for the screen curve, and applies only in the Pilot Wave view.
- Robert–Asselin filter ν reduced from 0.01 to 0.002; the fourth-order scheme's phase error is 0.4% per packet length (1.3% before).
- Show change: statistics freeze when the cut reaches the screen, marked "(when the cut reached the screen)".
- Governor: starting budget 8 steps per frame, smoothed in wall time; the note says "GPU-limited" when the run falls below 90% of the requested speed.
- ħ and mₑ: CODATA values (ħ was 1.054e-34 J s).
Text
- "Two engines" now sits in the Physics tab (dev.10 put it in Views by mistake), rewritten with re-measured numbers: Mask vs analytical, fraction 0.138 vs 0.139, L1 8%; reflecting wall 78/20; 1-particle and detector results; cost.
- Quiz: Q1, Q5, Q7, Q10, Q11 corrected to these numbers; Q10 explanation with references. Quiz presets no longer overwrite saved numerical options, and leaving the quiz restores the engine.
- Engine intro rewritten (same slits, two models, cost, use Mask to compare). Analytical note: "closed-form wave (fast)".
- Stats: "reflected or lost at the edges" in the numerical engine; spacing written λ(D−L)/d; caption says "hits" for Orthodox/Many Worlds analytical.
- Grid-too-big message also suggests a longer wavelength.
Interface
- Zoom bar moved to the left middle (it covered the palette slider); 44 px buttons on touch screens.
- Pilot-Wave-only options (Guiding law, Trails, half-life, size, One particle) grouped under "Pilot Wave view", hidden in other views. Absorber W/E shown only for the absorbing blade, step 0.1. Look renamed Colours (Classic / App colours). Show row hidden in classic colours. Many-Worlds branch buttons hidden in the numerical engine.
- Grey "not through a slit yet" particles darker (#8b939c) and in the legend; particle cores tinted instead of white.
- Accessibility: labelled button groups, labels for checkboxes, names for number inputs.
- Phone: short Show-change line; phase key kept at a readable size or hidden.

## 1.0-dev.10 — 2026-11-20
Pablo: the engine choice should not be the first thing a student meets; suggest a solution. Agreed: an Engine tab between Core and Advanced.
- **Engine tab** (shared controls: optional `extra-tabs` attribute, here `engine:Engine`; other apps unchanged). It holds a two-sentence introduction, the Analytical/Numerical switch with its note, and, with the numerical engine, all its options (Wall, Look, Guiding law, Blade, Closing time, Blade W/E, Replay clicks, Show change, Trails, half-life, particle size, One-particle preset). Core no longer shows the engine row; Advanced holds the model parameters only. The app opens with the analytical engine.
- After the first complete analytical packet the caption adds "Same experiment with the full Schrödinger equation: Engine tab", until the Engine tab has been opened once.
- Physics: "Two engines: analytical and numerical" moved to the end, after the analytical model; "In short" says so. References to Advanced for numerical options now say Engine tab.

## 1.0-dev.9 — 2026-11-20
Pablo: too much text in the panel after Nice fringes.
- The Core panel shows one line ("7 bumps, spacing 235 nm (details below the picture)"); the full explanation (parameters, near/far field, the numerical engine's ± 2.5 σ openings) is a "Nice fringes:" line in the caption below the picture, kept while that geometry is unchanged and removed with the panel line when it changes. A failure shows one line, with the reason on hover.

## 1.0-dev.8 — 2026-11-20
Pablo: port all the features of the numerical N-slit app that this app lacked.
- **Blade shutter** (numerical engine; Advanced → Blade, Closing time, Blade W/E): a slit closed during a run is covered by a blade coming down from its upper edge over τ (units of σₓ/v; 0 = instant), reflecting (V₀) or absorbing (−iW); opening retracts it. The potential now carries all slits with per-slit blade fills. Mask wall: changes stay instant.
- **Show change** (Advanced): at the first slit change of a packet a reference run (old slits) starts from a copy of the wave; the picture shows ψ − ψ_ref × gain, a dashed line marks the cut, and the canvas gives |δψ|/|ψ_ref| behind the wall ahead of and behind it (per-column GPU sums, read asynchronously). Default geometry, slit 2 closed as the packet centre reaches the wall, cut at the screen: instant reflecting blade 31% ahead / 59% behind; instant absorbing 29% / 58%; τ = 6 σₓ/v 1.1% / 16%.
- **Pauli guidance** (Advanced → Guiding law: Schrödinger / Pauli ↑ / Pauli ↓): adds (ħ/2m) ∇×(ρ ẑ)/ρ (fourth-order ∇ρ, interpolated); sign as in the numerical N-slit app (its y axis points up).
- **Particle colours by starting position** (both engines): Start up/down, ahead/behind, quadrant, radial (equal-number quartiles), the numerical app's colours. Kept through the analytical PW rebuild on a view switch.
- **Replay clicks** (Advanced, on by default): each new packet starts from the slits as they were and replays the slit and detector changes at the same packet times with the same blade settings.
- **Quiz:** five numerical questions (closing a slit at the wall, particle heading for the reflecting wall, instant vs slow blade, Pauli vs Schrödinger, how much the reflecting wall sends back), with this app's numbers; Watch sets the engine, wall, blade and Show change.
- **Display:** glowing particle dots and fading glow trails (half-life) in the classic look; trails Glow/Lines; particle size; zoom 1×/2×/4× with drag to pan (both engines); One-particle preset (also `?preset=one`).

## 1.0-dev.7 — 2026-11-20
Pablo: the numerical run sometimes slows down and then speeds up; are there other features of the numerical app missing here?
- **Steady step budget.** The dev.5 governor cut the steps per frame by 25% on every frame the GPU was behind and grew them by 2 per frame; a backlog of a few frames cut it several times, and the climb back took a second or more: slow-down / speed-up cycles. Now the GPU time per step is measured with the WebGL2 GPU timer (EXT_disjoint_timer_query_webgl2) and the budget is set to about 70% of a frame of GPU time (30 fps allowed when a step is very slow), smoothed. Without the timer: cut 15% after two late frames, then 20 frames' pause; grow 5% after 30 on-time frames, only while the budget limits.
- **GPU-limited note:** the engine note says when the GPU cannot keep up: share of the requested speed, steps per frame, time per step.
- **Phase key** of the classic look (the numerical N-slit app's phase wheel), bottom right of the field.

## 1.0-dev.6 — 2026-11-20
Pablo: with 5 slits, separation 560 nm, screen 3000 nm away and 2570 nm long (grid 1532 × 903), the numerical engine is very slow.
- **Fourth-order scheme at λ/8.** The cost goes as (points per wavelength)⁴ (cells and time steps per unit time each as PPW²). The fourth-order Laplacian (nine-point cross) has phase error (kh)⁴/90 = 0.4% per wavelength at 8 points, about the same as the second-order Laplacian at 16 (0.5%). Time step 0.9/(16/3 + V0). Initial previous level uses the scheme's own energy for k. Screen flux and Pilot-Wave guidance use fourth-order differences; the velocity is j/ρ with the current and density interpolated between nodes (no carrier ripple, unlike ψ). The picture interpolates |ψ|² the same way. Pablo's case: 766 × 452 grid instead of 1532 × 903; expected about 5× faster (headless: one default packet 30 s instead of ~5 min, a Nice-fringes packet 96 s instead of ~13 min).
- Re-validated at λ/8 (λ/16 values in brackets): reflected / past the wall — reflecting 76% / 19.4% (77 / 20), absorbing 0.06% / 17.6% (0.05 / 17), mask 0.26% / 15.1% (0.3 / 15). Mask, default: fraction 0.134 (0.133), L1 vs analytical 0.079 (0.09). Detectors on both slits: fraction 0.128 (0.130), L1 vs analytical which-path 0.052 (0.057). Nice fringes: fraction 0.18 (0.18), L1 0.118 (0.135), the same 7 main fringes (the counter also finds two faint outer side lobes of the hard-edged slits). Records add to the total to 1.4 × 10⁻⁷.

## 1.0-dev.5 — 2026-11-20
Pablo: the numerical engine is still bumpy on his computer; placing or opening a detector should not restart the wave and particles but carry on with the new conditions.
- **Smoother numerical engine.** The wave picture was copied from the engine's WebGL canvas into the 2D wave canvas every frame (drawImage). That copy makes the browser wait until the GPU has finished all the time steps queued in the frame, so CPU and GPU took turns instead of overlapping (headless: 1.4 s per frame in the copy; now 5 ms). The WebGL canvas is now a layer of its own in the canvas stack (screenshots and recordings include it). A load governor lowers the steps per frame when the GPU has not finished the previous frame, so work never queues up; the clock follows the steps done. The potential uniforms are set only when the geometry changes (were ~60 GL calls per time step).
- **Which-slit detectors in the numerical engine**, ported from the numerical N-slit app's record (branch) fields: each record is a field behind the wall's exit face, driven there by the total wave times a smooth partition weight, evolving freely behind; picture and screen prediction use Σ|ψ_b|²; PW particles follow their slit's record after the exit face. Records add up to the total wave to 8×10⁻⁷. Detectors on both slits from the start (mask wall): screen profile vs analytical which-path L1 0.057, fraction at the screen 0.130 (0.133 without detectors).
- **Detector changes are live in the numerical engine**: kept records keep their fields, ended records evolve undriven, new records start at the exit face; the first detector turns the wave already behind the wall into a record of its own. Opening a closed slit (which adds a detector) and the Detectors button no longer restart the run. Limit 12 record fields, then the packet restarts. The analytical engine still restarts on a detector change.

## 1.0-dev.4 — 2026-11-20
Pablo: switching from Orthodox to Pilot Wave in the numerical engine breaks the app; the numerical engine should use the colours and display of the old numerical app.
- **Fix:** a change of view rebuilt the in-flight particles with the analytical sampler, which in numerical mode replaced the engine's own GPU-tracked particles. In the numerical engine the particles are tracked in every view, so nothing is rebuilt; clocks, record and particles carry through Orthodox ↔ Pilot Wave ↔ Many Worlds.
- **Classic numerical look** (default; Advanced → Numerical look: Classic / Analytical): the wave shader of the numerical N-slit app (black field, phase blue/red with magenta seams over a purple density, I = (1 − e^(−20ρ))^0.5 with ρ relative to the starting peak), metal wall, particles By slit (slit 1 orange, slit 2 blue, then the eight-colour order; grey until they cross the wall). The Show menu and palette scale do not apply in the classic look. Each engine remembers its own particle colour (numerical default By slit, analytical default Uniform).
- Pilot-Wave caption in the numerical engine says what the wall does to particles (reflected wave carries some back; absorbing wall removes them with the local absorption probability).

## 1.0-dev.3 — 2026-11-20
Pablo: the numerical animation is bumpy; mask and absorbing look the same and the absorbing wall looks thin.
- Numerical engine runs more evenly: the fractional number of time steps is carried from frame to frame instead of rounded, and particle positions and screen flux are read back from the GPU asynchronously (copy + fence), so the page never waits for the GPU. Particles lag the wave by one frame.
- Numerical mode draws the wall the engine uses, at true thickness: reflecting (12.5 nm, metal), absorbing (60 nm: absorbing front 90%, reflecting back), mask (100 nm band shaded by 1 − T(y)).

## 1.0-dev.2 — 2026-11-20
Pablo: numerical engine slow with many slits (8 are enough); Nice fringes must work in the numerical engine, and a run broke (the wave did not reach the screen); the numerical engine reflected almost nothing, unlike the earlier numerical app.
- **At most 8 slits.**
- **Run cut off:** the numerical engine started the next packet as soon as all particles were finished. With narrow slits almost all are absorbed at the wall early, so the wave was cut off before it reached the screen (seen with Nice fringes). Now the next packet starts once this one has passed the screen (1.6 × transit time, or 1.15 × if all particles are finished).
- **Numerical wall** (Advanced): Reflecting (default; 12.5 nm wall, V₀, sharp-edged openings ± extent σ), Absorbing (60 nm wall, absorbing ramp over the front 90% to W = 2.67 E, V₀ behind: the 30-step absorbing wall of the numerical N-slit app, 1.2 λ thick), Mask (the analytical Gaussian aperture, for comparing the engines). Default geometry: reflected / past the wall = 77% / 20% (reflecting), 0.05% / 17% (absorbing), 0.3% / 15% (mask). Thicknesses live in the geometry object (absorbingWallThickness added).
- **Nice fringes in the numerical engine:** with a reflecting or absorbing wall it also sets the slit extent to ± 2.5 σ, so the hard-edged openings spread the wave like the Gaussian slits (equal half widths of the diffraction envelopes need ± 2.36 σ). Check (2 slits, λ 50, d 630, D 3000, screen 1750, reflecting wall, one full packet): with ± 1.5 σ openings the numerical screen showed 9 bumps (analytical 7), profile L1 0.235; with ± 2.5 σ, 7 bumps, central tallest, L1 0.135; 18% of the packet reached the screen.
- In the numerical engine the Advanced count reads "Part./packet" in every view (the hits come from the particles).

## 1.0-dev.1 — 2026-11-20
- **Two engines, one at a time** (Engine row at the top of Core): the analytical paraxial model (default) and a numerical engine, js/numerical-engine.js, which solves the 2D time-dependent Schrödinger equation on a WebGL2 grid (step λ/16, leapfrog, constant time step within the stability limit, Robert–Asselin filter ν = 0.01, absorbing edges) for the same geometry and initial packet. Its pilot-wave particles are moved on the GPU and handed to the app as ordinary particle objects, so trajectories, colours, hits, the histogram and the sensor strip are the app's own code. Detections in all views are the particles that reach the screen. The solid green curve is the time-integrated flux through the screen; the analytical prediction is drawn dashed. Each engine keeps its own hits. Live slit changes act on the potential at once in the numerical engine.
- **One geometry object** (Pablo): js/slit-geometry.js builds a frozen plain object (source, wall, screen, screen half-height, separation, slit σ, opening half-width, wall thickness, aperture-layer thickness, slits with states and weights, open slits, detectors, mask normalisation). The analytical config takes its slit fields from it; the analytical mask reads its bound and weights from it; the numerical engine reads only it (no slit or wall constants of its own; points per wavelength, edge absorbers and the time step are numerical-method choices). tests/slit-geometry.mjs: centres as before (bit for bit), mask identical through the object, frozen, and a static check that the numerical engine reads no slit geometry from elsewhere.
- **Numerical slits** (Advanced): Gaussian (the analytical mask carried by a 100 nm absorbing layer, W = −ln T(y)·v/half-layer · cos², capped at T = 1e-4) or hard edges (12.5 nm wall, openings ± extent σ).
- **Checks:** default geometry, Gaussian slits: transmitted fraction 0.133 numerical vs 0.139 analytical; normalised screen profiles L1 0.09 (part still arriving); hard edges L1 0.28, fraction 0.158. Largest Nice-fringes geometry: 1532 × 640 grid (limit 2.2 million cells). Analytical regression (detectors, live switching, Nice fringes, quiz) unchanged; analytical node tests pass (source-packet.mjs fails at line 108 as in the published app).
- **Not yet in the numerical engine:** which-slit detectors (the analytical engine is shown, with a note), several packets in flight (one packet at a time), Direct PW (disabled), Many-Worlds branch sampling (disabled), 3D view (off).

- Published as a separate app, N-Slits (Pablo). Same content as 3.0-dev.28.

## 3.0-dev.28 — 2026-11-19
Second panel round (Raj, Tomás, Hannah) on dev.27. Tomás and Hannah: ready after small fixes; Raj: one wrong number.
- **Correction (Raj):** at the closing moment about a tenth of the packet is past the wall, not 1% (the 1% was the weight of the smoothly split part, not the probability beyond the wall exit). "Most of the wave ahead of the cut came from the later part" softened to "a large part": the 83% depends on the smooth split (about 65% counting only wave behind the wall exit).
- Q5 caption "The packet centre is reaching the wall"; short answer: the wave guiding them changes by tens of per cent of its amplitude in the numerical preview (not "guidance"; Tomás, Raj).
- Cut defined as the slice crossing the wall at the click, moving on at v (Hannah, Raj); limit: small angles (little wave lingers behind the cut) and a closure gentle enough to scatter little (Tomás); Orthodox: nothing settled before detection, Many Worlds: every outcome in some branch (Hannah); Orthodox "the wave gives probabilities only" (Tomás).

## 3.0-dev.27 — 2026-11-19
Fixes from a three-reviewer panel (Raj, Tomás, Hannah) on the closing-a-slit text.
- **Correction (Raj):** the reference packet σ is an amplitude width; as density widths (this app's convention) the packets are 0.7λ and 1.7λ, not 1λ and 2.4λ. The app default (2λ) is slightly longer than the 33% case, not shorter. Blade closes while the packet moves 3.6λ (not 3.6σ).
- **Correction (Raj):** mechanism. The change ahead of the cut comes from the faster components of the speed spread and the fast waves scattered by a sudden closure (90% of it in components faster than the central speed in his check). Wide-angle diffraction slows the forward motion and leaves wave behind the cut; it was wrongly listed as a cause.
- Physics paragraph split into "what the app does" and "what the full Schrödinger equation does"; the cut defined; the part already past "changes very little" (not "is not changed"; Tomás); the 50% is a relative amplitude change with ~1% of the packet past the wall; most of the wave ahead of the cut comes from the later part even with no closing; the limit includes a slow closure; a slit click resets with detectors or MW branching (Raj); "redrawn" outcomes described as the app's display pre-draw (Tomás); Direct PW sentence in plain words (Hannah).
- Views: opening sentence no longer gives particles paths in all views; Orthodox detections distributed as |ψ|², no wave guides anything; "statistics of what is recorded" (Tomás, Hannah).
- Quiz Q5: stem and caption say the packet centre is reaching the wall (matches Watch it); short answer says the guidance changes substantially; explanation shortened, warns that the default settings are outside the model's range (Hannah).
- Stats row Fringes shows "(front: earlier)" while the part past the wall still has the earlier pattern (Hannah).

## 3.0-dev.26 — 2026-11-19
- Text checked against the code. Fixed: the closing-a-slit Views section now says the old pattern ahead of the cut holds in this model (the full equation changes that wave, in all three views alike); Physics says the earlier prediction stays dashed and describes the "Apply at the wall" option; the reference numbers state the packet and slit size, and the default packet (σₓ = 2λ) is said to be outside the long-packet limit; normalization C and the slit-limit sentences cover N slits (two-slit wording removed).
- Catalog: to be published as a separate app (Pablo), not as a replacement for Double Slit 2.128. id n-slits-analytical, title N-Slits, description updated (it still said 1–8 slits). Still draft.

## 3.0-dev.25 — 2026-11-19
- Renamed to "N-Slits" (Pablo): page title, header, breadcrumb, catalog title. No change to the simulation.

## 3.0-dev.24 — 2026-11-19
- **Correction of dev.23:** dev.23 said that in the full Schrödinger equation closing a slit perturbs the part of the wave already past the wall. A 2D split-operator calculation (geometry of the numerical app; script in apps/pilot-wave/n-slit-numerical/tools/) splitting ψ(t_c) smoothly into the part already past and the rest shows the part already past changes by < 1%; the change of the wave ahead of the cut (52% sudden reflecting blade, 24% blade over τ = 60, 33% for a 2.4 λ packet) comes entirely from the later part, which the spread of forward speeds, wide-angle diffraction and scattering carry into that region (with a 1 λ packet it makes up 83% of the amplitude ahead of the cut even with the slit open). Q5, Physics and Views reworded; they point to the numerical N-slit preview.

## 3.0-dev.23 — 2026-11-19
- **Correction (Pablo):** quiz Q5 and the Physics and Views text said that closing a slit cannot change the part of the packet already past the wall. That is a property of the reduced paraxial equation (each slice carried at v, no longitudinal dispersion), not of the Schrödinger equation. A 1D Crank–Nicolson test (λ = 50 nm, σx = 100 nm, 20 nm barrier at 5E switched on at the packet centre) changed the amplitude ahead of the cut by |δψ|/|ψ| ≈ 0.3–0.5. Q5 now asks for the model's prediction and explains the limitation; Physics ("Opening or closing a slit during a run") and Views ("Closing a slit after the particle has passed") say the same and keep the empty-wave picture as the model's idealisation. No change to the simulation.

## 3.0-dev.22 — 2026-11-19
Fixes from the five-student follow-up on dev.21 (Emma, Leila, Jun, Raj, Tomás).
- **Correction (Raj):** dev.17 called 3–8-slit Nice-fringes results far-field when their spacing was near λD/d, and its changelog said "2–8 slits within 8% of λD/d". Both were wrong: where the slit beams overlap, the near-field pattern repeats every λD/d anyway, and 7 and 9 slits give slit images (269 vs 536, 199 vs 381 nm). All Nice-fringes picks for three or more slits sit near a quarter, a half or a whole number of Talbot lengths (3–5 slits ≈ 0.25, 6 and 8 ≈ 0.5, 7 and 9 ≈ 1, 10 and 11 ≈ 2; checked). The status line now gives the spacing, λD/d and the screen distance in Talbot lengths, and says "double-slit fringes" (two slits) or "near field … image of the slits, not the textbook N-slit pattern". Physics text corrected to match.
- **Correction (Tomás):** Views and quiz Q1 said the band edges depend on the |ψ|² starting distribution. They follow from the guidance flow alone (each trajectory keeps the fraction of |ψ|² on its side); the |ψ|² hypothesis fixes the fraction of particles per band and the hit distribution.
- Normalization numbers corrected: with two slits open the peak of T is 0.73 at d = 3σₐ, 0.94 at about 7σₐ, 0.998 at the default 10σₐ (checked with aperture()); the text said 0.73–0.9.
- Stats row "Fringes" counts only slits without a detector ("none (detectors)" when fewer than two remain).
- Wide slits: the slit width maximum shrinks when the openings could not fit side by side on a 5000 nm wall (16 slits: 100 nm), so openings never overlap (Raj: 16 slits at 200 nm still overlapped).
- Links: view=orthodox / pilotwave / pw / mw accepted; unknown names ignored (view=orthodox lost the caption sentence).
- Caption: hit swatch matches the drawing (coloured by slit or by wall position in Pilot Wave); particle colours shown alongside detector-record colours; closed slits with hits still on screen stay in the legend; band-line sentence only without detectors; "black strip with green bars"; one packet = N particles.
- "Apply at the wall" checkbox is unticked at every quiz question; the closed-slit tooltip says it reopens without a detector while ticked.
- Detector button for two slits: "Detector @ 2 (lower)", matching the numbered slit buttons.
- Contrast: removed the leftover opacity 0.7 on the view label and shortcut hint (light theme was 3.5:1); closed slit buttons full opacity with a dashed border; dark edges on light swatches, slit-coloured hit markers and band numbers.
- Accessibility: the image role moved from the canvas container (which holds the range sliders) to the main canvas; Hits tooltip explains packets.
- Quiz: each question opens its explanation with one plain sentence; no kets (Q6 in words); Q4 "In the orthodox view, quantum mechanics…"; Q3 qualifies decoherence (erasable ideal records); Q6 stem says macroscopic detector; captions say "the dot".
- Wording: "In short" no longer uses path language; Many-Worlds sentence in "Closing a slit…" made specific; 3D paragraph no longer says "the two" components.
- Not changed: colour mode chosen by the quiz is still remembered in the browser (Emma); Views still lacks a plain opening paragraph.

## 3.0-dev.21 — 2026-11-19
Accessibility and 16-slit geometry (Jun, Priya, Sofia).
- Slit colours for three or more slits replaced: worst pair over all eight is ΔE 8.1 under normal, deutan and protan vision (was 1.4; checked with the dataviz palette validator and a Machado-matrix search over Okabe–Ito/Tol colours); neighbouring slits ≥ 15.7. Slits 9–16 repeat the eight; band numbers and the caption legend give the slit number too. Two slits keep cyan/orange.
- Default hit colour blue (#2f6fd6) instead of red on the green curve; the old red default in saved settings is migrated.
- Spectrum colouring uses viridis (0.2–1) instead of an HSL rainbow; tooltip says blue (top) to yellow (bottom).
- Accessible names for the λ, separation, distance and screen-length number boxes; the canvas stack is one image with a description (canvases aria-hidden); keyboard focus stays on a slit button after it is pressed.
- Contrast: view label and shortcut hint #b9c8d4 (dark) / #3f5868 (light), footer link and caption darker in the light theme, closed slit buttons less dimmed (strike-through kept).
- Slit openings never overlap: the separation has a minimum of one core width plus 10 nm (2·extent·σ + 10), and the minimum screen length rises with the number of open slits when needed (16 slits at default width: 1600 nm), with a status message. Previously 16 slits were clamped to 74 nm with 90 nm cores and the wall vanished.
- Expanded view on a portrait phone: the canvas was placed in the 36 px toolbar row (a more specific rule overrode the phone layout); now it fills the rest of the screen (390 × 844: 374 × 740 px). The caption is hidden in expanded view.

## 3.0-dev.20 — 2026-11-19
Classroom aids from the review (Emma, Leila, Sofia, Jun).
- Caption under the canvas: one plain sentence for the current view; a screen legend (curve = predicted distribution, dots = hits ± √n, black strip = detector pixels); and a colour legend, with swatch plus text, for detector records ("slits 1, 3, 4 (no detector fired) · slit 2 (its detector fired)") or, in Pilot Wave By slit, for the slits. Many Worlds says what "Branch records" counts.
- After a live slit change the previous prediction stays on the screen as a dashed curve until the slices that crossed the wall before the click have reached the screen ((screen − wall)/v); the legend says what the dashed curve is.
- "Apply slit changes when the packet reaches the wall" (checkbox under the slit buttons): during a run, an open/close waits until the newest packet's centre crosses the wall (the button blinks while waiting). While ticked, a closed slit reopens without a detector.
- Quiz Q5 "Watch it" ticks that box and closes slit 2 automatically at the wall, so the demonstration no longer depends on timing a click.
- Physics opens with an "In short" paragraph in plain words.

## 3.0-dev.19 — 2026-11-19
Review follow-ups: near/far field, quiz, interpretive wording.
- Stats panel row "Fringes": λD/d for two slits; for three or more, "near field (far field ≫ W²/λ)" with W the width of the open slit array (e.g. 4 slits at 300 nm: ≫ 16 µm). Tooltip explains; the Near and far field paragraph was added in dev.17.
- Quiz rebalanced: the correct answer is no longer the longest option (lengths now within a few characters, Q1 correct answer the shortest); new distractors (Q1 "Any of them: the waves overlap there", Q2 "Slit 2 is blocked", Q3 "Weaker fringes from neighbouring pairs" / "detectors absorb the particles", Q6 "One branch until the particle hits the screen" / "Two branches that still interfere later", replacing "collapses", which is not a Many-Worlds answer). Explanations: Q1 states the |ψ|² starting-position assumption and points to Q4; Q3 says the single-slit bumps can be separate humps for wider spacing; Q5 no longer calls the guiding part an empty wave downstream and says all three views predict the same record; Q6 flags the Born-rule assumption in Many Worlds.
- Wording (Hannah, Tomás): detector records stated for the part of the wave through each slit (no path language in the neutral section); decoherence paragraph says a single ideal record could be erased, a macroscopic one effectively not, and that decoherence does not select an outcome; empty-wave paragraph rewritten (empty at the slits, guiding behind the wall); Views: band positions use the |ψ|² (equivariance) assumption and bands are unobservable; Many-Worlds weights as probabilities is assumed and debated (Views and slow-motion text); y points down; N_hits distinguished from the number of slits.

## 3.0-dev.18 — 2026-11-19
- **Fix:** 3.0-dev.17 had a JavaScript syntax error (an apostrophe inside a quoted string in the slit-balance text, packet-engine.js), so the page loaded without the Q-Ontic template. Added a syntax check of every file to the pre-push routine, run after the last edit.
- Shared shortcuts (shared/qontic-shortcuts.js, all apps): Space on a control reached by keyboard (Tab/arrows) now presses that control instead of toggling play/pause. After a mouse click or tap, Space still toggles play/pause, and the button is no longer pressed as well on key-up. (:focus-visible could not be used: any key press makes focus visible.)
- Shared quiz (shared/qontic-quiz.js/.css, also Hydrogen): after an answer the correct one is marked (✓ and a green outline, not colour alone); "Start again" after the last question resets the score. Wrapping on phones and focus handling were already in the shared module (Hydrogen 1.2.13–1.2.17); the N-slit app now loads that version (?v=9). Checked: at 360 px all six questions stay 360 px wide.

## 3.0-dev.17 — 2026-11-19
Fixes from the ten-student review (context/2026-11-19-n-slit-ten-student-review.md), text and N-slit logic.
- Old two-slit detector sections in Physics and Views replaced by general ones: equations for detectors on any set D of slits (records |d_k⟩ and "none fired" |d₀⟩); Pilot Wave guided by its detected slit's wave, or by the coherent wave of all undetected slits (the old text said "one effective single-slit packet", wrong for N > 2); Many Worlds counter counts screen records only. Colours: each record in the colour of its first slit.
- Views: trajectory integration is adaptive Dormand–Prince 5(4) (since dev.13), not fourth-order Runge–Kutta.
- New Physics paragraph "Near and far field": the textbook N-slit pattern needs D ≫ W²/λ (≈ 80 µm for 8 slits 290 nm apart); two slits are special; with more slits the screen here is in the Fresnel field, with Talbot images of the slits near multiples of 2d²/λ. Paraxial vs exact Helmholtz propagation: up to 4–10% of peak density at default and Nice-fringes settings (checked: 3.6–9.5%).
- Nice fringes: a pattern whose centre is not clearly tallest is rejected (10 and 12 slits had two equal central peaks reported as "central tallest"); the search prefers spacing near λD/d; the status reports the measured spacing and, when it is far from λD/d, says the bumps are a near-field image of the slits. Results: 2–8 slits within 8% of λD/d; 10 slits near-field image (stated); 12 and 16 none (explained).
- Normalization text: C is the closed-form bound for exactly two open slits and the numerical maximum for three or more; the peak of T (0.73–0.9 vs 1) changes the absorbed fraction, not the pattern.
- Slit balance: text and tooltip say it works only with exactly two open slits.
- ?quiz=1: Q1 now sets Color: By slit (the selector is attached after the quiz prepares Q1; the quiz now waits for it).
- Detector button: stale native title removed (two contradictory tooltips).
- Q5 explanation no longer says "press Start" after Watch has started the run.
- Many Worlds caption: "the hit markers on the histogram are the record of one sampled branch" (there are no dots on the canvas).

## 3.0-dev.16 — 2026-11-19
- Quiz tab (between Simulation and Physics), with the shared quiz module used by the Hydrogen app. Six questions, each with a still schematic of the apparatus drawn by the app so the simulation does not give the answer away: (1) Pilot Wave, three slits, which slit for a hit near the top; (2) detector on one of four slits; (3) detectors on all four; (4) Orthodox, which slit for a hit in the central fringe (no slit assigned without a measurement at the slits); (5) Pilot Wave, closing a slit after the packet has passed (empty wave); (6) Many Worlds, what a detector at one slit does. Each question sets the app (paused); "Watch it in the simulation" starts it. ?quiz=1 opens on the Quiz tab with the Simulation tab locked until the first answer.
- Facts behind the questions checked against the model: slit bands in order from the top (slitBands); densities with detectors (n-slit tests). A question on 2 → 8 slits was dropped: within the 3000 nm screen-distance limit the 8-slit pattern is near-field, not the textbook narrowing.
- Shared module (shared/qontic-quiz.js): two opt-in options, shuffle (random answer order) and score (running score after each first answer). Both default off; the Hydrogen quiz is unchanged (checked).
- The legacy global rule canvas{position:absolute} is overridden inside the quiz panel.

## 3.0-dev.15 — 2026-11-19
Pablo's requests of 2026-11-19.
- Which-slit detectors at any set of slits. Each slit button cycles open → closed → open with a detector (D). Closing stays one click, so a slit can still be closed mid-packet without resetting the run; adding or removing a detector starts a new run, as before.
  - Physics: one branch per detected slit (record "this slit") and one branch for no detector firing, in which the undetected open slits stay coherent. Screen density Σ_{k∈D}|ψ_k|² + |Σ_{j∉D}ψ_j|². Detectors on every open slit: Σ_k|ψ_k|², no interference. For two slits identical to the single-detector model (branch i = aperture i). The model layer (sourceBranches, transmittedMixture, stepSource) was already general; the engine now builds the branches with detectorBranches().
  - Wave picture: any number of branches, each in the colour of its first slit (cyan/orange for two slits, as before). The density-weighted colour and phase are computed when a column is filled, not per frame: 16 slits with 8 detectors, frames 50 → 26 ms (headless).
  - D markers on every detected slit, in 2D and 3D.
  - Detector button: "No Detectors" puts a detector on every open slit; otherwise it removes them all. Label lists the detected slits.
  - Links: slits=1d0… (d = open with a detector); old links with wp=slitK still work.
  - Physics text: N-slit detector formula, and a paragraph on detectors as decoherence (Zurek, Rev. Mod. Phys. 75, 715 (2003)); ideal detectors only, partial which-path information not modelled (Englert, Phys. Rev. Lett. 77, 2154 (1996), for two paths). Views text: what each view says with several detectors. Both references checked.
- "Both Slits" cycle button removed (the slit buttons do the same and more). Nice fringes moved to the row with the Detector button.
- Up to 16 slits; eight more slit colours (lighter tints of the first eight). With more than 12 slits Nice fringes finds no clean pattern within the 3000 nm screen-distance limit (near field of the grating) and now says so.
- Electron/Neutron selector moved to Advanced (top row, "Particle").
- Tests: n-slit.mjs +6 checks (branch assignment; density with detectors at slits 2 and 4 equals |ψ1+ψ3|² + |ψ2|² + |ψ4|² to rounding; all detectors = Σ|ψk|²; PW hits with two detectors follow the prediction, KS 0.021; 16-slit mask). model-checks and resize-state updated for the detector set.

## 3.0-dev.14 — 2026-11-18
- Defaults doubled at Pablo's request: source width σ 200 → 400 nm (slider maximum 400 → 800 nm), packet length σ 50 → 100 nm.
- Packet-length cap relaxed from a quarter to half of the shorter of source–wall and wall–screen distances (still ≤ 200 nm), so 100 nm is allowed with the default 225 nm source distance (cap now 112 nm). The cap is a display choice: the packet starts off canvas and the transverse pattern does not depend on σx.
- Cost: the longer packet covers more of the picture; headless, Pilot Wave with 2 slits, frames ~18 → ~22 ms. Physics unchanged.

## 3.0-dev.13 — 2026-11-18
- Still slow after the slits in Pablo's case: 4 slits, Pilot Wave, Phase & |Ψ|, 823 particles per packet, packet interval 120 ps (two packets in flight, ~1660 particles), speed 2.2×, source width 400 nm, packet length 85 nm. In headless Chrome the physics was 3 ms per frame and never truncated; the frame time went to drawing: the wave ~14 ms and the trajectories ~11 ms of a 37 ms frame (16.6 ms with both off). With a 120 ps interval the second packet leaves about when the first crosses the wall, which is why it slows there.
  - Trajectory tails: the running arc length of each tail is cached (only new segments measured); it was re-measured every frame (~200 000 segment lengths). Identical to the old trimTail to 2.5e-14.
  - Trajectory drawing: points closer than 1.5 px to the last drawn point are skipped (the newest point is always drawn).
  - Wave image: a fast pixel loop for the 2D view without the which-path detector; per-column quantities hoisted, no hypot. Pixel-identical to the general loop in all four Show modes (checked with getImageData).
  - Pilot-wave guidance behind the wall: each trajectory now has its own error-controlled step (Dormand–Prince 5(4), tolerance 1e-4 nm per step) instead of a fixed RK4 step of ~2 nm shared by all particles; positions between accepted points are drawn by cubic Hermite interpolation, and the screen is always an accepted point. Against a fine fixed-step reference: screen positions within 0.02 nm (2, 4, 8 slits; screens 1000–3000 nm). Against dev.12, over 300 full trajectories per case: screen positions within 0.05 nm, drawn positions in flight within 0.9 nm (sub-pixel); 5–8× less stepping time. Transport test unchanged (same hits, same CDF error).
  - Result in Pablo's case (headless): frame 37 → 28 ms; physics 3 → 1.5 ms.
- Not changed: high-quality image smoothing when the wave image is scaled to the canvas (medium would save ~3 ms per frame here, but changes the look slightly; cheap on a GPU).

## 3.0-dev.12 — 2026-11-18
- Faster drawing (Pablo: the simulation slows down, especially after the packet crosses the slits; 4 slits, Pilot Wave, Phase & |Ψ|, ~500 particles). Profiling showed the physics took 1–2 ms per frame; drawing took ~48 ms per frame in headless Chrome. A slow frame also lets more simulated time pass, so the next frame has more physics steps, which made it worse behind the wall where each step sums over every aperture.
  - Wave image: columns where the packet envelope is too small for any pixel to reach visible opacity are skipped (the image is unchanged; the packet covers a fraction of the field). Not in the 3D view, which needs every height.
  - Phase & |Ψ|: colour index from cos θ directly instead of atan2 then cos; the legend wheel is drawn once per palette instead of on a new canvas every frame.
  - Particles: colour group computed once per particle per frame. The dots were drawn by scanning every particle for each of ~50 colour groups, reading a DOM control each time (~25 000 reads per frame).
  - Field grid: x-dependent factors computed once per column (sourceColumn), not once per cell.
  - Trajectories: allocation-free guidance velocity (sourceVelocity) with factors shared by the two RK4 midpoints; apertures whose Gaussian factor is below e^-40 of the largest are skipped. Over 300 full trajectories per case (2, 4, 8 slits), final positions agree with the previous integrator to 3e-16 (units of 100 nm).
  - Result, headless Chrome, 4 slits, 500 particles, Phase & |Ψ|: draw time 48 → 8–11 ms per frame; frame time 60 → ~20 ms. 8 slits with 1000 particles: physics 3–8 ms per frame behind the wall at ~30 ms frames.
- frameStats.drawMs added to the read-only test probe.

## 3.0-dev.11 — 2026-11-17
- Smoother motion (Pablo: the wave evolution looked bumpy under some conditions). The simulated time per frame followed each frame's real duration, so one slow frame made the packet jump. It now follows a smoothed frame time, held within ±20% of the running average; the clock catches up over the following frames. Headless Chrome: frames with a >1.5× jump in simulated advance went from up to 3 per 8 s run to 0. The physics loop was never truncated by its 12 ms budget in any tested condition (2 and 8 slits, Pilot Wave and Orthodox, with and without Nice fringes).
- Read-only probes for testing: qonticPacketEngine.simTime and .frameStats.

## 3.0-dev.10 — 2026-11-17
- Fixed faint streaks that ran past the packet along the dark fringes (all display modes). The opacity of each pixel was the stationary field's visibility times the square root of the packet envelope; the square root let the stationary pattern show well ahead of and behind the packet, cut by its nodal lines. The envelope now enters linearly: the packet core is unchanged, its edges fade sooner.
- Phase & |Ψ|: |Ψ| is shown as opacity over the background instead of darkening the colour, which drew a black rim around the packet. The legend wheel fades the same way.

## 3.0-dev.9 — 2026-11-17
- "Phase + amplitude" renamed "Phase & |Ψ|". The colour now comes from cos θ through the wave palette, as in "Phase (cos θ)", instead of θ itself: the palette ends no longer meet at θ = ±π, so there is no seam (Pablo's screenshot showed it with the Blue palette). Brightness is still |Ψ|. Legend wheel relabelled (cos θ; 0 and π at the sides).
- Removed the Cyclic palette added in 3.0-dev.8; with cos θ it is not needed.

## 3.0-dev.8 — 2026-11-17
- Phase + amplitude now takes its colours from the wave palette chosen in Display (Pablo's request): θ from −π to π runs across the palette, θ = 0 in the middle; brightness is |Ψ|. The phase wheel and the 3D legend follow the palette.
- New cyclic palette "Cyclic" in the Display list (same colour at both ends). The other palettes are not cyclic and show a seam where θ = ±π; palettes that start dark (Inferno, Red) also make phases near −π look dim.

## 3.0-dev.7 — 2026-11-17
- New wave display "Phase + amplitude" (Show menu, Core and Display): hue = phase θ of Ψ, brightness = |Ψ| (domain colouring). Colour from the wave palette chosen in Display (θ from −π to π across the palette; a non-cyclic palette shows a seam at θ = ±π); the phase includes the moving carrier, as in the "Phase (cos θ)" view. A phase wheel (dark centre = small |Ψ|) is drawn in the 2D view and in screenshots; the 3D legend shows the hue ring. The value-range control scales the brightness. With the which-slit detector the branch colouring (cyan/orange) is kept.

## 3.0-dev.6 — 2026-11-17
Nice fringes is fast (Pablo: it took forever).
- 90% of the search time was the mask normalization for N > 2, recomputed for every candidate geometry by scanning the slit array in steps of σ/40. Now a σ/4 scan plus golden-section refinement: same maximum (tests unchanged), ~50× cheaper. This also speeds up every reset with more than two slits.
- Smaller search grid (the widest source and narrowest slits were always chosen; the old full grid remains as fallback). The animation is paused during the search, since the result starts a new run anyway, and resumes afterwards; slices of 40 ms yielded through a MessageChannel instead of 8 ms setTimeout slices that competed with the animation.
- The wave picture of a new run is filled from the packet front onward instead of all at once, with the display normalization estimated on a coarse sub-grid.
- Fixed: with many slits the chosen separation was clamped by the slider's old maximum (e.g. 240 → 109 nm for 8 slits). The screen length and slit width are now applied and the limits recomputed before the separation is set.
- Node: 8 slits 820 → 84 ms; headless Chrome, click to applied: 2 slits 128 ms, 8 slits 301 ms (was 1.1–1.5 s). Same geometries and bump heights.

## 3.0-dev.5 — 2026-11-17
- **Nice fringes** button (Core): searches slit width, separation, screen distance, screen length and source width (λ = 50 nm) for a screen pattern with a clean series of bumps, the central one tallest and heights falling off on both sides, judged on the screen density computed with the app's model (js/nice-fringes.js). Runs in 8 ms slices so the animation does not freeze; applies the result, starts a new run and reports the choice. Results for all slits open: N = 2: d 640 nm, D 3000 nm, screen 1720 nm; N = 3: d 440, D 2200; N = 5: d 240, D 2200; N = 8: d 280, D 1800; seven bumps each. tests/nice-fringes.mjs.
- Slit switching: measured cost of a switch ~16 ms (plus ~9 ms for the bands just after and ~4 ms per frame of grid filling); simulated time keeps advancing through the click (headless check with 4× CPU throttling). Pages may serve the previous index.html for up to 10 minutes after a push.

## 3.0-dev.4 — 2026-11-17
No pause when a slit is opened or closed (Pablo: the whole wave stopped for a moment).
- The new field grid (640 × 480 points × N slits, ~175 ms with 8 slits) was built in one go at the click. It is now built column by column from the wall outward: the columns between the wall and the boundary of the new pattern are filled at once, the rest ~4 ms per frame. Columns before the wall are copied from the previous grid.
- The pilot-wave bands are computed just after the click instead of inside it; the click no longer rebuilds the Physics text or redraws twice.
- Headless Chrome, PW: click handler 150–260 ms → 4–10 ms; worst frame after the click 250–370 ms → 83–100 ms, the same as this browser's ordinary worst frame.

## 3.0-dev.3 — 2026-11-17
Opening or closing a slit no longer resets the run (Pablo's request).
- The mask is switched for the slices that cross the wall from that moment on. In the paraxial model each transverse slice moves at v and receives the mask when it crosses the wall, so the part of the packet already beyond the wall keeps the old field, and Pilot-Wave particles in it keep their old guidance (each particle keeps the mask epoch in force when it crossed). The wave image, the 3D surface and the flow arrows show, at each x, the mask in force when that slice crossed: t_w = t − (x − L)/v.
- Hits and the clock are kept; the prediction curve and the pilot-wave bands switch to the new mask. Orthodox/Many-Worlds outcomes of slices not yet at the wall are redrawn from the new screen law. Direct PW particles not yet at the wall lose their transmission conditioning and face the new mask by the ordinary rule.
- Still reset: number of slits, geometry, slit width, wavelength, detector, and Many-Worlds slow-motion branching (and any change made while the detector is on).
- Physics and Views: new paragraphs ("Opening or closing a slit during a run"; "Closing a slit after the particle has passed", empty waves, Hardy, Phys. Lett. A 167, 11 (1992)).
- Checked in headless Chrome: two slits, closing the lower slit while the packet crosses the wall; five slits, closing the middle one with flow arrows on; Orthodox keeps its record (400 → 800 hits); changing N still resets; no console errors. Node suites unchanged.

## 3.0-dev.2 — 2026-11-17
Speed with many slits (Pablo: with 8 slits in Pilot Wave the simulation slowed down when the packet went through the slits).
- The mask normalization for N > 2 (a grid search, ~0.1 ms) was recomputed for every particle crossing the wall; it is now computed once per configuration. aperture() with 8 slits: 93 µs → 0.9 µs per call.
- Guidance with many slits: factors shared by all apertures are computed once per position, the coherent sum no longer allocates one object per aperture, and apertures whose Gaussian factor underflows to exactly zero are skipped. Same results. Pilot-Wave step with 8 slits: 2.9 → 1.0 µs per particle (2 slits: 0.42 → 0.26 µs).
- The separation limit (an O(N²) binary search) was recomputed every frame; it is now cached until the geometry changes.
- Headless Chrome, Pilot Wave, 9 s from Start: 8 slits 21.6 fps vs 22.6 fps for 2 slits (before: 18.9 vs 23.6). Same tests pass.

## 3.0-dev.1 — 2026-11-17 (N-slit preview, draft)
Copy of the published analytical double slit (2.128) with the number of slits as a parameter. The published app is unchanged.
- Number of slits N = 1–8 and an open/closed button per slit (Core). Slit k is centred at (2k − 1 − N) d/2. The "Both Slits" button cycles all open → slit 1 only → … → all open; for N = 2 it behaves as before.
- Which-slit detector at any open slit. It records "this slit" or "another slit": two branches, {detector slit} and {other open slits}, with the other slits still coherent. For two slits this is the previous model exactly (test).
- Aperture-mask normalization for more than two slits: the exact maximum of the summed Gaussians on a fine grid (two slits keep the previous closed form).
- Separation limit scales with the outermost slit's offset so that all slit cores stay on the wall. Fixes a display bug (also in 2.128): when the separation was clamped, the number box kept the old value.
- Pilot Wave, Color: By slit: one colour per slit (cyan/orange kept for two slits), and the screen band reached by each slit's particles, from the quantile map, marked with dashed edges and slit numbers. Hits collected in other views take the colour of their band.
- Physics and Views: N-slit section (geometry, detector branches, which slit from the screen).
- Saved state uses its own storage key (nSlitState) so it never overwrites the published app's settings.
- Tests: tests/n-slit.mjs (26 checks: two-slit identity of the detector model, mask ≤ 1, flux, detector branch densities, PW Monte Carlo vs prediction with and without detector, every PW hit inside its slit band, band weights). Existing tests pass, except the single-hit histogram-scale assertion in source-packet.mjs, which also fails in the published 2.128.

## 2.128 — 2026-10-21

- Opens in Orthodox when no link or saved state chooses a view. Previously the checked Particles/Trajectories boxes made Pilot-Wave the default.
- Slit button reads Upper Slit Only / Lower Slit Only, matching the which-slit detector (Detector @ Upper / Lower) and the companion notebook.
- Many-Worlds readout renamed "Branch records"; its tooltip says N^m depends on the detector pixel size and is not a physical count of worlds.
- Phones (≤600 px): the distance-scale and color-range overlays are hidden so the source and wall stay visible; the greyed PW/O/MW header chip is hidden (≤560 px), since the view pill above Start names the view.
- Changes follow simulated student reviews of the double-slit notebook.
- Fixed: the wave palette swatch in the Display tab was blank on page load and appeared only after the palette was changed. It was drawn while its row was not yet attached to the page, so the lookup by id found nothing; the template now keeps a direct reference to the swatch. The default palette name is also recorded at start-up, so the swatch tooltip names it.
- Rollback: backup/double-slit-before-palette-swatch-2.127-20261021.

## 2.127 — 2026-10-20

- Restored the 3D graphics of 2.125: palette-colored surface, previous floor and background, standard particles and trails, 96×64 mesh. The Phase hue style of 2.126 is removed.
- Kept from 2.126: the Pilot-Wave 3D Wave-opacity slider (default back to 55%) and Particle-height slider, and the larger canvas.
- Kept the phase wheel: in 3D, when Show is set to Phase, a corner wheel gives the surface color for each phase angle θ using the current palette and display range (cos θ, so +θ and −θ share a color). Hidden for |Ψ|², log |Ψ|² and with the which-slit detector.
- Rollback: backup/double-slit-before-3d-restore-2.126-20261020.

## 2.126 — 2026-10-20

- 3D "Phase hue" color style (new default): the surface is colored by the complex phase θ (blue 0, violet +π/2, red ±π, magenta −π/2) with brightness set by the amplitude, on a dark floor; a phase-wheel legend appears in the corner. "2D palette" keeps the previous coloring. Selector in the 3D toolbar.
- 3D Pilot-Wave in Phase hue: glowing particles and thick trails; uniformly colored particles are shown in yellow.
- 3D toolbar sliders in Pilot-Wave: Wave (surface opacity, default 75%) and Particle height (height of the plane carrying particles and trails, 0–110% of the surface height; display only).
- Finer 3D mesh (240×160) so the phase bands are resolved.
- Larger canvas: the layout reserves 150 px instead of 270 px of the viewport height for page chrome, so the 4:3 canvas grows (e.g. 907×680 → 1067×800 on a 1500×950 window) and side margins shrink.
- Rollback: backup/double-slit-before-3d-style-2.125-20261020.

## 2.125 — 2026-10-20

- 3D: Pilot-Wave particles and trajectories always lie on the fixed apparatus plane (the physical x–y plane) instead of riding the graph of the wave.
- 3D in Pilot-Wave: the wave surface is semi-transparent (55%, times the Wave opacity slider) and drawn after the particles so they stay visible beneath it. Orthodox and Many-Worlds keep the nearly opaque surface.
- Views text updated.
- Rollback: backup/double-slit-before-3d-plane-2.124-20261020.

## 2.124 — 2026-10-20

- Removed the Front/back color mode added in 2.123 (reverted).
- 3D view now applies the Display-tab opacity sliders: wave, slit wall, detector, probability curve, screen hits and error bars, particles and trajectories. Previously only the on/off state reached 3D.
- In 3D, hiding the detector wall no longer hides the probability curve and hit histogram.
- The 3D slit wall uses the Slit wall color swatch.
- Rollback: backup/double-slit-before-3d-opacity-2.123-20261020.

## 2.122 — 2026-10-20

- Phone layout: smaller distance-scale and color-range overlays so the source and slits stay visible; Core option row wraps; compact PW/O/MW header badge; smaller Feedback button and room to scroll past it.
- 3D view hides the 2D color-range control, which does not affect the 3D surface.
- The Slit wall color swatch now sets the drawn wall color (default light gray-blue; the old unused blue default is migrated).
- Pilot-Wave readout "No hit: absorbed · missed" explains why the same per-packet setting gives fewer hits than Orthodox and Many-Worlds.
- Particle selector tooltip and Physics text: at fixed λ the mass changes only speed, energy and time scale.
- Separation and slit-width limits also respect the ±3σ Direct PW window (strictest of the displayed windows); Views text notes it.
- Cleanup: removed unreferenced packet-preview.js, spherical-worker.js, sampleFromCDF and lcg; one ?v= suffix for all local modules; README links and app.json description updated.
- Rollback: backup/double-slit-before-open-issues-2.121-20261020.

## 2.121 — 2026-10-19

- Saved settings restore values within each control's own range; a reload no longer widens λ to 500 nm or the source-position minimum to 0.
- Share links keep the which-slit detector and now also carry detector pixels, particle type, Direct PW, Pilot-Wave color mode, Show option, playback speed and flow settings.
- Many-Worlds branch counter shows N^m exactly (e.g. 16² = 256) instead of rounding to a power of ten.
- The app starts when browser storage is blocked (in-memory fallback); a corrupted saved state is ignored.
- Reset Defaults clears only this app's settings, not every app on the site.
- Readout renamed Packet Speed: it is the group velocity ħk/m (tooltip said phase velocity ω/k). Energy tooltip: central packet energy, not assigned to individual trajectories. Updated stale tooltips.
- 3D text and Height menu use θ for the phase (φ is the transverse field). Views text: the eye button hides the wave in 2D and 3D.
- Rollback: backup/double-slit-before-review-fixes-2.120-20261019.

## 2.120 — 2026-10-05

- Physics explains reduced-model probability current, streamline slope and physical arrow-shaft arc length.
- Views explains field markers across interpretations, density fades and capped display motion; distinguishes the overlay from particle histories and weak-measurement reconstruction.
- Corrected the histogram explanation to the shared expected-count scale introduced in 2.116. No physics or overlay behavior changed.
- Rollback: backup/before-flow-math-2.119-20261005.

## 2.119 — 2026-10-05

- Flow Length and Separation use physical nm units. Arrow shafts follow the flow curve for the selected arc length.
- Continuous transmitted marker paths through the slit plane; arrowheads anchor forward motion even when the field turns.
- Fixed opacity reference and boundary fade prevent earlier arrows brightening as the leading arrows leave the wall or screen.
- Rollback: backup/before-flow-boundaries-2.118-20261005.

## 2.118 — 2026-10-05

- Arrows checkbox, Length slider and value share one row; Streamlines and Separation share the next.
- Limit animated marker displacement per frame to prevent backward temporal aliasing at high speeds or after long frames. Physics timing and detector statistics are unchanged; tooltip explains the display limit.
- Rollback: backup/before-arrow-alias-fix-2.117-20261005.

## 2.117 — 2026-10-05

- Three flow-control rows: arrows; arrow length; streamlines and separation. Explanation moved to an information tooltip.
- Arrow markers advance continuously along analytical flow curves with smooth density fades. Streamline separation now controls curve spacing.

## 2.116 — 2026-10-05

- Flow toggles and arrow spacing share one compact row; yellow arrows and orange streamlines contrast with blue waves.
- Probability curves and hit histograms now share a count scale (N × bin width × normalized density), including 3D and branch previews.

## 2.115 — 2026-10-05

- Optional 2D current-velocity arrows and calculated streamlines in Display, shared by all interpretations; default off.
- Arrow density and length controls; fade weak-density regions. Suppressed in 3D and during which-slit detection.
- Pre-change rollback branch: backup/double-slit-before-flow-2.114-20261005 (commit 1a2ba0bc50a43fb7435b6cd43e936fd8b724ae7a). Restore only this app directory from that branch to retain unrelated later changes.
- This release visualizes analytical flow; it does not simulate weak-measurement readings.

## Version 2.114 — 2026-09-29

- Replaced the individually wrapped phone toolbar buttons with one three-dot Simulation tools button and a labeled floating menu that is closed by default.
- Close the phone tool menu after an action, an outside press, or Escape, while preserving the full toolbar on larger screens and in expanded view.

## Version 2.113 — 2026-09-29

- Removed the larger-header mode and its button; the shared template now always uses the compact header.
- On phones, section tabs use short labels and the active interpretation becomes a compact O/PW/MW badge.

## Version 2.112 — 2026-09-29

- Added a remembered Hide Header control with a small restore button that remains available while the header is hidden.
- On tablet and phone widths, the simulation canvas now appears before the controls and statistics.

## Version 2.111 — 2026-09-29

- Kept the section tabs and interpretation label left-aligned while moving the Screenshot and other canvas actions to the right edge of the responsive header.

## Version 2.110 — 2026-09-29

- Left-aligned the section tabs, interpretation label, and header tool groups.
- Added responsive desktop, tablet, and phone layouts with wrapping header controls, stacked workspaces, compact branding, and touch-sized controls.

## Version 2.109 — 2026-09-29

- Moved the canvas utility controls into the application header beside Simulation, Physics, and Views.
- Added a remembered compact/comfortable header toggle with a smaller logo and title in compact mode.

## Version 2.108 — 2026-09-29

- Scale the observed histogram to its largest upper error-bar endpoint, n + √n, so every square-root error bar is fully visible while the prediction retains its independent probability-density scale.
- Apply the complete-error-bar scaling consistently in the 2D histogram, interactive 3D detector wall and Many-Worlds branch records.

## Version 2.107 — 2026-09-29

- Normalize the green analytical probability-density curve to fill the histogram panel independently of the number of recorded hits.
- Scale observed hit markers by their own maximum and keep their square-root error bars within the panel, preserving convergence of the two normalized shapes at high statistics.
- Apply the independent prediction and observation scales consistently in the 2D histogram, interactive 3D detector wall and Many-Worlds branch records.

## Version 2.106 — 2026-09-26

- Assigned Pilot-Wave particles their “By slit” display color at injection, using the analytically known future wall-crossing position.
- Kept that display color unchanged when a particle reaches or is absorbed at the slit wall; the physics and transmission decisions are unchanged.

## Version 2.105 — 2026-09-25

- Changed the wave-palette button into a live horizontal preview of the selected palette.
- Kept the preview and its accessible label synchronized when a palette is selected or restored.

## Version 2.104 — 2026-09-25

- Kept Pilot-Wave particles and trajectory tails at a fixed apparatus-plane z level whenever the 3D wave is hidden, instead of projecting them onto an invisible cached surface.
- Preserved the optional wave-surface lift only while the wave is visibly rendered; physical x–y guidance remains unchanged in both cases.

## Version 2.103 — 2026-09-25

- Aligned the 3D reference grid, floor, slit wall, detector and histogram baseline with the midpoint zero plane for cos φ, Re Ψ and Im Ψ.
- Kept the zero plane at the bottom for nonnegative |Ψ|² height, so signed waves now extend visibly above and below the apparatus plane without hiding the geometry.

## Version 2.102 — 2026-09-25

- Restored a monotonic display-only contrast boost for amplitude-based 3D heights so the transmitted wave remains visible relative to the stronger incident packet.
- Applied the same enhanced envelope to |Ψ|², Re Ψ and Im Ψ heights while preserving nodes, ordering, particle guidance and all probability calculations.

## Version 2.101 — 2026-09-25

- Renamed the geometrical detector dimension from “Screen height” to “Screen length” throughout the controls, tooltips, accessibility text and drag readouts to avoid confusion with 3D wave height.
- Labeled the corresponding 2D and 3D geometry handles “Length.”
- Made the drawn slit openings follow Direct PW’s fixed ±3σ preparation window, eliminating the misleading appearance of trajectories crossing solid wall while preserving the selected expert extent in other views.

## Version 2.100 — 2026-09-25

- Capped the display-only carrier-phase motion in the 3D view at 2 rad/s, removing temporal aliasing and abrupt frame-to-frame surface changes.
- Applied the same slowed display phase to the 3D height and its wave colors while leaving density, trajectories, guidance, probabilities and simulation time unchanged.

## Version 2.99 — 2026-09-25

- Replaced wrapped phase angle as a 3D height with smooth cos φ, eliminating the artificial moving cliff at the ±π boundary.
- Added a remembered Pilot-Wave toolbar control to hide or show the wave without changing the guidance field, particles, statistics or playback.
- Clarified that Re Ψ and Im Ψ retain genuine carrier oscillations, while cos φ is continuous but does not uniquely determine the phase angle.

## Version 2.98 — 2026-09-25

- Separated the overlapping 3D slit handles: Width is attached to the upper slit edge and Separation to the lower slit center.
- Added a persistent 3D Height selector for normalized |Ψ|², wrapped phase θ, normalized Re Ψ and normalized Im Ψ; signed quantities use the middle height as zero and shared links retain the selection.
- Kept height independent of the ordinary wave-color selection and documented the unavoidable ±π wrap discontinuity in phase height.
- Increased 3D surface color strength with a brighter opacity response and an unlit vertex-color material, without changing the 2D palette or any dynamics.

## Version 2.97 — 2026-09-25

- Enabled geometry editing in the interactive 3D view through projected handles attached to the rotated scene.
- Added direct 3D dragging for slit-wall position, wall-to-detector distance, screen height, slit width and slit separation, with physical limits and rounded increments matching the 2D controls.
- Reused the existing analytical preview and commit paths so dragging updates the predicted histogram, clears incompatible retained hits, and starts a new record only when the change is committed.
- Paused camera rotation while editing and retained right-click, the toolbar edit button and Escape as consistent entry/exit controls across 2D and 3D.

## Version 2.96 — 2026-09-25

- Changed the default detector-hit and error-bar color from black to red in the 2D and 3D views, including migration of the previous saved black default while preserving other custom colors.
- Made Many-Worlds slow-motion branches capture the active 3D camera and scene instead of reverting to the legacy 2D canvas layers.
- Projected each MW branch's retained hits and error bars onto its three-dimensional detector wall while keeping the branch probability curve and outcome marker visible.

## Version 2.95 — 2026-09-25

- Replaced the fixed oblique 3D illustration with a true WebGL scene using an orbit camera: drag to rotate, wheel or pinch to zoom, right-drag to pan, and double-click or use Reset view to restore the camera.
- Rendered the existing analytical packet field as a genuine height mesh while retaining the selected phase or density display as its surface color; the height remains a graph coordinate and does not enter the dynamics.
- Added the slit mask and detector as low three-dimensional walls, with the predicted probability curve, retained hit markers, and their square-root count error bars projected vertically above the detector.
- Lifted Pilot-Wave particles and trajectory tails onto the displayed mesh without changing their two-dimensional guidance calculation, sampling, or accumulated statistics.

## Version 2.94 — 2026-09-25

- Added an optional 3D wave-surface view without introducing a second physics engine: it renders the same analytical packet field and preserves all particles, trajectories, hits, and statistics when toggled.
- Used display-scaled wave magnitude for surface height and the existing selected quantity for surface color; labelled the extra height explicitly as a graph coordinate rather than a physical spatial direction.
- Overlaid Pilot-Wave particles and trajectories on the surface for visibility while retaining their physical two-dimensional guidance calculation.
- Kept the detector histogram flat and unchanged, disabled Cartesian grid/measurement tools in the projected view, and retained the 3D choice in shared links and local preferences.

## Version 2.93 — 2026-09-24

- Restored the ideal which-slit detector for the Gaussian packet engine, selectable at the upper or lower slit.
- Propagated the two detector-tagged Gaussian aperture components analytically and formed the screen prediction from their incoherent density sum, removing the interference cross term.
- In Pilot-Wave view, assigned each transmitted configuration to its detector branch and integrated guidance with the corresponding single-slit effective wave; the retired straight-line construction is not used.
- Displayed the upper and lower noninterfering waves in cyan and orange, marked the instrumented slit on the wall, and documented the ideal-detector treatment across all three views.
- Added regression checks for the incoherent density identity and agreement of Pilot-Wave screen crossings with the which-slit prediction.
- Added an expert slit-core extent control (±1σₐ to ±5σₐ, default ±1.5σₐ) for the drawing, handles and shared URLs.
- Decoupled Direct PW from the displayed slit extent: it always samples the fixed ±3σₐ transmitted window, while the green curve remains the common analytical probability distribution without a finite-core central cut.
- Removed the duplicate simulation-speed row from Core; the template run controls remain the single speed control.
- Added an `=` button beside Slit balance to restore equal transmission immediately.
- Prevented mixed black/colored PW histogram markers after cycling interpretations: By-slit mode now draws one full-count marker per bin and colors retained non-PW hits by the corresponding PW screen side.
- Dynamically limited slit separation from the exact analytical transmitted density so selectable settings cannot enter the regime where Gaussian-tail transmission lies mainly outside the drawn openings.
- Limited each visible opening to at most half the wall height, kept both slit cores on the wall, and made the slider and canvas-drag limits move together instead of bouncing back after release.
- Added an Expert tab and moved the slit-core extent control there, keeping the Advanced tab focused on ordinary packet and geometry settings.
- Moved the particle selector, Direct PW and Color by slit into one compact Core row, without the redundant “Particle” label.
- Added an analytical slit-balance control that attenuates either Gaussian aperture amplitude, including exact one-slit endpoints and a matching visual indication on the wall.
- Made the wave display selector a compact standard control and kept the detector/histogram at a fixed canvas fraction as physical distances change, with distance scales recalculated to match.
- Returned to three control tabs: moved screen distance and height into Core, and moved slit extent and slit balance into Advanced.
- Fixed restored control limits so mouse and slider edits can retain wall-to-screen distances up to 3000 nm instead of snapping back to 1000 nm.
- Tightened the Core spacing above the wave display selector and removed the redundant rule and padding above Many-Worlds slow-motion branching.
- Added reusable template toolbar tools for a responsive physical-coordinate grid and a cursor/ruler mode that reports x, y, Δx, Δy and two-point distance; connected the double-slit canvas to live nanometre coordinates across normal and expanded views.
- Aligned every Core parameter row to the same label, slider, numeric-value, and unit columns, with one consistent range-track style.
- Replaced the binary Pilot-Wave color checkbox with Uniform, By slit, and Spectrum modes; Spectrum continuously maps each transmitted particle's exact wall-crossing coordinate without changing its dynamics.
- Carry the active Pilot-Wave particle colors into the histogram markers and error bars: Uniform uses the particle color, By slit remains resolved, and Spectrum uses the mean incoming hue in each detector bin.
- Put the compact Direct PW label before its checkbox for a more natural reading order in the Core row.

## Version 2.92 — 2026-09-22

- Moved reusable two-column layout, panel, host-button, keyboard-shortcut and expanded-canvas-resize behavior into shared Q-Ontic template modules.
- Switched the analytical app to those shared modules while retaining its slit controls, packet physics, geometry editing, detector statistics and Many-Worlds presentation locally.
- Made the interpretation label an optional shared media-toolbar element and aligned common Start/Stop and Reset colors across template consumers.

## Version 2.91 — 2026-09-21

- Extended Pilot-Wave slit coloring to the detector histogram: upper- and lower-slit hits now retain their cyan/orange identity in separate dots and Poisson-style error bars.
- Added a subtle scale-style background behind the movable wave-range control in both dark and light themes.

## Version 2.90 — 2026-09-21

- Redefined the visible slit cores and cyan edge ticks to span ±3σₐ from each Gaussian aperture center.
- Conditioned Direct PW particles to cross within those displayed slit cores, eliminating trajectories through the visibly solid wall while leaving the common analytical Gaussian wave and guidance equation unchanged.
- Kept the slit-core sampler rejection-free by sampling the analytically expanded Gaussian mixture from its truncated-normal components, including extremely low-transmission geometries.
- Documented that Direct PW adds slit-core postselection and that its difference from the common Gaussian transmitted ensemble is about 0.28% at the defaults but can grow for extreme geometries.
- Aligned the displayed release and active module cache versions.

## Version 2.89 — 2026-09-21

- Added an optional Pilot-Wave “Color by slit” display: transmitted paths nearest the upper aperture are cyan and those nearest the lower aperture are orange. The slit-region label is visual metadata and does not alter guidance or outcomes.
- Clear accumulated detector hits as soon as a geometry, slit-width or slit-separation drag changes the live predicted histogram, so observations from the old setup are never shown against a new prediction.
- Aligned the displayed release and active module cache versions.

## Version 2.88 — 2026-09-20

- Renamed the expanded Many-Worlds counter from “Worlds” to “Branches,” including its accessibility label, to avoid implying a literal count of worlds.
- Aligned the displayed release and active module cache versions.

## Version 2.87 — 2026-09-20

- Doubled the branch-counter text size in the expanded Many-Worlds view while preserving its compact size in the normal grid.
- Gave Start/Stop a green treatment and Reset a red treatment for clearer action semantics.
- Aligned the displayed release and active module cache versions.

## Version 2.86 — 2026-09-19

- Replaced rejection sampling for “Direct PW” with the exact analytical Gaussian-mixture sampler for the conditional wall density \(T^2(y)|\phi(y,L)|^2\), then mapped each sample back to its source plane along the exact incident guidance trajectory.
- Removed the fixed 20,000-attempt failure mode, so directed packets remain fast and reliable even when total slit transmission is extremely small.
- Removed the retired point-source \(1/r\) wave, guidance, trajectory, detector-distribution, precomputation and rendering paths from the active script; the Gaussian packet engine is now the only physics engine.
- Aligned active packet-module cache versions.
- Anchored the wave-range sliders at the exact lower-left canvas edge, with the optional palette immediately to their right; rebased the saved position for this layout.
- Kept the selected Many-Worlds detector-pixel marker at a constant screen size through branch separation, the completed grid and selected-subcanvas zoom, eliminating the size jump at the grid handoff.

## Version 85 — 2026-09-19

- Standardized slider rows throughout Core, Advanced and Display with the same faint solid divider; removed dotted label underlines inside the controls.
- Compressed Advanced slider rows to about 90% of their previous vertical spacing.
- Moved the Pilot-Wave direct-particle option beside the particle selector, shortened it to “Direct PW,” and moved the full explanation into its tooltip.
- Placed the Many-Worlds Random/Manual selector and the shortened “Prob.” option on one line.
- Removed the obsolete incoming wave packet from post-detection slow-motion branch canvases; branch views now show the apparatus and their detector record after splitting.
- Updated active module cache versions.

## Version 84 — 2026-09-19

- Changed the default slit separation to 300 nm and the default wall-to-screen distance to 1000 nm; wavelength remains 50 nm and slit width remains 30 nm.
- Added compact source-position, screen-distance and screen-height sliders to the Advanced panel, with clearer wall-to-screen labeling.
- Synchronized the displayed geometry, slit-width and slit-separation controls continuously while their canvas handles are dragged; cancelling a drag restores the committed values.
- Tightened Advanced-panel spacing so the added geometry controls fit without unnecessary crowding.
- Updated active module cache versions.

## Version 83 — 2026-09-19

- Set the default wall-to-detector distance to 800 nm so the λ = 50 nm slit packets overlap and produce a visible interference pattern.
- Extended the detector-distance range to 50–3000 nm; larger distances are allowed within the analytical reduced model.
- Aligned geometry handles with all permitted bounds. Detector and wall guides stop at the legal position during dragging, and slit-width handles no longer enter the forbidden σₐ < 30 nm region before snapping back.
- Updated active module cache versions and the Physics explanation.

## Version 82 — 2026-09-19

- Ensure manually entered packet lengths and slit widths visibly snap to their permitted bounds on Enter or when the field loses focus; the underlying range controls were already clamped.

## Version 81 — 2026-09-19

- Replaced the approximation warning with validity-preserving control limits: wavelength ≤ 50 nm, slit width σₐ ≥ 30 nm and packet length σₓ ≥ 50 nm.
- The allowed combinations therefore satisfy kσₐ ≥ 3.77, kσₓ ≥ 6.28 and Δk/k ≤ 0.080 without coupling the sliders or automatically changing one parameter when another moves.
- Updated the Physics explanation and aligned active packet-module cache versions.

## Version 80 — 2026-09-19

- Changed the default wavelength from 100 nm to 50 nm, placing the default packet close to the recommended paraxial aperture range and within the narrow-band packet range.
- Added live, non-blocking validity diagnostics for kσₐ, kσₓ and Δk/k; controls remain unrestricted for exploring the approximation outside its recommended regime.
- Aligned active packet-physics module cache versions to prevent mixed cached revisions.
- Removed the unused packet-model sample and prediction functions and clarified in the legacy shell source that the active physics resides in the packet modules.

## Version 79 — 2026-09-19

- Removed the unused quantum-potential display and its dormant legacy calculation. The active packet app continues to offer phase, |Ψ|², and log(|Ψ|²) displays; packet physics and trajectories are unchanged.

# Analytical Double Slit releases

## Version 78 — 2026-09-19

- Make the Pilot-Wave slit-conditioning toggle non-disruptive: leave the current packet, histogram and clock unchanged, and apply the new selection only when the next packet is launched.

## Version 77 — 2026-09-19

- Preserve the histogram, hit count and elapsed time when toggling the Pilot-Wave slit-conditioned source option. Replace only the unfinished in-flight packet so the visual change takes effect immediately.

## Version 76 — 2026-09-19

- Make the Pilot-Wave “Direct particles through slits” option span the full control-panel width, preventing its label from wrapping inside the narrow slider-label column.

## Version 75 — 2026-09-19

- Add an optional Pilot-Wave-only “Direct particles through slits” preparation. It conditions the incident Born ensemble on slit transmission while leaving the wavefunction and guidance equation unchanged; the default incident ensemble remains unchanged.

## Version 74 — 2026-09-19

- Show the live finite-model world count in the expanded Many-Worlds canvas. Hide it for other interpretations and keep it synchronized with detections and resets.

## Version 73 — 2026-09-19

- Expanded view fills all available width and height by default. Previously saved custom dimensions are still respected; double-clicking the resize grip restores the full-space default.

## Version 72 — 2026-09-19

- Add an expanded-canvas resize grip with remembered width and height across restore/expand and reloads. Shift-drag preserves proportions; double-click returns to automatic fit. Resize remains display-only and preserves statistics.

## Version 71 — 2026-09-19

- Maximize the expanded canvas within the viewport while preserving its 4:3 proportions. Combine playback and media tools in one compact row on desktop; stack them on narrow screens.

## Version 70 — 2026-09-19

- Preserve accumulated histogram counts and simulation progress when expanding, restoring, or resizing the canvas. Derive packet preparation from physical inputs directly so display rounding cannot trigger a reset.

## Version 69 — 2026-09-19

- Clear Pilot-Wave trajectory tails immediately upon screen detection. Preserve detector records and the brief fade of wall-absorbed particles.

## Version 68 — 2026-09-19

- Retract detected Pilot-Wave tails from their oldest end toward the detector at their arrival speed, using simulation time. Pausing freezes retraction; playback speed controls it. Preserve the brief fade for wall-absorbed/missed particles and leave hit statistics unchanged.

## Version 67 — 2026-09-19

- Make Space control playback even when a toolbar button retains focus, preventing accidental geometry editing or capture actions. Keep native keyboard behavior in input fields.

## Version 66 — 2026-09-19

- Hide geometry handles during normal playback; add pencil/right-click editing mode, Escape exit, and pause/resume restoration.
- Keep predicted histogram previews live for all geometry drags and visible throughout editing, even if the probability display was hidden. Cancel unfinished drags on exit; explicit Start exits editing.

## Version 65 — 2026-09-19

- Restore keyboard shortcuts across the shared controls, respecting text entry and native Space activation; route screenshots to the shared capture toolbar.
- Add labeled Sep handles beside slit centers, distinct from Width handles at aperture edges. Separation moves both centers symmetrically with fixed width, live opening/probability preview, arrow keys and Escape cancellation.

## Version 64 — 2026-09-18

- Remove the related-paper citation and reference section from Physics; retain the current equations and simulation model.

## Version 63 — 2026-09-18

- Define consistent wave, geometry, width and detector notation, with explicit mappings to control labels.
- Standardize view terminology and provide a numbered full bibliographic reference with DOI and open-access preprint.

## Version 62 — 2026-09-18

- Separate Physics and Views: common equations and approximation limits in Physics; interpretations, visualization and record behavior in Views.
- Show the exact envelope equation and the longitudinal derivative omitted by the app; distinguish the effective mask from wall-potential scattering and state the unvalidated parameter range.

## Version 61 — 2026-09-18

- Merge Math and Rationale into one Physics section without duplicated interpretation text.
- Audit the explanation against the Gaussian source engine: paraxial limits, soft-mask normalization, numerical quadrature and trajectories, conditioned counts, approximate errors, MW timing, and display enhancements.
- Present five model equations with a verified reference to the Gaussian-aperture literature.

## Version 60 — 2026-09-18

- Anchor the color scale and wave-range panel at the exact lower-left canvas corner. Rebase its saved position for this release; subsequent dragging remains saved.

## Version 59 — 2026-09-18

- Reduce the detector hit enlargement and extend it toward the histogram instead of the slit wall.
- Add vertical slit-width handles at the openings, with live opening/histogram previews, keyboard adjustment, and Escape cancellation. Both Gaussian aperture widths remain linked; committing starts a new detector record.

## Version 58 — 2026-09-18

- Enable Sample another branch for packet-model detector histories, preserving hit count and elapsed time.
- Move Reset Defaults to Advanced and remove the Gaussian source status paragraph from Core.
- Keep the MW Follow selector on one line with concise Random and Manual choices; random selection still uses Born weights.

## Version 57 — 2026-09-18

- Fill both dimensions of the MW branch grid, including the complete 8 × 5 layout for 40 detector pixels.
- Fit each whole system to its tile and smoothly restore full-canvas proportions during branch entry. Probability labels appear only when both width and height allow them.

## Version 56 — 2026-09-18

- Keep a high-contrast fired-pixel marker visible throughout MW splitting and branch selection, clearing it at full-size entry.
- Strengthen packet-wave opacity and color visibility consistently in all interpretations, retaining the Wave opacity control and unchanged physics.

## Version 55 — 2026-09-18

- MW slow motion temporarily uses one hit per packet and restores the previous count on exit, preserving recorded statistics.
- Split at packet-center arrival at the screen, with one distinct fired pixel per branch. Launch the next packet only after branch selection and expansion.
- Keep the packet visible during branch inspection; suspend packet spacing and hide the obsolete branch dwell control during the tour.

## Version 54 — 2026-09-18

- Update the distance scale continuously during detector-height dragging, using the preview height and displayed canvas dimensions. Cancelling restores the original scale; release retains the committed scale.


## Version 53 — 2026-09-18

- Replace yellow hit flashes with sensor-colored bin enlargement and neutral outlines, lasting 225 ms in all modes.
- Preserve statistics and current packets when particles/hits per packet changes; apply the new count at the next launch. Keep an active MW branch selection intact.
- Preview the predicted screen histogram on each drag frame for the slit wall, detector position and detector height. Cancellation restores the original curve; committing changed geometry starts a new record as before.


## Version 52 — 2026-09-18

- Draw clear wall openings between the Gaussian aperture FWHM markers; document that these are schematic edges while Gaussian transmission remains the model.
- Initialize wave packets and particles six longitudinal sigma upstream of the left canvas boundary. All sampled particles enter through the left edge.
- Flash every registered detector pixel yellow in PW, Orthodox and ordinary MW, including simultaneous hits. Paint on the sensor layer; MW branch views highlight their own complete sensor pixel.
- Default Packet interval to Auto (0), waiting for all prior outcomes and branch selections. Positive intervals remain available for overlapping pulses.


## Version 51 — 2026-09-18

- Keep high-particle-count playback responsive by yielding between complete physics steps after a 12 ms integration budget. Requested speed becomes best-effort under load; no particles or detector events are dropped.
- Trim trajectory tails once per displayed frame, sample their drawing vertices at 2 nm intervals, and batch tail/particle drawing. Physics steps and aperture probabilities are unchanged.
- Make the soft wall more legible and mark each aperture’s intensity FWHM with cyan ticks. Slit width remains Gaussian σ; tooltips explain FWHM = 2.355 σ and overlapping profiles.


## Version 50 — 2026-09-18

- Continuous packet transport through ordinary registrations; batch Orthodox/PW hits per frame instead of pausing after each hit.
- Packet interval (10–300 ps for electrons or ns for neutrons, default 40) controls independent source launches. Multiple pulses can coexist; their densities add without inter-pulse coherence.
- Preserve localized Gaussian display envelopes, smooth cyclic phase colors, double the wave raster resolution, and cache transverse visibility/palette data.
- Cap animation catch-up at 100 ms to avoid large jumps. Explicit MW branch inspection still pauses transport and the source clock.


## Version 49 — Clearer packet display and hit targets (2026-09-18)

- Remove the unused source-control row and its gap below Tail length.
- Use Particles / packet for Pilot-Wave incident trials; use Hits / packet for Orthodox/MW screen-conditioned ensembles. Explain the change of flux convention in Rationale.
- Slate-blue canvas background, including captures, and stronger fixed wave visibility on both sides of the slits; probabilities and trajectories are unaffected by display enhancement.

## Version 48 — Compact handles and brighter transmitted waves (2026-09-18)

- Detector movement and height controls appear only at the bottom; add a bottom slit-wall handle that keeps the detector fixed.
- Smoothly enhance transmitted-wave brightness without changing probabilities or trajectories.
- Always repeat packets; remove repeat checkbox and control-panel drag explanation, retain handle tooltips.
- Move the particle species selector to the top of Advanced.

## Version 47 — Canvas geometry and trajectory tails (2026-09-17)

- Remove the source marker and source-position control; fix the preparation plane at 225 nm before the apertures.
- Replace detector distance and screen-height sliders with draggable canvas handles and keyboard adjustment. Preview while dragging; commit starts a new record, Escape cancels.
- Keep the horizontal viewport stable when moving the detector; expand it when necessary.
- Inline packet-width controls with numeric entry and units. Add trajectory tail length in nm; completed paths fade over 0.8 playback seconds.
- Geometry, bounds, tail-length and fade checks passed. Browser verification unavailable because the execution environment was disconnected.

## Version 46 — Gaussian packets across interpretations (2026-09-17)

- Gaussian source packets are the sole engine; previous models remain recoverable in git.
- Orthodox samples absorption and screen outcomes from the packet probabilities, shows localized absorbing-detector registration and removes only the detected member from the ensemble.
- MW packet detections now drive split-and-zoom views with integrated pixel weights, branch-specific records at splitting, and no duplicate hit on selection.
- Pilot-Wave retains source preparation and forward propagation. Switching preserves records and conditions unresolved preparations on survival.
- Rewrite Math/Rationale for the packet model and its effective detector, aperture and finite branch approximations.

## Version 45 — Source cone and reusable preparation (2026-09-17)

- Save the latest spherical field in browser storage and restore matching geometry across reloads; show preparation stages. First preparation and changed geometry still require computation.
- Default particle emission to one cone spanning the open Gaussian slits, using two-sigma outer limits. Draw the source and cone guides. This biased particle sampling leaves the wave unchanged; the ordinary prediction stays hidden.
- Remove the slit-exit packet selector; legacy slit-exit links open spherical-source mode. Retain Continuous and Gaussian source.
- Preserve version 44 in git history.

## Version 44 — Packet playback and launch controls (2026-09-17)

- Cache and interpolate the carrier-demodulated spectral solution once per geometry; reuse it for repeat packets and resets.
- Independent Launch interval control (0.5–10 playback seconds, default 3); concurrent independent packets, capped at 12 without truncating existing packets.
- Keep packet motion speed in the shared Speed control; eliminate the one-small-step-per-frame cap and allow catch-up substeps.
- Extend slit/exit Gaussian width to 200 nm.
- Optional biased slit-directed particle sampling; hide the ordinary prediction curve while enabled, preserve actual hit counts and explain the limitation.
- Numerical cache-convergence, speed benchmark, emission scheduling, angular sampling and detector-statistics checks.
- Prior release retained in git at ef9396480f07c7b509e76ca12bb0173e0446db3e.


## Version 43 — Circular-source packet prototype (2026-09-17)

- Integrated into the existing Wave model selector; previous engines retained.
- Analytical outgoing 2D Hankel kernels and angular-spectrum propagation; spectral/aperture quadrature, analytical time phases and numerical current-guided trajectories. No time-stepped wave PDE.
- Radial source emission and reduced one-way aperture transmission, with assumptions and 2D/3D distinction documented in Math and Rationale.
- Background preparation, resolution guards, hit-driven histogram scaling, existing display and capture controls.
- Seeded 30,000-emission validation: 1,375 screen hits; maximum screen CDF difference 0.01528. This validates the tested configuration, not arbitrary geometries.
- Rollback: rollback/double-slit-v42-before-spherical at a4ddfc53354bdee79d817f47ee6b0b33a066a959.



## Version 42 — Analytical source-to-screen packets (2026-09-17)

- Added Packet · source to the existing Wave model selector; retained the exact free Packet · slit exits engine and continuous engine.
- Connected one translating Gaussian pulse to analytical Gaussian-aperture transmission with inherited complex phase and spatial transverse propagation. No fade, phase reset, or downstream packet reinjection at the wall.
- Added source width in Advanced. Existing source distance, aperture width, slit switches, wavelength, detector geometry, opacity, screenshot/video and interpretation controls continue to apply.
- Source trajectories sample the incident ensemble. Effective mask absorption uses T²; transmitted paths continue at their crossing positions. Screen density and counts share the hit-driven scale.
- Cached the analytical transverse field and used a fixed brightness reference for smooth pulse motion and stable opacity across transmission.
- Math and Rationale distinguish the paraxial, non-reflecting source model from exact free slit-exit evolution, including stochastic absorption and longitudinal-dispersion limits.
- Validated complex aperture matching, paraxial equation residuals, transmitted flux conservation, overlapping/single apertures, and a seeded 12,000-particle screen-distribution comparison.

## 41 — 2026-09-17
- Prepare packet centers three standard deviations beyond the exit plane, retain analytical tails and adjust the detector flight distance consistently.
- Draw a smooth current profile independent of detector binning. Normalize model and sampled counts to observed hits on one shared scale, unchanged by packet launches.
- Strengthen packet visibility with a display-only envelope in all interpretations, retaining the Wave opacity control.

## 40 — 2026-09-17
- Integrate analytical packets into the existing app through Core → Wave model. Reuse playback, geometry, display, canvas layers, media tools, stats and Math/Rationale.
- Packet-only widths live in Advanced; Max. Particles controls particles per packet. Interpretation switching preserves the packet history.
- Remove the separate preview entry. The packet engine currently excludes source propagation, which-path coupling, photons and MW split-tour animation; these remain available with the continuous engine.
- The version 38 rollback branch and complete Git history remain available.

## 39 — 2026-09-17
- Add a separate experimental analytical Gaussian packet preview linked from Core, with single/pair slit-exit preparation, repeated independent pulses, and a Pilot-Wave ensemble.
- Use exact free Gaussian fields and longitudinal trajectories, RK4 transverse trajectories, and quadrature of analytical screen current. No screen-endpoint seeding.
- Validation: normalization, spreading, gradients, step convergence; 2,500 seeded trajectories give maximum screen CDF discrepancy 0.01088.
- Rollback snapshot: `rollback/double-slit-v38-before-packets` at `faaa6861163976c8a0d3b1f1ce17f47f14e72c02`. To undo this release, revert its commit only; do not reset main or overwrite unrelated shared-template work.

## 38 — 2026-09-17
- Hide branch probability labels by default; add an optional Show probabilities checkbox.
- Show labels only when complete text fits; remove their reserved space otherwise. Keep full probabilities in tooltips and accessible names.

## 37 — 2026-09-17
- Prefer complete balanced branch grids: 25 outcomes form 5×5; 500 form 25×20.
- Fit desktop grids within the canvas by scaling their width while retaining each miniature’s aspect ratio.

## 36 — 2026-09-17
- Show relative Born weights through branch opacity during splitting and in the grid, with a visibility floor and readable probability labels.
- Restore the selected branch smoothly to full opacity during entry; document the visual mapping in Rationale.

## 35 — 2026-09-17
- Remove the temporary yellow detection highlight at the instant the selected branch fills the canvas, retaining its detector record and histogram.

## 34 — 2026-09-17
- Each branch has its updated histogram and sensor record from the first split frame, through the grid and zoom.
- Advance hit and branch totals at detection; following a branch adopts its existing record without counting another hit.
- Cache detector strips once per split while sharing the live wave rendering.

## 33 — 2026-09-17
- Animate detection and branching together: fired detector records emerge in a depth stack and fan out into the branch grid.
- Keep the wave live during the split; enable selection and start the one-second automatic-choice delay after the grid settles.
- Preserve the branch-entry camera zoom and record one outcome when a branch is followed.

## 32 — 2026-09-16
- Scale the model curve and sampled histogram together to keep all count markers and upper sqrt(n) error bars inside the plotting area, including at very low counts.
- Fade the branch-entry status banner during zoom so it cannot hide the topmost fired detector pixel.

## 31 — 2026-09-16
- Keep the wave evolving in every MW miniature and during branch-entry zooms; only new detections wait for selection.
- Reuse a single evolving wave render and one downsampled frame across all miniature canvases.
- Preserve Start/Stop behavior, branch dwell timing, and one recorded hit per selection.

## 30 — 2026-09-16
- Add an MW slow-motion Time in branch slider (1–5 seconds, default 1 second).
- Run the full-size branch before the first split and after each selection; exclude paused time and prevent queued detections during this interval.

## 29 — 2026-09-16
- Highlight the selected MW branch, then move the entire branch grid through a shared camera zoom until the selected system fills the canvas.
- Add a selection pause, a smooth 1.2-second zoom, and a brief full-view hold.

## 28 — 2026-09-16
- Add optional slow-motion Many-Worlds branching: one miniature per detector pixel, Born-weighted automatic following or manual selection, and expansion into the followed world.
- Pause evolution during the branch tour; cancel pending outcomes on reset, geometry, or interpretation changes.
- Explain the schematic branch view and manually selected histories in the Rationale.

## 27 — 2026-09-16
- Remove the redundant range drag grip; retain panel dragging and keyboard movement.
- Make the distance-scale background nearly transparent through the shared template.

The displayed release is defined in `js/release.js`. For each published app change, increment that version, add an entry here, and refresh changed assets' import URLs. Query strings are cache refreshes, not a release history.

## 26 — 2026-09-16
- Drag the wave-range panel from its palette, values, or background.
- Protect slider handles and their surrounding area from panel dragging.
- Apply the same behavior in the shared template.

## 25 — 2026-09-16
- Make the wave-range slider, values, and palette movable together with a drag grip.
- Add a Wave range toolbar toggle; hiding preserves the selected range.
- Extend the reusable template components and demo.

## 24 — 2026-09-16
- Correct the footer's stale Version 15 label and centralize the displayed release.
- Adopt shared draggable distance scale, toolbar toggle, and two-handle color-range control.
- Add working examples and integration contract to the canonical template.

## Changes since the former Version 15 label
- Group capture actions; add configurable resource breadcrumbs and deployment-only navigation settings.
- Replace Display switches with independent opacity sliders and unify slider styles across Core, Advanced, and Display.
- Remove particle-based wave masking and fix screen-endpoint initialization.
- Expand Math and Rationale with readable typography and explicit model limitations.
