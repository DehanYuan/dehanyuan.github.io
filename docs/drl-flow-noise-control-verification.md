# DRL flow-induced noise control — Human Verification Checklist

Route: `/projects/drl-flow-noise-control/`. Source: the supplied 17-page AIP PDF. PDF page numbers include the publisher cover; printed article pages are PDF page minus one. Originals are unchanged. Their integrity hashes and extraction materials remain only in ignored private storage.

## Metadata and authors

- [ ] Full title: Deep reinforcement learning for flow-induced noise control: Multi-objective optimization of acoustic suppression and drag reduction
- [ ] Author order/affiliations: Dehan Yuan¹˒²; Haodong Feng¹˒²; Guoqing Di¹*; Yan Yang³*; Dixia Fan²*.
- [ ] 1: School of Environment and Resource, Zhejiang University, Hangzhou, China.
- [ ] 2: School of Engineering, Westlake University, Hangzhou, China.
- [ ] 3: State Key Laboratory of High Temperature Gas Dynamics, Institute of Mechanics, Chinese Academy of Sciences, Beijing, China.
- [ ] Corresponding authors: Guoqing Di, Yan Yang, Dixia Fan. Their equal-contribution statement is independently printed in Author Contributions (PDF p. 16 / article p. 15), not inferred from the correspondence marker.
- [ ] Physics of Fluids 38, 027117 (2026); volume 38, issue 2, article 027117, year 2026. Online 9 February 2026; DOI 10.1063/5.0310175; publisher AIP Publishing.
- [ ] The source’s “02 March 2026” download timestamp is not the publication date. Compact affiliations omit postal codes, without changing institution names.

## Every rendered equation and its signs

Equations were visually checked on 250-DPI rendered pages (2125 × 2813 pixels). Text extraction alone loses the box operator in Eq. (5). The page retains source definitions rather than silently fixing possible printed ambiguities.

### Eq. (1) · PDF p. 3 / article p. 2

- [ ] Incompressible flow solved using BDIM.

```tex
\begin{aligned}\nabla\cdot\boldsymbol{u}&=0,\\ \frac{\partial\boldsymbol{u}}{\partial t}+\boldsymbol{u}\cdot\nabla\boldsymbol{u}&=-\frac{1}{\rho}\nabla p+\frac{\mu}{\rho}\nabla^2\boldsymbol{u}+\boldsymbol{f}.\end{aligned}
```

### Eq. (2) · PDF p. 4 / article p. 3

- [ ] FW-H form and d’Alembert operator, transcribed as printed. The placement of δ(f) in the printed monopole term is retained.

```tex
\begin{aligned}\Box[\rho'H(f)]&=\frac{\partial^2}{\partial x_i\partial x_j}[T_{ij}H(f)]+\frac{\partial}{\partial t}[\rho_0v_n+\rho(u_n-v_n)\delta(f)]\\&\quad-\frac{\partial}{\partial x_i}\{[p_{ij}n_j+\rho u_i(u_n-v_n)]\delta(f)\},\\ \Box&=\frac{\partial^2}{\partial t^2}-c_0^2\frac{\partial^2}{\partial x_i^2}.\end{aligned}
```

### Eq. (3) · PDF p. 4 / article p. 3

- [ ] Expected discounted return optimized by the policy.

```tex
\max_{\pi_\Theta}\mathbb{E}\left[\sum_{i=0}^{\infty}\gamma^i r(s_i,a_i)\right]
```

### Eq. (4) · PDF p. 5 / article p. 4

- [ ] Near-field pressure reward accumulates probe-signal standard deviations up to the current step.

```tex
r=-100\sum_{k=1}^{4}\operatorname{STD}(p_k'{}^{1},p_k'{}^{2},\ldots,p_k'{}^{i})
```

### Eq. (5) · PDF p. 7 / article p. 6

- [ ] The left-side operator is the wave operator □, visible in the rendered source; it was lost in text extraction.

```tex
\Box p'=-\rho_0\beta
```

