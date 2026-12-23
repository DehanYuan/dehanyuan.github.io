# Tandem plate force methods — Human Verification Checklist

Route: `/projects/tandem-plate-force-methods/`. The original PDF remains unchanged and private. The 15-page supplied source’s integrity hash is recorded only in the ignored private source manifest. The original and archived copy match.

## Metadata to verify against PDF page 1

- [ ] Full title: Evaluation of calculation methods for time-averaged hydrodynamic forces on tandem flapping flexible plates: Velocity–pressure integration versus vorticity-based formulations
- [ ] Author order and affiliation markers: Dehan Yuanᵇ; LinLin Kangᵃ*; Weicheng Cuiᵇ; Dixia Fanᵇ*. The asterisk identifies corresponding authors.
- [ ] a: Hangzhou International Innovation Institute, Beihang University, Hangzhou, China. b: Key Laboratory of Coastal Environment and Resources of Zhejiang Province, School of Engineering, Westlake University, Hangzhou, China. Postcodes are omitted from the compact web affiliation line.
- [ ] Published: Journal of Fluids and Structures · Vol. 140 (2026) 104450; online 6 November 2025. Publication/BibTeX year is **2026**.
- [ ] Official DOI is **10.1016/j.jfluidstructs.2025.104450**. Its year segment remains **2025**, not 2026.
- [ ] BibTeX: journal Journal of Fluids and Structures, volume 140, article/page 104450, ISSN 0889-9746, publisher Elsevier. Authors follow the same order.

## Every rendered equation

All equations below were checked against the 250-DPI rendered source pages, rather than text extraction alone. Vector typeface, signs, subscripts, domains and mean bars are retained. Math layout can scroll within a narrow panel. Repeated Eq. (8)/(13) in the arena/advisor have identical data.

### Eq. (1) — PDF p. 2

- [ ] Prescribed heave; the rear-plate phase uses a plus sign in this paper.

```tex
y_1(t)=A\cos(2\pi ft),\qquad y_2(t)=A\cos(2\pi ft+\psi)
```

### Eq. (2) — PDF p. 2

- [ ] Incompressible-flow momentum equation.

```tex
\frac{\partial\boldsymbol{u}}{\partial t}+\boldsymbol{u}\cdot\nabla\boldsymbol{u}=-\frac{1}{\rho}\nabla p+\frac{\mu}{\rho}\nabla^2\boldsymbol{u}+\boldsymbol{f}
```

### Eq. (3) — PDF p. 3

- [ ] Incompressibility.

```tex
\nabla\cdot\boldsymbol{u}=0
```

### Eq. (4) — PDF p. 3

- [ ] Flexible-plate structural equation.

```tex
\rho_l\frac{\partial^2\boldsymbol{X}}{\partial t^2}-\frac{\partial}{\partial s}\left[Eh\left(1-\left|\frac{\partial\boldsymbol{X}}{\partial s}\right|^{-1}\right)\frac{\partial\boldsymbol{X}}{\partial s}\right]+EI\frac{\partial^4\boldsymbol{X}}{\partial s^4}=\boldsymbol{F}_s
```

### Eq. (5) — PDF p. 3

- [ ] Control-volume force balance and equivalent perturbation form.

```tex
\begin{aligned}\boldsymbol{F}&=-\frac{\partial}{\partial t}\int_V\rho\boldsymbol{u}\,\mathrm{d}V+\int_\Sigma(-p\boldsymbol{n}+\mu\boldsymbol{\omega}\times\boldsymbol{n}-\rho\boldsymbol{u}\boldsymbol{u}\cdot\boldsymbol{n})\,\mathrm{d}S\\&=-\frac{\partial}{\partial t}\int_V\rho\boldsymbol{u}\,\mathrm{d}V+\int_\Sigma[-(p-p_\infty)\boldsymbol{n}+\mu\boldsymbol{\omega}\times\boldsymbol{n}-\rho(\boldsymbol{u}-\boldsymbol{U})\boldsymbol{u}\cdot\boldsymbol{n}]\,\mathrm{d}S\end{aligned}
```

### Eq. (6) — PDF p. 3

- [ ] The stated high-Reynolds-number simplification; v = u − U is the disturbed velocity.

```tex
\boldsymbol{F}=-\frac{\partial}{\partial t}\int_V\rho\boldsymbol{u}\,\mathrm{d}V+\int_\Sigma[-(p-p_\infty)\boldsymbol{n}-\rho\boldsymbol{v}\boldsymbol{u}\cdot\boldsymbol{n}]\,\mathrm{d}S
```

