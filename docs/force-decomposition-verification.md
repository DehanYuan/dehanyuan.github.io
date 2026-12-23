# Force decomposition of vortex — Human Verification Checklist

The supplied 12-page PDF is the sole scientific source for this presentation. Page numbers below refer to PDF/printed pages, which coincide. Text extraction was cross-checked against rendered pages; numerical chart data were transcribed from printed labels, not digitized from curves. This file contains metadata and verification notes, not the source article or CV.

## 1. Original files and privacy

- [ ] Uploaded originals remain unchanged in the workspace above the repository. Archive copies were hash-checked against them.
- [ ] CV archive: `private_inputs/cv/CV.pdf`. It is intentionally not downloadable.
- [ ] Paper archive: `papers_raw/force-decomposition-of-vortex/source.pdf`.
- [ ] Extracted text: `papers_raw/force-decomposition-of-vortex/extracted/paper.txt`, plus per-page text.
- [ ] Reference images: `papers_raw/force-decomposition-of-vortex/extracted/ref_pages/page-01.png` through `page-12.png`, rendered at 200 DPI.
- [ ] Crop-coordinate manifest: `papers_raw/force-decomposition-of-vortex/extracted/crop-manifest.json`. Public crops were rendered at 300 DPI and encoded as WebP at quality 92.
- [ ] Source integrity records: `private_inputs/source-manifest.json`; hashes and original local paths remain private.
- [ ] Both private directories are Git-ignored. No PDF, full-page render, source text or private directory may appear in `public/` or `dist/`.

## 2. Title, authors and publication

Verify against PDF p. 1, including the capitalization of **LinLin**:

- [ ] Title: **Force decomposition of vortex–plate interaction via dynamic mode decomposition**.
- [ ] Author 1: **Dehan Yuan**.
- [ ] Author 2: **LinLin Kang**.
- [ ] Author 3: **Guangmin Dai**.
- [ ] Author 4: **Mingming Ge**.
- [ ] Author 5: **Dixia Fan**.
- [ ] Venue: **Ocean Engineering**; article type: **Research paper**; publication status: **Published**.
- [ ] Volume **315**; publication year **2025**; article identifier **119757**.
- [ ] Available online: **21 November 2024**. This is not the volume/issue year.
- [ ] DOI: **10.1016/j.oceaneng.2024.119757**.
- [ ] Paper button uses the DOI from the supplied PDF, not a fabricated open-access PDF URL.
- [ ] BibTeX author order is identical; `pages = {119757}` carries the article identifier, not an invented page range. No issue number is added.
- [ ] No author email or corresponding-author claim is added to this project page. The existing site's contact address is unchanged.

## 3. Every displayed equation and sign

All three numbered formulas were visually checked on PDF p. 4. Bold quantities are vectors. Their LaTeX lives in the data file; KaTeX renders both visual HTML and accessible MathML.

### Equation (13)

```tex
\boldsymbol{F}(t)=-\int_V\boldsymbol{x}\times\left[\frac{\mathrm{d}\boldsymbol{\omega}}{\mathrm{d}t}-\mu\nabla^2\boldsymbol{\omega}\right]\mathrm{d}V
```

- [ ] The **outer minus** precedes the integral.
- [ ] Integration domain is **V**; measure is **dV**.
- [ ] Cross product is **x × [ … ]**, in this order.
- [ ] First bracket term is the **material** derivative `dω/dt`, not `∂ω/∂t`.
- [ ] The **inner minus** precedes `μ∇²ω`.
- [ ] Laplacian exponent is **2**. There is no modal subscript in (13).
- [ ] No density coefficient or `1/2` factor is inserted into the printed expression.

### Equation (14)

```tex
\boldsymbol{\omega}(\boldsymbol{x},t)=\sum_i\boldsymbol{\omega}_i(\boldsymbol{x},t)
```