### Eq. (6) · PDF p. 10 / article p. 9

- [ ] Drag and lift-stability reward. Both experiments keep ζ = Cₗref = 1; ξ is 1 or 50.

```tex
r=-\zeta\operatorname{sgn}(C_{di})|C_{di}|^{1/2}-\xi(C_{li}-C_l^{\mathrm{ref}})^2
```

### Eq. (7) · PDF p. 14 / article p. 13

- [ ] Boundary vorticity flux, with n and s denoting the wall-normal and tangential directions.

```tex
\sigma=\nu\frac{\partial\omega}{\partial n}=\frac{1}{\rho}\frac{\partial p}{\partial s}
```

### Eq. (8) · PDF p. 14 / article p. 13

- [ ] Boundary enstrophy flux as printed. Positive η corresponds to strengthening; negative η to attenuation.

```tex
\eta=\nu\boldsymbol{\omega}_B\cdot\boldsymbol{\sigma}
```

### Unnumbered decomposition and matrix labels

- [ ] Total source decomposition (PDF p. 7):

```tex
-\beta=\nabla\cdot(\boldsymbol{\omega}\times\boldsymbol{u})+\nabla^2\!\left(\frac{|\boldsymbol{u}|^2}{2}\right)
```

- [ ] `\overline{\omega}`: Mean vorticity: wake organization and near-cylinder shear layers.
- [ ] `-\overline{\beta}`: Total mean acoustic-source distribution.
- [ ] `\overline{\nabla\cdot(\boldsymbol{\omega}\times\boldsymbol{u})}`: Vortex-source contribution; minor in the reported trained cases.
- [ ] `\overline{\nabla^2(|\boldsymbol{u}|^2/2)}`: Kinetic contribution; its distribution closely resembles the total source.

- [ ] Eq. (2): □ is ∂²/∂t² − c₀²∂²/∂xᵢ²; the quadrupole term is positive, the time-derivative term positive and the final spatial-derivative term negative. The printed monopole bracket places δ(f) after the second density term; the website preserves this placement. It does not silently replace the source with a textbook variant.
- [ ] Eq. (4): −100 and summation k=1…4; all pressure samples through step i, not just the six-step observation window.
- [ ] Eq. (5): **□p′ = −ρ₀β**; the left-hand operator is present. The source’s trailing punctuation is not a mathematical term.
- [ ] Eq. (6): both penalties carry minus signs, drag uses sgn(Cdi)|Cdi|½, lift uses the squared departure from Cₗref. ζ = Cₗref = **1**, not zero; ξ = 1 or 50.
- [ ] Eq. (7): σ = ν∂ω/∂n = +(1/ρ)∂p/∂s; preserve the wall-normal/tangent convention.
- [ ] Eq. (8): the printed expression includes νωB·σ. That leading ν is retained; no coefficient is silently removed. Positive/negative η describes vortex strengthening/attenuation, not the sign of lift or acoustic pressure.

## Table I — every displayed value

Source: PDF p. 5 / article p. 4.

| Verify | Parameter                | Value      |
| ------ | ------------------------ | ---------- |
| [ ]    | Actor learning rate      | 10⁻³       |
| [ ]    | Exploration noise        | N(0, 0.01) |
| [ ]    | Discount factor          | 0.9        |
| [ ]    | Regularization intensity | 0.2        |
| [ ]    | Soft update coefficient  | 0.005      |
| [ ]    | Hidden layers            | 2          |
| [ ]    | Units per hidden layer   | 256        |
| [ ]    | Training iterations      | 1000       |
| [ ]    | Target update iterations | 2          |
| [ ]    | Batch size               | 512        |

The exploration-noise notation N(0,0.01) is transcribed as printed; the page does not reinterpret its second argument as a new calibrated amplitude.

## Table II — exact complete rows

Source: PDF p. 12 / article p. 11. Five coefficient/source-statistic values and two OASPL endpoints appear in the actual printed table.

