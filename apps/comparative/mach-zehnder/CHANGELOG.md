# Atom Mach–Zehnder Interferometer — changelog

## 0.25.1 — 2026-12-13
Fixes from a three-student review of 0.25 (Kofi, Leila, Priya).
- Phones: the send buttons could not be tapped (the canvas lay on top of them). The phone stage is now stacked in normal flow: send buttons, counts, picture, caption.
- Phones, side-by-side view: the four answers no longer start mid-sentence inside the small quadrants; they are listed in full in the caption below the picture, which no longer overlaps the drawing.
- A shared link opened by a first-time visitor: the plain run comes first, the hint says the link's setup comes next, and the setup is then applied automatically.
- Many Worlds copies: weight and outcome tags stay readable on faded copies, shorten to fit narrow copies instead of running together, and are no longer clipped; detector names are left out of the tiny copies, whose tag names the detector.
- Canvas text: 12 px minimum everywhere.
- Physics: the Spontaneous Collapse paragraph now holds only the account and its open problem (two fitted constants, experimental limits); its modelling caveats moved to "How the app draws the accounts". Pilot Wave says what the account pays for its explanation, and "trajectories cannot cross" now says "with nothing in the arms". The caveats paragraph says that the computed pilot-wave crossing uses spreading packets while the drawn wave does not.

## 0.25 — 2026-12-13
Remaining student-panel problems from the 0.24 review, fixed before the production copy.
- With the second beam splitter removed, the answer (labels on the detector beams, the tuning line, the caption) stays hidden until a prediction is locked.
- One name for the joint panel: "Path × flag panel" in the canvas title, the Physics text, the Display label and the glossary.
- The four account paragraphs are now each the account's explanation and its open problem. The modelling caveats (idealized optics, ideal amplitudes, schematic drawing, the two-Gaussian pilot-wave crossing) moved into one paragraph, "How the app draws the accounts", that covers all four.
- Reference 7 now gives all ten authors and the title, checked against Crossref (doi 10.1103/93zb-lws3).
- Share links carry the setup (second beam splitter, upper-arm object, flag size and strength, side-by-side view, account) and the page opens at it.
- Side-by-side view: each quadrant keeps a clear band for its answer, so drawn labels no longer run into it; small canvas text raised to 12 px (11 px minimum on phones).
- Light theme: canvas text uses darker shades of the line colours (all labels at least 4.5:1).
- Phones: the detector counts are one line under the send buttons instead of a box over the upper arm.
- The prediction log names the buttons the student pressed.
- Shared: a 2 px focus ring on every control in qontic-controls (shared/qontic-controls.css v9).

## 0.24 — 2026-12-07

Fixes from a five-student review of 0.23 (project doc 2026-12-07-mach-zehnder-0.24-student-review). Detector statistics unchanged.
- Bug (introduced in 0.23): the References list sat in the Prediction log tab, so the reference numbers on the Physics tab led nowhere. It is now at the end of the Physics tab; Englert 1996 has its DOI.
- Bug: the bomb verdict quoted the generic option ("only D1 clicks") instead of the one chosen ("No atom is ever absorbed; all reach D1").
- Bug: switching the flag between microscopic and macroscopic while a batch was in flight added that batch to the new flag's counts. Every setup change now ends the atom in flight.
- Bug (partial flag): Many Worlds followed the "flag raised, D1" copy almost every time. It now follows the raised copies with their weights given the detector: P(raised | D1) = (1 − c)/2, P(raised | D2) = (1 + c)/2, so P(raised, D1) = P(raised, D2) = (1 − c²)/4 (new test). The pilot-wave row now holds the upper-arm atoms whose flag ended highest (it held those nearest "down"); its frequency is unchanged, and because in pilot wave the flag is a position, its detector correlation follows the model, not the branch labels.
- Pilot Wave, BS2 out: the detector labels said "upper beam heads here" at the detector that atoms from the lower arm reach; they now say which arm's atoms arrive there.
- All four side by side: the counts are given in the caption (the panel would cover a quarter).
- Visibility hint gives its statistical uncertainty (± with N atoms).
- Plain words in the shared explanation: the cancelling on the way to D2 is what keeps D2 dark; a path record stops it. Bomb: "interaction-free measurement" named.
- Fairness: each account states its open question (Orthodox: the measurement problem; Pilot Wave: quantum-equilibrium assumption, nonlocality, the empty wave; Many Worlds: why weights act as probabilities); two loaded Pilot Wave phrases reworded; the microscopic flag's size given one way ("about a dozen nucleons").
- Phones: the send buttons sit at the top of the picture, with the counts under them and the detectors in view; answer rows and confidence buttons 40 px.
- Accessibility: focus moves to "Send one atom" after Lock; counts have names (D1 count …); live text rewritten only when it changes; Simulation/Physics/Log tabs report which is open; confidence buttons named ("3: Somewhat sure"); collapse button reports its state; light-theme Restore button, Display labels and section titles readable.
- physics.js loaded once (waves.js asked for the old version).