### Eq. (7) — PDF p. 3

- [ ] Horizontal force under the stated far-boundary assumptions.

```tex
F_x=-\frac{\partial}{\partial t}\int_V\rho u\,\mathrm{d}V-\int_{S_1}\frac{\partial\phi}{\partial t}\,\mathrm{d}S+\int_W[-(p-p_\infty)-\rho u'u]\,\mathrm{d}S
```

### Eq. (8) — PDF p. 3

- [ ] VP wake-section form: pressure and velocity-product perturbations are both retained.

```tex
\overline{F}_x=\int_W[-\overline{(p-p_\infty)}-\overline{\rho u'u}]\,\mathrm{d}S
```

### Eq. (9) — PDF p. 4

- [ ] Periodic full-boundary velocity–pressure force balance.

```tex
\overline{\boldsymbol{F}}=\frac{1}{T}\int_0^T\left[\int_\Sigma(-p\boldsymbol{n}+\mu\boldsymbol{\omega}\times\boldsymbol{n}-\rho\boldsymbol{u}\boldsymbol{u}\cdot\boldsymbol{n})\,\mathrm{d}S\right]\mathrm{d}t
```

### Eq. (10) — PDF p. 4

- [ ] Momentum-flux identity used in the vortical formulation.

```tex
\int_\Sigma\rho\boldsymbol{u}\boldsymbol{u}\cdot\boldsymbol{n}\,\mathrm{d}S=\int_V\rho\boldsymbol{\omega}\times\boldsymbol{u}\,\mathrm{d}V+\int_V\nabla\left(\frac{1}{2}\rho|\boldsymbol{u}|^2\right)\mathrm{d}V
```

### Eq. (11) — PDF p. 4

- [ ] VF form with a total-pressure boundary term; this equation is not pressure-free.

```tex
\overline{\boldsymbol{F}}=-\int_V\overline{\rho\boldsymbol{\omega}\times\boldsymbol{u}}\,\mathrm{d}V-\int_\Sigma\overline{P}\boldsymbol{n}\,\mathrm{d}S+\int_\Sigma\mu\overline{\boldsymbol{\omega}}\times\boldsymbol{n}\,\mathrm{d}S
```

### Eq. (12) — PDF p. 4

- [ ] Periodic-average replacement of the total-pressure boundary integral.

```tex
\int_\Sigma\overline{P}\boldsymbol{n}\,\mathrm{d}S=-\int_\Sigma\overline{\boldsymbol{x}\times[\boldsymbol{n}\times(\rho\boldsymbol{\omega}\times\boldsymbol{u})]}\,\mathrm{d}S+\int_\Sigma\mu\boldsymbol{x}\times[\boldsymbol{n}\times(\overline{\nabla\times\boldsymbol{\omega}})]\,\mathrm{d}S
```

### Eq. (13) — PDF p. 4

- [ ] Pressure-free VF form: vortex-force, position-weighted boundary contribution, and viscous remainder.

```tex
\overline{\boldsymbol{F}}=-\int_V\overline{\rho\boldsymbol{\omega}\times\boldsymbol{u}}\,\mathrm{d}V+\int_\Sigma\overline{\boldsymbol{x}\times[\boldsymbol{n}\times(\rho\boldsymbol{\omega}\times\boldsymbol{u})]}\,\mathrm{d}S+\overline{\boldsymbol{F}}_\mu
```

### Eq. (A.1) — Appendix A · PDF p. 13

- [ ] Derivative-moment identity for a vector field; n = 2 or 3 and k = n − 1.

```tex
\int_V\boldsymbol{g}\,\mathrm{d}V=\frac{1}{k}\int_V\boldsymbol{x}\times(\nabla\times\boldsymbol{g})\,\mathrm{d}V-\frac{1}{k}\int_{\partial V}\boldsymbol{x}\times(\boldsymbol{n}\times\boldsymbol{g})\,\mathrm{d}S
```

### Eq. (A.2) — Appendix A · PDF p. 13

- [ ] Scalar-field identity; the open surface S is bounded by the closed loop C.

