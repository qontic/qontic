# Free Particle — changelog

## 1.26 · 2026-12-15
Smaller items from the second student review.
- Detector pixels are numbered 1…N in the detector column, matching "pixel 4" and "Branch 4 of 6".
- Hit counts are at least 12 CSS px and sit at the lower right of each pixel's row, so the top count no longer reads as a "Hits" total. Light theme: darker counts.
- Phones: the picture is at least 300 px tall, so each pixel row has room for its number and count.
- A click stays on screen about 0.9 s at speed 1× before the next run (it was about 0.15 s); shorter at higher speeds.
- Results while the Many Worlds panels wait: "Detected: branched, choose one" (manual) or "branched" (random), instead of "YES" with Runs still 0.
- Palette chooser: Tab and Shift+Tab stay inside the dialog.
- A saved light theme is applied before the page draws (no dark flash).
- Shared (all apps): the Restore button's tooltip says it reloads the page and clears the counts, and keeps the theme (shared/qontic-defaults.js).
- Views text in plain words: no "phenomenologically", "subcanvases" or bare "conditional wave function".

## 1.25 · 2026-12-15
Fixes from the second student review (of 1.24), with Pablo's decision of 15 Dec (option A).
- Many Worlds branches at the median arrival time, when half of the probability has crossed the front of the detector window (∫J dt = ½): the typical click time of the other two views (77.7 fs at 1 eV, 2 nm). It used to branch at 2 % in the window, around the 2nd percentile of click times. At 0.1 eV, 10 nm that was 138.5 fs with the packet 20 nm short of the detector; it is now 245.3 fs. Tested at four settings.
- The clock stops at the moment of branching. The Time readout and the |ψ|² strip ran 3–6 fs past it.
- Keyboard: branch panels are buttons (Tab, then Enter or Space), with a visible focus ring. The status line says "click, tap, or Tab and Enter".
- Shared header (all apps): the title shows a focus ring when it has keyboard focus (shared/qontic-shell.css). It took focus with no visible ring.
- Results: "Runs (all views)", with a tooltip saying the three views add to the same count and histogram. "Worlds" reads e.g. "36 after 2 detections" and counts Many Worlds detections only. Large counts are written with superscripts (12¹² ≈ 8.9 × 10¹²).
- Text:
  - the Physics tab says the drawn absorber is partial (47 % at 1 eV, 87 % at 0.1 eV, 18 % at 10 eV) while the clicks treat the detector as perfect;
  - F(x) is described exactly;
  - the Views note says "very nearly the same statistics".
- The Many Worlds status line before branching reads "Branching happens when the packet reaches the detector."
- "Bohmian particle registered at detector" → "Particle registered at the detector"; "bin" → "pixel".
- The Results panel no longer clips its focus ring.

## 1.24 · 2026-12-15
Clarity items from the 1.18 student review (Emma, Priya, Tomás).
- Where the detector is: the detector column now covers exactly the detector window (x = 26 to 34 nm), the same strip that the two green lines mark in the |ψ|² strip below, and is labelled "Detector" when wide enough. It used to cover only the first third of the window, with the Hits column drawn over the rest. Hits now uses the space to the right of the window in every view; in Many Worlds the bars filled only a third of the column before.
- What a run and a click are: the title's purpose line (shown on hover) now says it ("Each run ends in one click in one pixel; the Hits column counts the clicks"), and so do the tooltips on Runs and on the detector.
- The Many Worlds status line keeps a fixed height, so the |ψ|² strip no longer jumps.
- Phones: the ρ(y) strip is hidden; above the picture it was squeezed and turned and did not line up with the picture. The label reads ρ(y) instead of rho(y).