| Verify | Policy         | Mean Cd | Cd STD | Cl STD | β RMS | Kinetic-source RMS | OASPL min (dB) | OASPL max (dB) |
| ------ | -------------- | ------- | ------ | ------ | ----- | ------------------ | -------------- | -------------- |
| [ ]    | Initial        | 1.01    | 0.60   | 1.09   | 5.12  | 6.56               | 109            | 125            |
| [ ]    | Multi-Obj ξ=1  | 0.39    | 0.26   | 0.30   | 2.11  | 2.67               | 101            | 119            |
| [ ]    | Multi-Obj ξ=50 | 1.87    | 0.37   | 0.11   | 3.55  | 4.51               | 106            | 117            |

- [ ] “Initial” is the untrained control policy. “Baseline” is the stationary-cylinder case ε=[0,0,0]. They are not interchangeable.
- [ ] Table II contains no complete Pressure-RL row. Its selection exposes only the separately reported pressure statistic and original evidence figures. Missing data are not set to zero, inferred or interpolated.
- [ ] Table II’s caption mentions a vortex-source RMS, but the actual header/rows do **not** provide that separate column. No extra eighth metric is invented.
- [ ] β RMS is a spatial statistic of the time-averaged source field, not the RMS of the far-field sound-pressure time signal. Source-statistic columns receive no invented SI units.
- [ ] OASPL is displayed as a minimum–maximum interval, not a time series. Its interval axis is explicitly 100…130 dB; other metric plots start at zero and use their own labeled scales.

## Remaining numerical claims and units

| Verify | Displayed claim                                                    | Source / qualification                                                  |
| ------ | ------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| [ ]    | Re = 100; M = 0.2                                                  | §II.A, PDF p. 3                                                         |
| [ ]    | Cylinder diameter D, radius 0.5D; equilateral center distance 1.5D | Fig. 1 and §II.A                                                        |
| [ ]    | Computational domain 16D × 8D; FW-H square 4D × 4D                 | Fig. 1, PDF p. 3                                                        |
| [ ]    | Δx = D/16; Δt = 0.0075; 40 t* per episode                          | §II.A, PDF p. 4                                                         |
| [ ]    | 4 pressure probes; current + preceding 5 steps = 6 samples; n = 5  | §II.C, PDF p. 5                                                         |
| [ ]    | Actor/twin critics: 2 hidden layers × 256 units, ReLU              | §II.C, PDF p. 5                                                         |
| [ ]    | Physical ε range −3…3; normalized actor/parameter-map range −1…1   | §§II.A, III; PDF pp. 3, 6                                               |
| [ ]    | Positive ε clockwise, negative ε counterclockwise                  | §II.A, PDF p. 3; tested Canvas angle integration                        |
| [ ]    | FW-H evaluation radius 100D                                        | Figs. 3–4, 6, 8, 11; not the Canvas view radius                         |
| [ ]    | Min-STD normalized case [0,0,0]; Max-STD [−1,−1,−0.5]              | §III, PDF p. 6; these are normalized parameter-space values             |
| [ ]    | About 4 dB difference at θ=0°; nearly 30 dB at θ=90°               | Fig. 4 discussion, PDF p. 7                                             |
| [ ]    | Most sampled KCC values >0.6                                       | Fig. 8 / §IV.B; some cases do not exceed 0.6                            |
| [ ]    | Pressure test statistic 1.5702 → 0.3032 Pa; nearly 80% lower       | §IV.A, PDF p. 7; Fig. 6(c), PDF p. 8; no new fourth Table II row        |
| [ ]    | Training peak decrease ≈10 dB relative to Baseline                 | Fig. 6(b); testing maximum ≈110 dB is separately described in Fig. 6(d) |
| [ ]    | Pressure reward approaches ≈−400 after ≈300 episodes               | §IV.A, PDF p. 7; Fig. 5                                                 |
| [ ]    | ξ=1 reward approaches zero near episode 80, dip near 180           | §IV.B, PDF p. 10; Fig. 9; qualitative source description retained       |
| [ ]    | ξ=50 near-optimal by episode 3, stable near 100                    | §IV.B, PDF p. 10; Fig. 10                                               |
| [ ]    | Source RMS 3.55 vs 2.11 but maximum OASPL 117 vs 119 dB            | Table II / §IV.B; difference ≈2 dB                                      |
| [ ]    | Cl STD + Cd STD = 0.48 at ξ=50 versus 0.56 at ξ=1                  | §IV.B, PDF p. 12; sums also agree with Table II                         |
| [ ]    | Pressure-control vortices weaken around 10D downstream             | §IV.A, PDF p. 7; qualitative mechanism only                             |
| [ ]    | True CFD snapshots t*=25…36, panels (a)…(l), at ξ=1                | Fig. 12, PDF p. 13 / article p. 12                                      |
| [ ]    | Original shared vorticity scale −0.3…0.3                           | Fig. 12; copied from the source colorbar                                |
| [ ]    | Regions I–VI and Mode I/II enhancement/suppression signs           | Fig. 13 and §IV.C, PDF pp. 13–14                                        |
| [ ]    | Baseline BEF peaks near φ=126° and 234°                            | §IV.C, PDF p. 14; Fig. 14                                               |
| [ ]    | Rear-upper near-surface-wide suppression t*=20…23                  | §IV.C, PDF p. 15; Fig. 14(h)                                            |