## 0.23 — 2026-12-07

App Standard audit (item 5). No change to the physics or the display.
- "Restore default settings" (shared) at the foot of the control panel: reloads the plain address. The prediction log is kept (it is the student's record, cleared only with its own button).
- Physics tab: a References list. The five works cited by author and year (Elitzur and Vaidman 1993; Kwiat et al. 1995; Jacques et al. 2007; Manning et al. 2015; Marshman and Singh 2016) now have full references with DOIs, checked against Crossref, and numbered links; Englert 1996 and Zhang et al. 2025 listed too.
- Shared stylesheet v3.6 (light-theme focus ring).

## 0.22 — 2026-11-29

Fixes from a ten-student review of 0.21 (counts matched (1 + c)/2 for all ten).
- Verdict: with a partial flag, "Only D1 clicks" counts as right when no atom reached D2 in the run; slider minimum raised to 20% (below that D2 is practically dark).
- Symbol D renamed P ("path information", Englert's distinguishability) to avoid D1/D2; note under the slider explains c as an amplitude overlap and gives (1 + c)/2; V² + P² = 1 here, ≤ 1 in general. Hint shows the measured visibility (N₁ − N₂)/(N₁ + N₂) beside the prediction.
- Core tab: a line under "Which-way flag" points to the Advanced slider.
- Joint-state panel: "Flag raised" spot weighted by its branch; title "path × flag"; without BS2 "parts partly overlap; nothing recombines". Pilot-wave/Many-Worlds row for "flag clearly raised" now as frequent as that branch, (1 − c²)/2. Many-Worlds copies under 0.1% weight not drawn.
- Sending a new batch before the previous one lands no longer drops it (older bug).
- Macroscopic flag: slider shows 100% while disabled. Slider has aria-valuetext, a focus ring and a readable value in the light theme; Physics-tab links readable; "All accounts agree" line darker in the light theme.
- Physics tab: Statistics rows for the partial flag; "A partial record" rewritten (visibility defined, direction of the recoiling-slit trade-off, Bohr's reply). Glossary: Fringe visibility, Path information; qualifiers "completely different" where the text assumed a perfect flag. Many-Worlds text without BS2 corrected.
- Test for the flag-row frequency.
- From the fairness review: flag-size hint no longer claims the statistics never change, and the macroscopic flag's perfect record is labelled a modelling choice (Advanced note and Spontaneous Collapse text). Many Worlds gives its own answer in the side-by-side view with a partial flag. The per-atom Pilot Wave answer says whether both parts of the wave or practically one were present at the flag's actual position.

## 0.21 — 2026-11-28

Partial which-way flag (Advanced → "How well the flag records the path", record strength D; default 100% = the previous perfect flag, so nothing changes unless it is moved). The flag's states overlap by c = √(1 − D²); branches "flag clearly raised" (upper arm) and "flag looks down" (both arms, amplitudes c and 1, still interfering); P(D1) = (1 + c)/2 with BS2, 1/2 without; V² + D² = 1 (Englert 1996). Pilot wave: a second hidden number fixes the flag's starting position; the outcome rule reduces to the old ones at D = 1 and D → 0 (tests/partial-flag.test.mjs). Wave field, configuration-space panel, Many-Worlds copies and weights, captions and explanations (new keys in-partial/out-partial) follow. Prediction option "Both detectors, but D1 more often than D2" appears only with a partial flag. Logged setups gain flagRecord only when partial. Hidden in the textbook arm; inactive for a macroscopic flag. Physics tab: "A partial record", linking to Einstein's recoiling slit (Zhang et al., PRL 2025).

## 0.20 — 2026-11-27
- "Send 200 atoms": the counts, the verdict and the explanation now appear when the animated atom reaches the detectors, not at the click (Pablo: the result showed in the table before the particles arrived). If the setup is changed or Reset is pressed before the arrival, that batch is not counted.

## 0.19 — 2026-11-27
Compact control panel (Pablo: too much empty space between controls; the panel needed scrolling).
- Smaller gaps between the control groups, the prediction form and the hints; slightly lower buttons.
- The "Controls" heading is hidden (kept for screen readers).
- The reason box is one line, with "Why? One sentence" as its placeholder instead of a separate label.
- The verdict and the explanation moved from the bottom of the control panel to a box under the canvas (on a phone: after the controls, as before).
- The tuning note under the second beam splitter is hidden in the panel; the canvas label and caption say the same.
- No change to physics, wording of the questions, or logging.

## 0.18 — 2026-11-06
Study arms and options for the four-arm pilot.
- `?arm=textbook`: orthodox with collapse at any measurement (the flag counts as one) and no decoherence; no configuration-space panel; textbook explanations and Physics paragraph.
- `?arm=pilot-wave`: orthodox and pilot wave only; no "all four" view.
- `?agree=1`: after the verdict, one line on what all accounts agree on beyond the counts (worded without "accounts" in one-account arms).
- `?explain=1`: after the verdict, students write an explanation (in two accounts, or twice in their own words in one-account arms); saved as an `explain` event.

## 0.17 — 2026-11-06
Study logging, from the simulated-student pilot.
- `?pid=<id>` writes a participant id into every prediction entry and event.
- New event log (`qontic-mz-events-v1`): page load (with starting account), account switches, display mode (one account / all four), setup changes, atoms sent. Copy and Download now export `{participant, predictions, events}`.
- `?start=random` (or an account name) sets the account shown first in the all-accounts arm, so the orthodox account is not always first.
- The first run (splitter in, nothing in the arms) is remembered across reloads; Clear log resets it.

## 0.16 — 2026-11-06
- The which-way marker is now a which-way flag, with states "flag raised" (upper arm) and "flag down" (lower arm), replacing "untouched/marked" ("marker marked" read badly). Internal key stays `marker`, so logs and URLs are unchanged.

## 0.15.1 — 2026-11-06
- State labels shortened to "untouched" / "marked" ("marker marked" read badly); prose reworded ("the upper part leaves the marker marked").

## 0.15 — 2026-11-06
- Marker states renamed: "marker untouched" (lower arm) and "marker marked" (upper arm), replacing "ready" and "flipped". "Flipped" suggested a phase flip; the marker removes the interference, it does not shift it.

## 0.14 — 2026-11-05
Fixes from a ten-student review (eight on the full app, two on `?arm=orthodox`).
- First run (beam splitter in, nothing in the arms) counts as soon as atoms are sent, so changing the setup while the first atom flies no longer locks the app. Until it is done, other setups show no prediction form, only a plain instruction. The word "calibration" is gone.
- The explanation and the "All accounts agree" line appear only with the verdict (100 atoms); one atom no longer gives the answer away.
- Prediction log: an entry is written when the prediction is locked and completed at the verdict, so Reset can no longer erase a first guess. New fields: session, attempt, lockedAt, resultAt, account and display (one account or all four) at lock and at result. Result column reads "Matched" / "Did not match" / "No result".
- "Send 200 atoms" sends exactly 200 (it counted 201).
- With the second beam splitter removed, detector labels read "upper/lower beam heads here" (the wave), not "from upper/lower arm", which contradicted pilot wave. Bright/dark port labels only with nothing in the arms; with a marker or bomb the splitter label reads "tuned: D2 dark with nothing in the arms".
- Light theme: Physics and Prediction log tabs readable.
- Many worlds: a split cross-fades instead of sliding copies across each other. Collapse labels near the detectors no longer run off the edge.

## 0.13 — 2026-11-05
Back to a fixed phase: the interferometer is always tuned so that, with nothing in the arms, every atom reaches D1 and D2 stays dark. 0.9, 0.11 and 0.12 (phase as a control) are withdrawn; 0.10 (decoherence, `?arm=orthodox`) is kept.
- The phase controls are gone, including the Advanced slider.
- Behaviour as in 0.8: a first run with nothing in the arms shows the tuning before the other setups.
- Kept fixes: hidden elements stay hidden (the prediction form no longer shows during the first run); verdicts no longer lower-case D1 and D2.

## 0.10 — 2026-11-05
Orthodox account with decoherence, and a comparison-arm configuration for the IUSE study design.
- Orthodox explanations and compare answers give the decoherence account: the marker or bomb becomes entangled with the path, parts tied to different states cannot interfere, and collapse (the postulate) still picks the outcome.
- Orthodox in-flight tag after the marker: "interference lost (decoherence), no collapse yet".
- Orthodox panel titled "Joint state", with "different marker states: no interference" where the parts fail to meet.
- Glossary: Decoherence added; configuration space described for all accounts.
- `?arm=orthodox` shows only the orthodox account: no interpretation switch, no side-by-side view, other accounts hidden on the Physics tab and in the glossary. The prediction log records the arm.

## 0.9, 0.11, 0.12 — 2026-11-05 (withdrawn in 0.13)
Phase between the arms as a main control, with presets as prediction items; then a locked first step; then no first step. Withdrawn: the logic became confusing.

## 0.8 — 2026-11-05
Fixes from a ten-persona design walkthrough.
- Calibration run first (beam splitter in, nothing in the arms): no prediction, and the tuning labels appear only after it.
- Setup 4 (beam splitter removed, marker) has its own question: "Does the marker change which detector clicks?"
- Spontaneous-collapse answers update as collapse happens; collapse times are consistent (3.6 or 3.2 million years; about 100 ns).
- Orthodox and spontaneous collapse are visibly different: an in-flight tag ("no measurement yet" or the collapse clock) and different collapse labels.
- Pilot wave: on-diagram notes on turning back versus going straight; arm-to-detector labels when the beam splitter is removed; caption on the crossing fringes; symmetry caveat on the Physics tab.
- Many worlds: detector labels inside the copies, a faster split, "no record, no split" wording.
- Colour legend, glossary of terms, clearer bomb options and question, neutral reasoning placeholder.

## 0.7 — 2026-11-05
- Many worlds uses the same text and the same tile labels (weight · record · detector) in the single view and the side-by-side view.

## 0.6 — 2026-11-05
- Stop freezes the atom mid-flight; Start continues it. Sending atoms switches the button to Stop.

## 0.5 — 2026-11-05
- The tuning is explicit: "tuned: D2 dark" at the second beam splitter, bright and dark port labels, and a sentence under the beam-splitter control.
- Prediction answers and detector counts match the setup: bomb answers and the bomb counter appear only with a bomb.

## 0.4 — 2026-11-05
- Many worlds: each record splits the apparatus into weighted copies (as in the analytical double slit), then the view follows the copy you are in.
- Spontaneous collapse: collapse clock with the GRW rate, and a visible collapse when the wave reaches a macroscopic object.
- Orthodox: the collapse postulate is marked where it is applied.

## 0.3 — 2026-11-05
- Wave drawn as Gaussian packets with carrier waves: real interference fringes where parts of one branch overlap, none across branches.
- Compare mode: all four accounts side by side for the same atom, each answering the setup's key question.
- Phase between the arms (Advanced); prediction mode applies only at the tuned phase.
- The wave continues to the detectors after an absorption in another branch.

## 0.2 — 2026-11-05
- The chosen prediction stays highlighted after it is locked.

## 0.1 — 2026-11-05
- First prototype on the shared Q-Ontic template.
- Setups: second beam splitter in or removed; nothing, a which-way marker, or a bomb in the upper arm.
- Four accounts: orthodox, pilot wave, many worlds, spontaneous collapse.
- Prediction mode: answer, confidence and reason locked before a setup can run; verdict after 100 atoms; local prediction log with JSON copy and download.
- Pilot-wave trajectories through the crossing (second beam splitter removed) computed from the guiding equation for two freely evolving Gaussian packets.
- Configuration-space panel showing whether the two parts of the wave can overlap at the second beam splitter.