## 1.23 · 2026-12-15
Light theme and focus, from the 1.18 student review (Sofia), with Pablo's decision of 13 Dec to remember the theme site-wide.
- Light theme on the canvas: the "D" and "Hits" headers, the Orthodox "Collapsing into / Localized in bin" note and the Many Worlds status line now use dark shades (they measured 1.2–2.3:1 before). Reference links and Physics headings are darker in the light theme and lighter in the dark one.
- Shared changes (all apps):
  - the chosen theme is remembered across visits and across all apps that use the shared controls (shared/qontic-controls.js);
  - toolbar buttons have a dark teal focus ring with a white halo in the light theme (shared/qontic-app.css), instead of a pale cyan ring on a near-white button (1.3:1);
  - the distance scale draws light ink with a dark halo, so it reads on light and dark canvases (shared/qontic-overlays.js); it was white on light grey (1.15:1).

## 1.22 · 2026-12-15
Physics fixes from the 1.18 student review (Raj), with Pablo's decision of 13 Dec on the damping.
- Many Worlds: branches separate when the probability inside the detector window passes 2 %, now computed exactly from the normalised free packet. The old rule summed an unnormalised, damped slice, so the real threshold ran from 0.4 % to 7 % depending on settings. Below about 0.4 eV it never branched, and with a wide packet it branched far from the detector. Tests: 2.0 % at (1 eV, 2 nm), (1 eV, 6 nm), (4 eV, 6 nm) and (0.3 eV, 2 nm); 0.3 eV now branches at 117 fs.
- Detector damping depends on depth into the window, e^(−γF(x)/v_group): the steady-state result for an absorbing potential. It used to grow with the time since launch, so a late packet was weakened before it entered. Still a real factor, so the pilot-wave guidance is unchanged (tested); about half the probability crossing the window is absorbed at 1 eV.
- Packet width σ₀ limited to 10 nm (was 18–20): at 18 nm the starting packet already overlapped the detector.
- Physics text: the absorbing-detector section and the Many Worlds rule describe the new model and its limits (no reflection, one velocity).
- Tests: 30 checks (adds the branching threshold at four settings and six checks of the damping).

## 1.21 · 2026-12-15
Pablo, 15 Dec: branches in the Results panel; a more compact Branching box.
- Results panel, Many Worlds: "Branches: N per detection" and "Worlds: …" now sit at the top, on their own line under Detected and Runs, instead of in the middle of the list.
- Branching settings are two plain rows (Follow branch, and at Expert Time in grid) with no framed box, heading or help paragraph; the help is in the rows' tooltips.
- Fix: after a view switch the Results panel and histogram showed 0 until the next run, although the counts were kept. They now show the kept counts at once.

## 1.20 · 2026-12-15
Many Worlds: the number of branches is shown (Pablo, 15 Dec).
- Each branch panel is labelled with its number and Born weight, e.g. "Branch 3 of 6 · 32 %" ("3/6 · 32 %" on narrow panels).
- Results panel, Many Worlds only: "Branches: 6 per detection" (one per detector pixel) and "Worlds": the number after the detections followed so far (6, 36, 216, …; written as a power above a million).
- The status line says it in words ("This detection split the world into 6 branches, one per pixel. After 3 detections, each followed in one branch: 216 worlds.") and names branches by number instead of "S3". This replaces the unexplained "Depth · Worlds at this depth · Branches generated".

## 1.19 · 2026-12-13
Bugs and wrong text from the five-student review of 1.18, and Pablo's decisions of 13 Dec.
- The app opens in Orthodox, the first view on the switch.
- Switching views no longer resets the counts: all three views add to the same histogram.
- Share link carries the view, the energy and every setting the level shows (σ₀, pixels, branch choice; at Expert σy, displayed quantity, time in grid). It used to carry only the level.
- Many Worlds: while the branch grid is open, the distance scale and coordinate tool are hidden. The scale's overlay covered some branch panels and took their clicks, so a manual choice could get stuck.
- Restore default settings also resets the detector and hit colours.
- Phones: the header tabs show the short labels (Sim / Phys / Views) instead of both labels run together.
- Views tab, comparison table:
  - headings say Orthodox, Pilot Wave and Many Worlds;
  - the raw "\u03c6" escape is now φ̃;
  - "Why does the packet spread?" is corrected: the same spreading of ψ in all three views, branching only at the detector, and a classical ensemble with the same Δp spreads the same way;
  - a note points to the references in the Physics tab.
