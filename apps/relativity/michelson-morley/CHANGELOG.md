# Michelson–Morley: Two Accounts — changelog

## 0.2.7 (2026-12-02)
Framing decided by Pablo: Einstein's is the accepted view; the alternative can give deeper insight. Wording only; no change to the model or the numbers.
- Lorentz caption: "really shortened" → "shortened by its internal forces" ("really" implied the shortening is not real for Einstein). Einstein caption: shortening and slow clock "follow from the geometry of spacetime".
- Moving verdict: Einstein's reading also has the apparatus clock running slow in that frame. Both verdict: "just one frame among many" → "one frame among many".
- Einstein's Owes: the defence is now the standard one, spacetime geometry (Minkowski), not "the principles are the explanation". Physics tab: one paragraph on Minkowski's 1908 recasting; reference 7 added (Raum und Zeit, Phys. Z. 10, 104 (1909)).
- Lorentz's Owes cites Bell only; Brown is cited for the dynamical view without a true rest frame.
- Rationale: Einstein's route called the accepted one; Bell and Brown's claim of deeper explanation attributed to them, with the geometric reply.
- Physics tab, history: the account is Lorentz's as later authors reconstruct it; FitzGerald (1889) proposed a contraction of order v²/c², the exact factor came later with Larmor and Lorentz; the electromagnetic nature of the binding forces was Lorentz's supposition.
- Rationale, quantum parallel: an alternative can show what the accepted view leaves implicit; standard quantum mechanics has an open measurement problem that relativity lacks.

## 0.2.6 (2026-12-02)
After a ten-student simulated review of 0.2.5 (project doc 2026-12-02-michelson-morley-0.2.6-student-review). No change to the model or the numbers.
- Bug: at 0.05 c the clock question showed "2.00", "2.00", "2.01" and marked one "2.00" wrong. Answers now get as many decimals as needed to differ (2.000 / 2.003 / 2.005).
- Bug: after turning predictions off, "Run again" or Start kept the earlier answer ("You chose: together"). A run started from the setup or the verdict now carries no prediction; "Run again" asks the question again when predictions are on.
- Bug: reference numbers on the Physics tab did nothing (the list is on the Rationale tab). They now open the Rationale tab at that reference.
- Bug (phones, Both view, chart switched off): the 1887 verdict said "see the chart" when no chart was drawn. It now mentions the chart only when it is on screen.
- Canvas caption, Apparatus moving, at angles other than 0°/90°: "the moving arm is really shortened" → "lengths along the motion are really shortened" (the verdict was fixed in 0.2.5; the caption was missed).
- Chart legend: "solid: measured" → "solid: with contraction" (it is the relativistic prediction); 1887 view "curve: expected in 1887 · found: about zero". Axis labels at low speed no longer read "+0.00 / −0.00".
- 1887 verdict now says why one arm is late (out at c − v, back at c + v; the round trip along the motion takes longer than the slanted one across).
- 1887 live line says "time", not "apparatus clock", matching the panel and Results.
- Both view at tilted angles: the "arms look tilted" note no longer overlaps the speed arrow.
- Phones: the 1887 panel title is shortened so it is not clipped.
- Results: true minus sign in the delay.
- Physics tab: round-trip time at any angle, 2Lγ²√(1 − (v²/c²) sin²α)/c.
- Accessibility: keyboard focus moves into the story strip when it changes (it fell back to the top of the page); the running live line is no longer announced by screen readers at every step (the verdict still is); the Simulation/Physics/Rationale buttons report which is open; light-theme Results collapse button readable.
- References: Bell's essay cited as chapter of Speakable and Unspeakable in Quantum Mechanics, 2nd ed. (CUP, 2004), pp. 67–80, with its DOI; the 1976 journal printing, which could not be confirmed, is dropped. Einstein 1905 DOI added. Both checked against Crossref.

## 0.2.5 (2026-12-02)
Three wording errors found in the physics review of 0.2.4, all at rotation angles other than 0° and 90°. No change to the model or the numbers.
- Verdict, Apparatus moving: "The arm along the motion is … of its rest length" was said at every angle; when the apparatus is turned no arm lies along the motion. It now says "Lengths along the motion are … of their rest value" at those angles.
- Results row "Arm along the motion" renamed "Lengths along the motion" for the same reason.
- Clock question, feedback for the 2γ² choice: "the 1887 expectation for arm 1" is true only at 0°; now "for an arm that lies along the motion".
- Reference 2 (FitzGerald 1889): issue number and DOI added (checked against Crossref).