Embedded plot ticks, angular labels, original time histories and original colorbar values are retained figure pixels; no new numerical curve data are reconstructed. The far-field explanation uses the source’s qualitative dependence on ∂²ₜTij; it does not turn the sums of STD into a calibrated acoustic law.

## Shared Canvas geometry and illustration boundaries

- [ ] Logical coordinates: cylinder 1 (4,4); cylinder 2 (4 + 1.5 cos(π/6),4.75); cylinder 3 (4 + 1.5 cos(π/6),3.25), each radius 0.5. Euclidean center distances are all 1.5.
- [ ] FW-H box x≈2.299…6.299, y=2…6, width/height 4. Its right edge is 1D downstream of the rear-cylinder centers.
- [ ] Probe placement follows the requested analytic layout and Fig. 1’s symmetry: x₁ in the central gap; x₂/x₃/x₄ at the right FW-H boundary with y=4.75/4/3.25. Exact probe ordinates are not separately tabulated in the paper, so these are diagram layout coordinates, not newly measured metadata.
- [ ] Canvas Y inversion preserves the requested physical arrangement; positive angular increments visibly rotate clockwise. Angles integrate ε over the illustration clock, rather than being reset at every render or mode change.
- [ ] Wavefront radius advances at 1/M=5 times the unit free-stream reference rate, with center displacement M·r downstream. Dipole arcs and puffs remain qualitative, without calibrated pressure/vorticity scales.
- [ ] Baseline rate [0,0,0] is exact. Controlled preset rates, period, fade profiles, wake advection and shear-layer shape are editorial mechanism parameters, not training-action recordings. Manual rates are user-selected demonstration inputs.
- [ ] Card and Hero use the same renderer/model but independent instance state. The card’s hover/focus suppression is not a measured interpolation between trained policies. Hero manual settings do not alter stored paper data.
- [ ] “Schematic” / “Interactive schematic · Not live BDIM/FW-H CFD” remains visible. No computed sound or force value is displayed for a manual setting.
- [ ] Twelve-frame playback is a 2 fps editorial slideshow, not CFD temporal interpolation. It starts paused, stops at the last frame, pauses while offscreen/hidden, and supports individual stepping under reduced motion.

## Public selected crops

All selected PNGs live under `public/projects/drl-flow-noise-control/`. These are cropped figure regions, never source PDF pages. Crop coordinates below are [left,top,width,height] in the original 250-DPI rendering. The exact private extraction manifest is ignored.