- [ ] Summation index is **i**, with no invented range.
- [ ] Right-hand vorticity has subscript **i**; left-hand vorticity does not.
- [ ] Both fields have arguments **(x,t)** and the equality sign is retained.

### Equation (15)

```tex
\boldsymbol{F}_i(t)=-\int_V\boldsymbol{x}\times\left[\frac{\mathrm{d}\boldsymbol{\omega}_i}{\mathrm{d}t}-\mu\nabla^2\boldsymbol{\omega}_i\right]\mathrm{d}V
```

- [ ] Force and both occurrences of vorticity have modal subscript **i**.
- [ ] Outer minus, inner minus, cross-product order, domain **V**, measure **dV**, and Laplacian exponent **2** match (13).
- [ ] The position vector **x** is not indexed.

### Unnumbered definitions and selectable fragments

- [ ] `d/dt = ∂/∂t + u · ∇` — below Eq. (11), p. 4. The advective term has a **plus** sign and a **dot** product.
- [ ] `f* = f/f_c` — §4.2, p. 6. Star is a superscript; **c** is the flapping-frequency subscript.
- [ ] Evolution selector: `dω_i/dt`.
- [ ] Viscous selector: `−μ∇²ω_i`, including the **inner minus**.
- [ ] Domain selector: `−∫_V x×(·) dV`, an explanatory fragment of (15), not an additional physical equation.
- [ ] Text definitions `V = V_bf ∪ V_f`, bounded by `Σ`, follow p. 4. The diagram is schematic, not a geometric reconstruction of the numerical mesh.
- [ ] `F_x < 0` means thrust; `F_x > 0` means drag. Mean and minimum instantaneous force are different quantities.

**Author check needed:** Eq. (11) prints `μ/ρ`, Eq. (12) contains `ρf`, while Eqs. (13)/(15) print the expressions above without an added density factor. Eq. (16) uses `ρ ω`. The webpage retains the printed formulas and does not resolve this convention or implement them as a numerical solver.

## 4. Complete numerical chart transcription

Source: **Figure 5, PDF p. 5**. Phase has unit **degrees**. The figure labels the force as **Fₓ** but does not print an explicit SI unit or force-coefficient definition on its axes; the webpage therefore preserves its scale without adding N or an inferred normalization.

| ψ (deg.) | Minimum Fₓ | Mean Fₓ |
| -------: | ---------: | ------: |
|        0 |      −4.04 |    0.27 |
|       45 |     −10.34 |   −2.54 |
|       90 |     −12.72 |   −3.04 |
|      125 |      −10.7 |   −1.87 |
|      150 |      −8.21 |   −0.85 |
|      180 |      −5.13 |    0.51 |
|      225 |       0.19 |    3.11 |
|      270 |       3.24 |    4.64 |
|      315 |       1.54 |    4.07 |
|      360 |      −4.04 |    0.27 |

- [ ] Verify all **20 force values** and **10 phase labels** against the black/bar labels and green mean labels in Fig. 5.
- [ ] Preserve **125°**, rather than replacing it with a regular-grid angle such as 135°.
- [ ] Preserve the 360° entry as printed, even though it repeats 0°.
- [ ] At 90°, the headline **−3.04** is the mean; **−12.72** is the minimum instantaneous value. The page does not flip their signs to present positive thrust magnitudes.
- [ ] At 225°, **0.19** is the plotted **minimum Fₓ**. The p. 4 prose calls it “maximum instantaneous drag”; the page uses the figure's minimum-value label and does not repeat that contradictory characterization.
- [ ] Lines in the interactive chart are straight visual connections, not inferred observations between phases.
- [ ] Plot grid ticks **−15, −10, −5, 0, 5** are UI scale ticks, not extra measured values.

## 5. Other displayed quantitative statements