```tex
\int_S\Phi\boldsymbol{n}\,\mathrm{d}S=-\frac{1}{k}\int_S\boldsymbol{x}\times(\boldsymbol{n}\times\nabla\Phi)\,\mathrm{d}S+\frac{1}{k}\oint_C\Phi\boldsymbol{x}\times\mathrm{d}\boldsymbol{x}
```

### Eq. (B.1) — Appendix B · PDF p. 13

- [ ] No-through and no-slip continuity conditions.

```tex
\boldsymbol{n}\cdot[\![\boldsymbol{u}]\!]=0,\qquad\boldsymbol{n}\times[\![\boldsymbol{u}]\!]=\boldsymbol{0}
```

### Eq. (B.2) — Appendix B · PDF p. 13

- [ ] Continuity of material acceleration.

```tex
\boldsymbol{n}\cdot[\![\boldsymbol{a}]\!]=0,\qquad\boldsymbol{n}\times[\![\boldsymbol{a}]\!]=\boldsymbol{0}
```

### Eq. (B.3) — Appendix B · PDF p. 13

- [ ] Normal/tangential decomposition of the velocity gradient.

```tex
\nabla\boldsymbol{u}=\boldsymbol{n}\boldsymbol{n}\cdot\nabla\boldsymbol{u}+\nabla_\pi\boldsymbol{u}
```

### Eq. (B.4) — Appendix B · PDF p. 13

- [ ] Convective acceleration in normal/tangential components.

```tex
\boldsymbol{u}\cdot\nabla\boldsymbol{u}=u_n\frac{\partial\boldsymbol{u}}{\partial n}+\boldsymbol{u}_\pi\cdot\nabla_\pi\boldsymbol{u}
```

### Eq. (B.5) — Appendix B · PDF p. 14

- [ ] With nonzero normal velocity the paper concludes vorticity continuity; leading and trailing edges may be singular.

```tex
[\![\boldsymbol{u}\cdot\nabla\boldsymbol{u}]\!]=u_n[\![\partial\boldsymbol{u}/\partial n]\!]=0
```

### Unnumbered definitions and Appendix B conclusion

- [ ] Total pressure. Time averages cover the full products printed in the equations.

```tex
P=p+\tfrac{1}{2}\rho|\boldsymbol{u}|^2
```

- [ ] Viscous remainder in Eq. (13). Neglecting it requires the paper's stated high-Reynolds-number approximation.

```tex
\boldsymbol{F}_\mu=\int_\Sigma\mu\{\boldsymbol{\omega}\times\boldsymbol{n}-\boldsymbol{x}\times[\boldsymbol{n}\times(\nabla\times\boldsymbol{\omega})]\}\,\mathrm{d}S
```

- [ ] Appendix B: `u_n\ne0\quad\Longrightarrow\quad[\![\boldsymbol{\omega}]\!]=\boldsymbol{0}`. This conclusion depends on nonzero normal velocity; leading/trailing-edge singularities are excepted. A permanently fixed plate does not imply this continuity conclusion.
- [ ] Eq. (1) has **+ψ**. Do not copy the minus sign from the previous paper.
- [ ] Eq. (8) averages the entire ρu′u product, not just one factor. Eqs. (11)–(13) retain full cross-product averages, not products of mean fields.
- [ ] Eq. (11) still includes total pressure P. Only Eq. (13) replaces the explicit pressure-boundary integral; its viscous remainder is not automatically zero.
- [ ] Eq. (7) retains the printed S₁ potential term without inventing a density factor. The unnumbered time-average definition near Eq. (8) on p. 3 lacks the explicit 1/T printed on p. 4; that ambiguous unnumbered definition is not reproduced or silently corrected on the page.

## All numerical and quantitative statements

No new CSV, digitized component series, force solver or reconstructed curves are supplied. ≈ values below are approximate source-plot readings, not exact table entries. Force symbols/values keep the source’s normalized convention; no new SI unit is attached.