| Public PNG                  | PDF / article page | Crop box              | Dimensions  |
| --------------------------- | ------------------ | --------------------- | ----------- |
| fig1_setup.png              | 3 / 2              | 1090, 1780, 855, 465  | 855 × 465   |
| fig2_validation.png         | 5 / 4              | 180, 340, 850, 710    | 850 × 710   |
| fig3_param_maps.png         | 6 / 5              | 225, 1200, 1660, 1125 | 1660 × 1125 |
| fig4_directivity_minmax.png | 7 / 6              | 180, 340, 850, 660    | 850 × 660   |
| fig5_reward_pressure.png    | 7 / 6              | 180, 1745, 850, 590   | 850 × 590   |
| fig6_a.png                  | 8 / 7              | 315, 335, 890, 520    | 890 × 520   |
| fig6_b.png                  | 8 / 7              | 1210, 330, 680, 525   | 680 × 525   |
| fig6_c.png                  | 8 / 7              | 315, 855, 890, 525    | 890 × 525   |
| fig6_d.png                  | 8 / 7              | 1210, 855, 680, 525   | 680 × 525   |
| fig7_sources_pressure.png   | 9 / 8              | 225, 340, 1660, 1195  | 1660 × 1195 |
| fig8_kcc.png                | 10 / 9             | 180, 330, 850, 480    | 850 × 480   |
| fig9_reward_xi1.png         | 10 / 9             | 180, 1740, 850, 630   | 850 × 630   |
| fig10_reward_xi50.png       | 10 / 9             | 1090, 330, 850, 590   | 850 × 590   |
| fig11_a.png                 | 11 / 10            | 230, 330, 1095, 380   | 1095 × 380  |
| fig11_b.png                 | 11 / 10            | 1325, 325, 580, 380   | 580 × 380   |
| fig11_fields.png            | 11 / 10            | 230, 705, 1660, 1200  | 1660 × 1200 |
| fig13_a.png                 | 14 / 13            | 400, 330, 600, 520    | 600 × 520   |
| fig13_b.png                 | 14 / 13            | 990, 330, 765, 520    | 765 × 520   |
| fig14_row_baseline.png      | 15 / 14            | 230, 350, 1660, 410   | 1660 × 410  |
| fig14_row_pressure.png      | 15 / 14            | 230, 760, 1660, 405   | 1660 × 405  |
| fig14_row_multi.png         | 15 / 14            | 230, 1165, 1660, 465  | 1660 × 465  |
| fig12_t25.png               | 13 / 12            | 225, 345, 520, 330    | 520 × 330   |
| fig12_t26.png               | 13 / 12            | 765, 345, 520, 330    | 520 × 330   |
| fig12_t27.png               | 13 / 12            | 1305, 345, 520, 330   | 520 × 330   |
| fig12_t28.png               | 13 / 12            | 225, 675, 520, 330    | 520 × 330   |
| fig12_t29.png               | 13 / 12            | 765, 675, 520, 330    | 520 × 330   |
| fig12_t30.png               | 13 / 12            | 1305, 675, 520, 330   | 520 × 330   |
| fig12_t31.png               | 13 / 12            | 225, 1000, 520, 330   | 520 × 330   |
| fig12_t32.png               | 13 / 12            | 765, 1000, 520, 330   | 520 × 330   |
| fig12_t33.png               | 13 / 12            | 1305, 1000, 520, 330  | 520 × 330   |
| fig12_t34.png               | 13 / 12            | 225, 1325, 520, 330   | 520 × 330   |
| fig12_t35.png               | 13 / 12            | 765, 1325, 520, 330   | 520 × 330   |
| fig12_t36.png               | 13 / 12            | 1305, 1325, 520, 330  | 520 × 330   |
| fig12_colorbar.png          | 13 / 12            | 1828, 365, 65, 285    | 65 × 285    |

The twelve frame crops exclude the original per-row right-hand colorbar, which is presented separately using the original fig12_colorbar.png pixels. Matrix figures retain their distinct original row scales. Figures 6(a–d), 11(a,b) and 13(a,b) are separate crops with the original panel labels.