| Display                      | Meaning and unit                                                                                    | Source                             |
| ---------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------- |
| 19 modes → 58.98%            | Reported flow-field reconstruction energy share                                                     | Fig. 12(a), p. 7; §4.2, p. 6       |
| 50 modes → 96.97%            | Reported flow-field reconstruction energy share; also a headline card                               | Fig. 12(b), p. 7; §4.2, p. 6       |
| All modes → 99.76%           | Reported reconstruction energy share; no invented total mode count                                  | Fig. 12(c), p. 7                   |
| f* = 0, 1                    | Dominant contributions to time-averaged force, not a claim of complete instantaneous reconstruction | §4.3, p. 9; conclusions, p. 11     |
| f* > 1                       | Can matter to instantaneous force despite near-zero mean contributions                              | §4.3, p. 9; conclusions, p. 11     |
| 90° / 270°                   | Cases associated with maximum mean thrust / maximum mean drag                                       | §4.3, p. 9                         |
| 0°, 90°, 180°, 270°          | Four original case figures; each uses its own minimum-force moment                                  | Figs. 7–10, p. 6; discussion, p. 5 |
| x ∈ [6, 25], y ∈ [−3.5, 3.5] | Analysis-domain bounds in the original coordinate notation; no SI length unit added                 | Fig. 3 caption, p. 4               |

- [ ] Do not call **96.97%** “force-prediction accuracy”. It is an energy share.
- [ ] The reconstruction montage labels **19 Modes**, **50 Modes**, **All Modes**, **Origin** remain intact.
- [ ] Animation transient numbers are count-up transitions to the reported values; they are not additional observations.
- [ ] Section numbers, equation numbers, figure numbers, page numbers, image pixel dimensions and dates are identifiers/UI metadata, not physical measurements.

## 6. Published image inventory and visual labels

All seven files below are under `public/projects/force-decomposition-of-vortex/`. The same files are copied into `dist/` by Astro; no source PDF or full-page screenshot is public. Original scientific colors are retained rather than recolored to the site palette.

| File                      | Original source | Pixel dimensions | Displayed use                         |
| ------------------------- | --------------- | ---------------- | ------------------------------------- |
| `cover-flow.webp`         | Fig. 3, p. 4    | 1830 × 630       | Hero and homepage animation fallback  |
| `phase-force-source.webp` | Fig. 5, p. 5    | 1050 × 840       | Expandable chart source and lightbox  |
| `case-phase-0.webp`       | Fig. 7, p. 6    | 1050 × 960       | 0° case tab                           |
| `case-phase-90.webp`      | Fig. 8, p. 6    | 1050 × 960       | 90° case tab                          |
| `case-phase-180.webp`     | Fig. 9, p. 6    | 1050 × 990       | 180° case tab                         |
| `case-phase-270.webp`     | Fig. 10, p. 6   | 1050 × 960       | 270° case tab                         |
| `reconstruction.webp`     | Fig. 12, p. 7   | 1770 × 615       | Reconstruction narrative and lightbox |

Check these preserved axes, color scales and panel labels as well:

- [ ] **Fig. 3:** x ticks 0, 5, 10, 15, 20, 25, 30; y ticks −4, −2, 0, 2, 4; vorticity colorbar endpoints −0.1 and 0.1; `Front plate`, `Rear plate`, `analysis domain`, `Σ`, `V_f`.
- [ ] **Fig. 5:** phase labels match the chart table; Fₓ ticks −12 through 4 in steps of 2; colorbar ticks −12 through 2 in steps of 2. All bar and mean labels match section 4.
- [ ] **Figs. 7–10:** panel (a) pressure colorbar −0.001 to 0.001; (b) vorticity −0.1 to 0.1; (c) local-vorticity colorbar −0.1 to 0.1 with velocity arrows; (d) force-contribution colorbar −0.1 to 0.1 in Fig. 7, and −0.01 to 0.01 in Figs. 8–10.
- [ ] **Figs. 7–10:** all (a), (b), (c), (d) labels are visible. Panel (c)'s original arrows overlap some colorbar markings; this overlap is in the PDF, not introduced by extraction.
- [ ] **Fig. 12:** x ticks 0, 10, 20, 30; y ticks 0, 5, 10; colorbar −0.1, 0, 0.1; percentages and mode labels match section 5.
- [ ] Retain each panel's own color scale. Do not imply that colors across different quantities share a physical unit or normalization.