| Verify | Displayed quantity                                                              | Source / interpretation                                                           |
| ------ | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| [ ]    | Re = 200; K = 0.8; S = 1000; M = 0.2                                            | §2, p. 3                                                                          |
| [ ]    | A/L = 0.5; D/L = 6.7; G/L = 5.7                                                 | §2, p. 3; D leading-edge distance, G stationary gap                               |
| [ ]    | Computational domain 45L × 30L                                                  | §2, p. 3                                                                          |
| [ ]    | Hero phases 0°, 90°, 180°, 270° at t = 10                                       | Fig. 5, p. 6                                                                      |
| [ ]    | Instant-force source t = 10…11                                                  | Fig. 4, p. 5                                                                      |
| [ ]    | Normalized profiles ū/ū∞: 0°, 90°, 150°, 180°, 225°, 270°                       | Fig. 10(a–f), p. 10; original different axis ranges preserved                     |
| [ ]    | Profile wake locations 9, 11, 21, 35                                            | Fig. 10; red, blue, black, green respectively                                     |
| [ ]    | Case A deficit ≈ 0.72 at 150°, Xw = 9/11, despite thrust                        | Fig. 10(c), p. 10; a visual estimate of the near-centerline minimum               |
| [ ]    | Case B 270° jet-like normalized velocity > 1, despite strong drag               | Fig. 10(f), p. 10; Fig. 8(b), p. 8                                                |
| [ ]    | 0° jet-like profile but near-zero / weak mean drag                              | Fig. 10(a); discussion p. 8                                                       |
| [ ]    | Case C 90° force ≈ −3.0; 270° ≈ +4.6                                            | Approximate Fig. 8(b), p. 8; no cross-paper exact labels substituted              |
| [ ]    | VP scan at ψ = 90°, Eq. (9), total ≈ −3.0                                       | Fig. 8(a), p. 8                                                                   |
| [ ]    | VF scan at ψ = 180°, Eq. (11), total ≈ +0.5                                     | Fig. 12(b), p. 11                                                                 |
| [ ]    | VF opposing component extrema near Xw = 11                                      | Fig. 12(b); approximate qualitative interpretation                                |
| [ ]    | Left boundary X = 5; right boundary 9…30 in steps of 1; vertical CV −5…5        | §4, pp. 5, 8, 11; slider 22 positions; step range is UI sampling                  |
| [ ]    | Workbench Figure 3 window x/c = 0…30, y/c = −4…4                                | Fig. 3 p. 5; ROI calibration below; beyond-source hatched area explicitly unshown |
| [ ]    | Arena near Xw = 8 / far Xw = 17                                                 | Figs. 7 and 13; independent of workbench’s 9…30 slider                            |
| [ ]    | Appendix A n = 2 or 3; k = n − 1                                                | Appendix A, p. 13                                                                 |
| [ ]    | Appendix B t/T = 0.03, 0.24, 0.52; stations s = 0, 0.2L, 0.4L, 0.6L, 0.8L, 1.0L | Fig. B.1, p. 14; original stations and legends retained in crop                   |
| [ ]    | Velocity decay O(                                                               | x                                                                                 | ⁻¹) versus exponential vorticity decay | pp. 3, 12; scoped to the paper’s stated far-field assumptions |

All curve values, tick labels, colors, legends and source annotations embedded in the 24 PNGs remain original figure pixels. Those embedded axis values are not new transcriptions or independently generated measurements. No raw Fig. 6 or Fig. 9 velocity panels are used for cross-phase numerical comparison.

## Crop inventory and coordinate calibration

Only these selected figure regions enter public/dist. All pages were rendered at 250 DPI (1890 × 2579). Pixel boxes are [left, top, width, height] in that rendering, with no recoloring/rescaling in exported PNGs. The private manifest is `papers_raw/tandem-plate-force-methods/extracted/crop-manifest.json`.