## 0.2.4 (2026-12-02)
Brought up to the App Standard after the audit of 2 December. No change to the model, the numbers or the text.
- "Restore default settings" button (shared) at the foot of the control panel: back to the 1887 view, 0.6 c, 0°, prediction on.
- Levels and a quiz are not added: the app has two sliders and a view switch, and asks for a prediction before each run already.

## 0.2.3 (2026-11-07)
- Rationale: "Interpretations of quantum mechanics" (was "formulations"); collapse models described as distinct theories with different predictions (philosopher's review of Bell's Spaceships 0.6.0). Home-page section text changed to match.

## 0.2.2 (2026-11-06)
After the second simulated-student review (project doc 2026-11-06-relativity-section-student-review).
- Fix: the 1887 view's speed hint no longer says moving lengths shorten.
- "Saw no shift" → "found far less than expected, consistent with none" (verdict, question, chart).
- Clocks: the 1887 view shows one time row ("Time (1887: clocks unaffected)"); the second row is "Time in the frame where it moves"; panel clock line says "(slow by 1/γ)"; γ = 1/√(1 − v²/c²) in the speed hint.
- Clock-question verdict explains each wrong answer (2γ: time in the moving frame, slowed by 1/γ; 2γ²: the 1887 number).
- Physics tab: path length and the observed bound quoted from the 1887 paper (2 × 10⁷ wavelengths; shift "certainly less than the twentieth part … probably less than the fortieth part" of the expected 0.4 fringe). DOIs added to the Michelson–Morley and Kennedy–Thorndike references.
- Layout: the markers note moved into the caption block (no overlap with the speed arrow, no clipping on phones); shorter setup in the relativistic views.

## 0.2.1 (2026-11-05)
- No "ether frame": the relativistic views are "Apparatus moving" and "Apparatus at rest" (and "Both"). "Ether" now appears only in the 1887 expectation and as Lorentz's name for his true rest frame. Old share links (view=ether / apparatus) still work.

## 0.2.0 (2026-11-05)
After a review by ten simulated students (project doc 2026-11-05-michelson-morley-student-review).
- Views are now frames, not accounts: 1887 expectation, Ether frame, Apparatus frame, Both frames. Lorentz and Einstein draw the same two pictures; each panel carries a Lorentz caption and an Einstein caption saying how each reads it. Opens on 1887; its verdict leads to Both frames.
- Apparatus frame: markers at rest in the ether frame stream past at v, contracted by 1/γ (Lorentz transformation of their worldlines), so the speed slider matters there too.
- One clock throughout: the clock carried by the apparatus. Ether-frame time shown as a second, labelled reading. Times defined as L/c in the setup; γ and 1/γ in the speed hint.
- Questions per view: 1887 asks which arm is late; the relativistic views ask what the apparatus clock reads at the return (2, 2γ, 2γ²). Verdict repeats the choice.
- Wording balanced: removed "nothing to explain", "conspires", "and with reason"; both Owes lines carry the defenders' reply; claims limited to special relativity.
- Physics tab: exact delay 2Lγ(γ − 1)/c with the small-v limit; references renumbered in order of citation; Einstein's account now says the moving-frame picture is the same as Lorentz's.
- Chart: axis title in L/c, ±values, larger text, dashed vs solid in addition to colour. Note on tilted arms at intermediate angles. Arm labels placed beyond the mirrors.
- Shared shell: the Purpose tooltip no longer opens when a section tab in the header is focused or hovered (it covered the Physics and Rationale pages in every app).
- Tests: 11 (adds ether markers in the apparatus frame and view aliases).


## 0.1.0 (2026-11-05)
- First version (draft, dev site only). Replaces Mark Hattarki's Michelson–Morley notebook, now in archive/notebooks/.
- Accounts: 1887 expectation (ether, no contraction), Lorentz (ether frame, contraction 1/γ, slow clocks), Einstein (apparatus frame, no ether), and Both (Lorentz and Einstein side by side on the apparatus clock).
- Controls: speed (exaggerated, 0.05–0.8 c), rotation 0–90°. Prediction prompt, live readout, verdict with next steps; Keeps / Adds / Owes for the two accounts.
- Delay-vs-rotation chart: the 1887 expectation and the flat line of the two accounts.
- Tests: `node apps/relativity/michelson-morley/tests/optics.test.mjs` (9 tests: closed-form 1887 times, zero at 45° and reversal at 90°, Lorentz 2γ at every angle, apparatus clock 2 L/c, Einstein 2 L/c, pulse speed and return point).