The cropped figures were visually inspected against their page renders. No selected formula or figure requires mandatory manual replacement due to unreadable extraction. Optional author-exported vector/high-resolution versions of **p. 6 Figs. 7–10** would improve the densest arrow/scale details; do not guess any obscured glyphs.

## 7. Explanatory content versus original results

- [ ] The Equation Term Explorer's native SVG is labeled **Interactive schematic** in its corner.
- [ ] It highlights domain, evolution or viscosity notation, without calculated force magnitudes, interpolated experimental traces, or CFD claims.
- [ ] The chart is original-result data transcribed from Fig. 5, not a conceptual waveform.
- [ ] Case images and reconstruction panels are cropped original figures, not generated simulations.
- [ ] The overview identifies the two-dimensional tandem flexible-plate model. The separate Scope & Source Notes section was removed at the author's request; detailed verification notes remain in this document.
- [ ] No raw CSV or complete force time series was supplied. PDF p. 12 says data will be made available on request.

## 8. TODOs and ambiguities requiring author review

- [ ] **TODO — coefficient convention:** confirm the density/viscosity convention across Eqs. (11)–(16) before numerical reuse. The printed Eqs. (13)–(15) are preserved.
- [ ] **TODO — p. 8 energy/mode counts:** Fig. 14 caption pairs 9 and 15 modes with 70% and 78.3%; the prose refers to 13 modes and then adding 3. These are not silently reconciled or used as fixed highlight cards. The independent Fig. 12 values are used instead.
- [ ] **TODO — force scale:** obtain an explicit normalization/unit statement before adding a physical unit or force-coefficient label to the rebuilt chart.
- [ ] **Optional TODO — code:** no public repository URL is supplied by the PDF. `codeUrl` is omitted and no Code button is rendered. Add only a confirmed public repository later.
- [ ] **Optional TODO — open-access manuscript:** no separately authorized public manuscript URL is supplied. The existing DOI button is sufficient; do not publish the uploaded source PDF.
- [ ] No DOI, author, venue, volume, article-identifier or year field is missing. Do not introduce fake placeholder bibliographic fields.
- [ ] Existing personal-profile and sample-project TODOs remain outside this paper's scientific content. CV content was not used to update the public profile.

## 9. Implementation file inventory

Modified:

- `AGENTS.md`: paper provenance/privacy rules.
- `README.md`: current private-CV workflow, source data and validation instructions.
- `package.json`, `package-lock.json`: KaTeX/types and build verification.
- `src/data/projects.ts`: typed real-paper data and homepage registration.
- `src/pages/projects/[slug].astro`: selects real-paper versus sample layout.
- `src/components/PaperInteractions.tsx`: explicitly uses sample-only metric/comparison types.
- `src/components/Projects.tsx` and `src/styles/global.css`: register/style the paper-specific animated homepage preview.

Added:

- `src/components/paper/ForceDecompositionPaper.astro`: real-paper layout, source notes and reading progress.
- `src/components/paper/SamplePaper.astro`: extracted existing layout, preserving all three example routes.
- `src/components/paper/Math.tsx`: local KaTeX rendering.
- `src/components/paper/TandemPlatePreview.tsx`: qualitative animated homepage entry.
- `src/components/paper/EquationExplorer.tsx`: equation term selection and labeled schematic.
- `src/components/paper/PhaseForceChart.tsx`: published-data chart, legend controls and exact table.
- `src/components/paper/CaseExplorer.tsx`: accessible four-case tabs.
- `src/components/paper/FigureLightbox.tsx`: native dialog, keyboard close and focus restoration.
- `src/components/paper/Highlights.tsx`: sourced quantitative/theoretical findings.
- `src/styles/paper.css`: responsive paper-specific styles.
- `scripts/verify-site.mjs`: public/output privacy and link/font/anchor verification.
- This checklist and the seven public crops listed above.