| Public file (under public/projects/tandem-plate-force-methods/) | PDF page | Crop box             | PNG size    |
| --------------------------------------------------------------- | -------- | -------------------- | ----------- |
| fig1_tandem_schematic.png                                       | 2        | 450, 165, 980, 240   | 980 × 240   |
| fig2_control_volume.png                                         | 4        | 630, 175, 650, 420   | 650 × 420   |
| fig3_vorticity_panorama.png                                     | 5        | 210, 175, 1490, 515  | 1490 × 515  |
| fig4_instant_force.png                                          | 5        | 540, 780, 820, 640   | 820 × 640   |
| fig5_a.png                                                      | 6        | 215, 180, 745, 550   | 745 × 550   |
| fig5_b.png                                                      | 6        | 955, 180, 735, 550   | 735 × 550   |
| fig5_c.png                                                      | 6        | 215, 730, 745, 550   | 745 × 550   |
| fig5_d.png                                                      | 6        | 955, 730, 735, 550   | 735 × 550   |
| fig7_a.png                                                      | 7        | 215, 1325, 730, 595  | 730 × 595   |
| fig7_b.png                                                      | 7        | 958, 1325, 745, 595  | 745 × 595   |
| fig8_a.png                                                      | 8        | 165, 175, 780, 605   | 780 × 605   |
| fig8_b.png                                                      | 8        | 940, 175, 800, 605   | 800 × 605   |
| fig10_a.png                                                     | 10       | 200, 172, 480, 635   | 480 × 635   |
| fig10_b.png                                                     | 10       | 710, 165, 485, 642   | 485 × 642   |
| fig10_c.png                                                     | 10       | 1220, 172, 490, 635  | 490 × 635   |
| fig10_d.png                                                     | 10       | 200, 805, 480, 645   | 480 × 645   |
| fig10_e.png                                                     | 10       | 710, 805, 485, 645   | 485 × 645   |
| fig10_f.png                                                     | 10       | 1220, 795, 490, 655  | 490 × 655   |
| fig11_overview.png                                              | 11       | 165, 170, 1590, 1045 | 1590 × 1045 |
| fig12_a.png                                                     | 11       | 165, 1355, 780, 600  | 780 × 600   |
| fig12_b.png                                                     | 11       | 970, 1355, 790, 600  | 790 × 600   |
| fig13_a.png                                                     | 12       | 165, 175, 775, 605   | 775 × 605   |
| fig13_b.png                                                     | 12       | 965, 175, 790, 605   | 790 × 605   |
| figB1_continuity.png                                            | 14       | 130, 235, 1635, 1300 | 1635 × 1300 |

- [ ] Figure 3 full crop keeps axes and colorbar for the lightbox. The workbench clips its calibrated ROI [160,22]…[1444,451] to the displayed x/c = 0…30, y/c = −4…4 field. The right boundary now stops at 30; no right-side extension or unshown-area label is rendered. Top/bottom continuation to CV y = ±5 remains visually distinct. A small clip exception retains the original colorbar’s negative end label just outside x/c = 0; it does not extend the physical image domain. Switching VP/VF changes the plot, not this source snapshot’s physical phase.
- [ ] Fig. 8(a): plot frame [90,34]…[755,483]; x-axis tick centers x=9 → 125.5 px, x=36 → 741.5 px. Cursor = 125.5 + (Xw−9)/27 × 616 pixels.
- [ ] Fig. 12(b): plot frame [86,33]…[753,479]; x-axis tick centers x=9 → 122.5 px, x=36 → 740.5 px. Cursor = 122.5 + (Xw−9)/27 × 618 pixels.
- [ ] Calibration uses visible tick-line centers detected from the raster and checked visually, at original exported PNG resolution. Cursor alignment tolerance is approximately 1–2 original image pixels; it does not imply quantitative digitization accuracy.

## Method Advisor — all 12 combinations

These are conditional interpretations of §5, not force computations or guarantees of exact magnitude. CFD assumes velocity + pressure; PIV here means velocity-only. A single plane cannot supply full V/Σ vortex integrals.

| Data | Coverage | Goal      | Equation | Status       |
| ---- | -------- | --------- | -------- | ------------ |
| cfd  | wake     | trend     | 8        | supported    |
| cfd  | wake     | magnitude | 8        | supported    |
| cfd  | wake     | mechanism | 8        | supported    |
| cfd  | field    | trend     | 9        | supported    |
| cfd  | field    | magnitude | 9        | supported    |
| cfd  | field    | mechanism | 11       | supported    |
| piv  | wake     | trend     | 8        | conditional  |
| piv  | wake     | magnitude | 13       | insufficient |
| piv  | wake     | mechanism | 13       | insufficient |
| piv  | field    | trend     | 13       | supported    |
| piv  | field    | magnitude | 13       | supported    |
| piv  | field    | mechanism | 13       | supported    |

## Changed / added implementation files

- Updated: `AGENTS.md`, `README.md`, `src/data/projects.ts`, `src/components/Projects.tsx`, `src/pages/projects/[slug].astro`.
- Added: `src/styles/diagnostics.css`.
- Added under `src/components/diagnostics/`: `TandemMethodsEssay.astro`, `PhaseStage.tsx`, `BlindWakeTest.tsx`, `ControlVolumeWorkbench.tsx`, `TheoryArena.tsx`, `MethodAdvisor.tsx`, `Equation.tsx`.
- Added: this verification document and the 24 public PNGs listed above.
- Private local extraction only: source manifest, crop manifest, extracted text, full-page reference images and extraction helper under ignored `papers_raw/tandem-plate-force-methods/extracted/`.
- Existing framework, deployment configuration, profile, private CV, first-paper detail page and first-paper animated homepage preview are retained. Existing `.gitignore` already excludes `papers_raw/` and `private_inputs/`.