- Views text: the Pilot Wave entry no longer says "the ontology remains unambiguous"; it says what is drawn after detection.

## 1.18 · 2026-12-13
Orthodox click times (Pablo's decision of 13 Dec).
- Orthodox: the click time is drawn from the probability current through the front face of the detector window, J(t) = |ψ(x_f,t)|² v(x_f,t), instead of a per-step chance with an arbitrary rate of 1.2 fs⁻¹. For this free packet J ≥ 0 and integrates to 1; its times agree with the pilot-wave first crossings (tests: mean 77.74 vs 77.70 fs, spread 5.10 vs 5.10 fs). The pixel is still drawn from |ψ|² in the window at that time.
- Physics text: "How each view decides a click" describes the new rule; the drawn damping shows absorption only.
- Tests: 20 checks (adds ∫J dt = 1, J ≥ 0, and the two arrival-time comparisons).

## 1.17 · 2026-12-13
App Standard cleanup (audit of 13 Dec). No change to the simulation itself.
- Restore default settings button (back to Basic, default palette and opacity, plain address).
- The three views are one button each (shared controls 3.3, segmented), as in the other apps.
- Neutral names: the views text says Orthodox, Pilot Wave and Many Worlds; readouts say "Particle at" and "v particle" instead of "Bohm pos" and "vB"; the hits column is labelled "Hits"; the detector canvas explains D and Hits in its tooltip.
- Physics tab: removed a wrong claim that the detector damping acts back on the pilot-wave guidance. The damping changes only the size of ψ, not its phase, so the guidance velocity is unchanged (now a test). New section "How each view decides a click" states the rules the code uses.
- References (Crossref-checked): Bohm 1952; Holland 1993; Everett 1957; Muga et al. 2004 (complex absorbing potentials); Muga and Leavens 2000 (arrival time).
- Tests: tests/engine.test.mjs (16 checks: k, λ, velocities; packet width against σ₀√(1+τ²); guidance law against Im(∂ₓψ/ψ); damping leaves the guidance unchanged; 4000-particle ensemble follows σ(t); pixel weights).
- Removed unused development files (netlify.toml, template-layout-check.html, template-preview.html).

## 1.16 · 2026-11-29
- Physics tab, exact solution: τ = ħt/(2mσ₀²) and envelope exp(−(x − x̄)²/4σ(t)²), as the app computes and as the spreading formula above it already said (the text had τ = ħt/(mσ₀²) and 4σ₀σ(t)). Checked in the review: σ = 2.702 nm at 62.8 fs for σ₀ = 2 nm.

## 1.15 · 2026-11-29
- The share link carries the level (from the ten-student review of the levels).

## 1.14 · 2026-11-29
Levels of detail, as in N-Slits (shared level switch above Start; no other new control).
- Basic (first visit): the energy, the three views, Start/Reset and speed, and the Display tab.
- Standard: adds the packet width σ₀, the number of detector pixels and the Many-Worlds branch choice.
- Expert: adds the vertical spread σy, the displayed quantity (Re ψ, Im ψ, phase) and the Many-Worlds time in grid.
- A setting hidden by the level returns to its default (σ₀ = 2 nm, 6 pixels, random branch, σy = 11 nm, |ψ|², 1.5 s); the user's own value comes back when the level shows it again. The level is remembered.
- Header uses the breadcrumb navigation of the other apps.
- Physics, Physics and Views text unchanged.

## 1.13 · 2026-11-07
Thermal palette as the default wave palette. Earlier history is in the git log.