`.gitignore` already covered both private directories and required no edit. `src/data/profile.ts`, the deployment workflow, and `astro.config.mjs` were not changed by this task.

## 10. Implementation validation results (2026-12-23)

- `npm run build`: passed; 0 TypeScript/Astro errors, 0 warnings, 0 hints; 6 static pages generated.
- `npm run check:site`: passed; 241 local links, anchors, styles and font assets checked. No PDF, private directory or extraction intermediate exists in `public/` or `dist/`.
- Privacy negative test: a temporary synthetic PDF signature in a `.bin` file was correctly rejected; the fixture was removed immediately.
- Both uploaded originals and archive copies still match the privately recorded SHA-256 values. No raw/private input is Git-tracked.
- DOI request: HTTP 200 after redirect to `https://linkinghub.elsevier.com/retrieve/pii/S0029801824030956`. This verifies the DOI route, not open-access entitlement to the article.
- Chrome: all 20 force values checked against an independent transcription of Figure 5; author order and publication dates checked; local KaTeX font requests loaded with no missing resources or browser exceptions.
- Chrome: homepage category filter/entry; equation selections; series toggles including the all-hidden state; exact data table; case tabs via mouse and arrow keys; lightbox focus trapping, Escape/Close and focus restoration; BibTeX copy all passed.
- Chrome: homepage and four project routes passed viewport overflow checks at 375, 768 and 1440 pixels; dialog opening was also checked at all three widths.
- Reduced-motion mode: native scroll behavior is static, no running page animations after equation selection, existing three research diagrams enter reduced state. Paper content and the exact source table remain present without JavaScript.
- All seven public figure crops were visually reviewed. Fig. 5's right-side labels and Fig. 9's bottom panel labels were given sufficient crop margins before final verification.

The unchecked boxes above are intentionally left for the author's independent human review; these automated checks do not replace scientific sign-off.

## 11. Animated homepage entry — source and interpretation

- [ ] The preview shows **two tandem flexible plates in a left-to-right uniform flow**, with fixed horizontal leading-edge locations and prescribed vertical heave: **Figure 1 and Equation (1), PDF p. 2**, visually rechecked before implementation.
- [ ] Leading-edge phase convention is **y₁ = h₁ cos(2πf_c t)** and **y₂ = h₂ cos(2πf_c t − ψ)**. Canvas coordinates reverse the vertical sign because screen y increases downward.
- [ ] Selected phase lag **ψ = 90°** is an actual paper case, discussed on pp. 5–6. Heave amplitude ratio **A = 0.5** is the setting printed on p. 3.
- [ ] The plate centerlines preserve drawing arc length and have a horizontal tangent at the driven leading edge. Their flexural shapes are **kinematic illustrations**, not the structural solver's displacement output.
- [ ] The alternating, advecting wake packets, their deformation near the rear plate, and their overlapping wakes are **qualitative glyphs**. They do not reconstruct original flow-field samples or predict forces.
- [ ] No gap ratio, circulation, numerical force, calibrated vorticity colorbar, or physical flapping frequency is inferred. Drawing coordinates and playback duration are presentation parameters.
- [ ] The homepage preview’s bottom category/year and conceptual-illustration labels were removed at the author’s request. Its accessible description and this source record retain the qualitative interpretation; it is not CFD output.
- [ ] Original Fig. 3 remains the static fallback and the paper page’s hero. No new paper raster crop or raw material is published for this animation.
- [ ] Offscreen/hidden-tab pause and a meaningful reduced-motion snapshot use the existing shared animation clock. Filtering the card out unmounts and cleans up that clock.