## TODOs and source risks

- Optional TODO: supply a real public code repository if one becomes available; absent codeUrl means no Code button. The PDF supplies no public repository to register.
- Optional TODO: supply an authorized open-access manuscript URL if desired. The official DOI is already available; the original publisher PDF is never published locally.
- No missing author/year/DOI/BibTeX metadata required for this page. General profile TODOs remain in src/data/profile.ts.
- No equation page was too blurred to transcribe. Dense Fig. B.1 (p. 14) uses raster subplots with very small labels, and some top-row-of-axis tick glyphs in its middle panels are already partially clipped in the supplied source rendering. We retain them without guessing. A vector export of Fig. B.1 would improve fine-detail legibility; no scientific values have been inferred from that damaged typography.
- Crop reproduction preserves original image colors and independent axes. Similar profile shapes are a qualitative observation, not a pixel-width measurement or proof of equal force.
- Private source extraction uses temporary locally available PDF/canvas tooling; site builds require only committed public crops and src/data, never the private tooling or source PDF.

## Validation record

- `ASTRO_TELEMETRY_DISABLED=1 npm run build`: 0 errors, 0 warnings, 0 hints; four static pages generated (homepage, two verified paper pages and 404).
- Site verifier: 261 local references, anchors, CSS/font assets checked; no missing local targets, PDFs, raw-input directories or extraction intermediates in public/dist. The official DOI returned HTTP 302 to Elsevier’s article resolver.
- Chrome checks: all four hero phases and three views; all three blind-test reveals; six normalized gallery profiles; all 22 slider positions and pointer dragging; both VP/VF modes; independent near/far toggle; all 12 advisor combinations; default-closed appendices, Escape/focus return in the lightbox, clipboard copy and citation contents.
- Responsive browser checks at 375, 768 and 1440 pixels: no horizontal page overflow; no browser exceptions or HTTP resource failures. Reduced-motion interactions work.
- Regression: both verified works appear under the Vortex Dynamics filter; their removed image-caption labels remain absent; the previous paper’s removed Scope & Source Notes section remains absent.
- Both original PDF copies retain matching source hashes. Private extraction and CV paths are ignored. No deployment or git commit was performed.

## Homepage and range update

Only the two verified papers are published. The force-methods card uses the static original Figure 3 with Eq. (13) beneath it; the formula has no printed number or added image caption. The first paper’s animated preview no longer displays its tandem/phase scene label. Placeholder project entries and their generated routes are removed. The workbench now uses integer Xw values 9–30; these positions move a cursor only and do not introduce a new quantitative dataset.

Latest cleanup validation: build passes with 0 errors/warnings; only two paper detail routes remain. Browser checks cover all 22 integer Xw positions and clamp both slider/pointer input at 30, confirm the static image and unnumbered Eq. (13), and check the removed preview labels and sample links at 375/768/1440 pixels.

## Animated homepage overview

The static cover has been superseded by `src/components/diagnostics/ForceMethodsPreview.tsx`. The original Figure 3 remains its no-JavaScript/Canvas fallback. The live preview shows qualitative tandem-plate heave and wake contours within a moving control volume, rather than measured simulation frames. Eq. (13) remains unnumbered beneath it. No force-component values, curves or calibrated vorticity scale are generated.

Verify preview parameters against §2: phase 90°, A/L = 0.5 and D/L = 6.7; Eq. (1) uses +ψ. The scanning boundary moves between 9 and 30 with its left edge fixed at 5, matching the workbench’s current extent. Canvas dimensions, timing, bending, contour shapes and advection speed are editorial choices, not additional paper results. The accessible canvas description labels it Conceptual illustration; no visible image caption is added. Offscreen/hidden pause and reduced-motion behavior use the shared lifecycle hook.

Animated-preview validation: `npm run build` passes with 0 errors and 0 warnings. Chrome confirms changing frames while visible, frozen frames offscreen/in hidden tabs, a stable reduced-motion still, no-JavaScript image fallback, working card navigation and filter unmount/remount, preserved unnumbered formula and no extra image captions. Widths 375/768/1440 show no horizontal page overflow; no browser exceptions.