## Implementation inventory

Updated:

- `AGENTS.md` and `README.md`: third verified paper, studio-specific semantics and maintenance guidance.
- `src/data/projects.ts`: typed paper/model, metadata, equations, exact tables, scientific copy and all image references.
- `src/components/Projects.tsx`: third-paper card uses the shared Canvas; previous cards retained.
- `src/pages/projects/[slug].astro`: separate studio branch.

Added:

- `src/styles/aeroacoustics.css`.
- Under `src/components/aeroacoustics/`: `AeroacousticStudio.astro`, `StudioEquation.astro`, `ThreeCylinderPinballCanvas.tsx`, `PinballStudio.tsx`, `FigureTabs.tsx`, `RewardLab.tsx`, `SourceMatrix.tsx`, `ControlModes.tsx`, `WallExplorer.tsx`.
- This verification document and the 34 public PNGs above.
- Ignored local preparation/crop scripts, text, reference pages, source/crop manifests under `papers_raw/drl-flow-noise-control/extracted/`.

Framework, dependencies, deployment configuration, personal profile, private CV and original manuscripts are retained. No public code repository is invented. No commit, push or deployment is performed.

## TODOs, source ambiguities and manual checks

- Optional TODO: register an actual public code repository if supplied. The source does not provide one; Code buttons are absent.
- No required title, author, year, DOI or BibTeX field is missing. General profile TODOs remain separate.
- No equation or table was too blurred to transcribe. Dense matrices retain source resolution and use Lightbox for inspection; vector exports could improve very small figure text but are not necessary to interpret the current crops.
- Eq. (2)’s unusual printed monopole-bracket placement and Eq. (8)’s leading ν are preserved. Table II’s caption/header discrepancy is recorded above instead of inventing an absent column.
- Fig. 13’s local +/− marks are retained unchanged. Descriptions of the I–III connecting layer do not silently relabel every region as suppressed: a connecting-layer statement and local signs are different source annotations.
- Training rewards, test pressure statistics, stationary Baseline and Initial references are labelled independently. Reading a curve visually is not represented as an exact recovered time series.

## Validation record

The production build checks Astro/TypeScript, local links/anchors, font/CSS resources and private-file exclusions. Browser checks cover the shared renderer, strategy/chart state, exact Table II values, all twelve source frames, evidence tabs, Lightbox and citation copying, reduced motion and mobile overflow. Final checks passed:

- `ASTRO_TELEMETRY_DISABLED=1 npm run build`: 0 errors, 0 warnings, 0 hints; five static pages generated.
- Output verifier checked 317 local references, anchors, CSS/font resources and privacy exclusions. No source PDFs, raw-input folders, full-page renders or extraction intermediates occur in public/dist.
- Browser: live Card/Hero frames; hover suppression; three-cylinder positive/negative rotation; all presets/manual controls, pause and layer switches; original-geometry tab; exact Table II values and all four strategy-selection states; all eight formula blocks; matrix/mode/BEF tabs; twelve real frame mappings, 2 fps playback and EOF stop; Lightbox Escape and clipboard contents.
- Lifecycle: hidden/offscreen freeze, explicit user-pause retention, reduced-motion static rendering with manual redraw, disabled automatic playback under reduced motion, filter unmount/remount and no-JavaScript image/table fallback.
- Responsive checks at 375, 768 and 1440 pixels: no horizontal page overflow; no browser exceptions or failed local requests.
- Data checks: all center distances equal 1.5D, FW-H width/height equal 4D, all 34 public figure references/dimensions match their private crop manifest.
- Regression: three real works under Vortex Dynamics, the two earlier animations retained, no restored placeholder projects, and the previous workbench remains capped at Xw=30 without an unshown-area label.
- DOI returned HTTP 302 to the official AIP article. Both supplied source-PDF copies retain matching private integrity hashes. No commit, push or deployment was performed.
