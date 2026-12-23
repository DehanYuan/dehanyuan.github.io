# Project Rules: dehanyuan.github.io

## Architecture & Data Separation

- Framework: Astro + React (Islands) + Tailwind CSS + Motion (Framer Motion).
- Deployment: GitHub Pages at `https://dehanyuan.github.io/` (`base: '/'`).
- STRICT separation: ALL personal info, bio, links, news, research pillars, and paper entries MUST live in `src/data/profile.ts` and `src/data/projects.ts` with clear `// TODO: replace with real info` comments. Never hardcode personal text in UI components.
- Dedicated paper routes: `/projects/[slug]` driven by structured data, extensible for custom interactive figures per paper.

## Visual Style: Warm Paper × Mist Blue Editorial Tech

- Light-first palette (Warm Parchment + Ink Charcoal + Restrained Morandi Accents):
  - `--bg-base`: `#FAF9F5` (warm alabaster canvas, avoid harsh `#FFFFFF` background)
  - `--bg-surface`: `#FFFFFF` (cards with crisp 1px border, minimal/no heavy shadows)
  - `--bg-recessed`: `#F2EFE9` (soft warm stone for pills, filter bars, secondary panels)
  - `--bg-ink-island`: `#1C1B18` (high-contrast dark charcoal strictly for code/BibTeX blocks & dark video frames)
  - `--border-subtle`: `rgba(20, 20, 19, 0.10)`
  - `--border-strong`: `rgba(20, 20, 19, 0.22)`
  - `--text-primary`: `#141413`
  - `--text-secondary`: `#57554F`
  - `--text-muted`: `#6E6A61`
  - `--accent-primary`: `#5C7382` (the only primary accent: buttons, active states, metrics, paths, interaction highlights)
  - `--accent-primary-hover`: `#465B68`
  - `--accent-primary-soft`: `rgba(92, 115, 130, 0.10)`
  - `--accent-secondary`: `#6E8071` (restrained status badges only)
  - `--accent-neutral-line`: `#9E9589` (warm gray auxiliary lines)
- Anti-patterns: NO neon cyan/purple gradients, NO glowing outer box-shadows, NO heavy blurred card shadows, NO saturated rainbow tags.
- Subtle texture: Fixed ultra-light warm paper grain or architectural dot-grid overlay (`opacity <= 0.03`).

## Typography Pairing

- Display Headings / Paper Titles: `Newsreader` (or `Source Serif 4`), fallback `Noto Serif SC`, serif (tight `-0.02em` tracking).
- Body & UI: `Geist Sans` or `Inter`, fallback `Noto Sans SC`, sans-serif.
- Indices, years, venue badges, metrics, BibTeX: `Geist Mono` or `JetBrains Mono` (`tabular-nums`).

## Motion & Performance

- Vibe: Tactile drafting paper & precision instrument — crisp, damped expo-out easing `[0.22, 1, 0.36, 1]` (no bouncy springs).
- Prioritize GPU-friendly `transform`, `opacity`, and subtle `clip-path`.
- Pause Canvas / `requestAnimationFrame` loops when offscreen (`IntersectionObserver`) or when tab is hidden.
- Always respect `prefers-reduced-motion` and prevent horizontal overflow on mobile.

## Hero & Research Directions

- Hero uses “What I cannot create, I do not understand.” with a restrained “— Richard Feynman” attribution, sourced from profile data. Keep generous vertical whitespace; do not add a title strapline or biography under the quote.
- Exact research titles: Physical Intelligent Architecture, Reinforcement Learning, Vortex Dynamics.
- Provide independent lightweight SVG/Canvas illustrations: layered signal architecture, converging policy rollout, and a qualitative alternating vortex wake. These are visual schematics, not validated numerical simulations.
- Pause all continuous animation when offscreen or the document is hidden. Reduced-motion mode must show a meaningful static visualization. Hover/focus interactions must remain subtle and keyboard accessible.

## Public Content & Links

- Keep `private_inputs/` and `papers_raw/` ignored. Never copy private/raw inputs into public assets by default.
- Project `codeUrl` is optional. Render Code links only when supplied; omit unavailable Paper/Code resources rather than rendering dead links. Keep Interactive Demo and BibTeX links when their targets exist.
- CV path is `/cv.pdf`. Show its download link only when `public/cv.pdf` exists at build time or the profile `showCv` override is explicitly enabled. Leave unknown personal information marked TODO.

## Verified Paper Presentations

- Keep uploaded originals unchanged. Archive copies under ignored private directories and record their integrity hashes privately.
- For the current paper-only workflow, the uploaded CV stays private. `npm run build` rejects PDFs, raw-input directories, and extraction intermediates in `public/` or `dist/`.
- Real-paper projects use their own typed detail layout, never sample measurements or placeholder comparisons. Keep paper content and evidence references in `src/data/projects.ts`.
- Every reconstructed quantitative value must have a precise source. Label explanatory diagrams `Interactive schematic` or `Conceptual illustration`.
- Preserve original scientific colors, figure labels, axes and scales in selected crops. Keep full-page renders and extracted full text private.
- Transcribe equations as printed and document source ambiguities; never silently repair signs, coefficients, symbols or reported values.

## Tandem Force Methods Diagnostics Essay

- `/projects/tandem-plate-force-methods/` uses its own six-act editorial layout, not the first paper’s highlights / equation explorer structure.
- Page-scoped semantic exception: VP uses mist blue, VF uses sage green, and blind-test revelations use muted ochre `#A66D53`. Preserve scientific figure colors.
- The control-volume workbench uses published plots with calibrated cursors, without generated component datasets. Limit the draggable right boundary to Xw = 30, matching Figure 3’s displayed extent. Keep the vertical continuation outside y/c = ±4 visually distinct. Never synthesize missing flow.
- The homepage lists only verified papers, including the three supplied research works. The force-methods card uses a qualitative animated tandem-wake/control-volume overview plus Eq. (13) without an equation number or extra image caption; the first paper’s animated card has no scene label.
- All 12 advisor combinations must state required coverage and missing pressure; selecting an equation does not guarantee exact force.
- Keep source provenance and every displayed equation/number in `docs/tandem-plate-force-methods-verification.md`.

## Active Aeroacoustic Control Studio

- `/projects/drl-flow-noise-control/` has its own seven-section layout and sticky horizontal navigation. Reuse the same `ThreeCylinderPinballCanvas` for its card and Hero, with exact diameter/spacing geometry and clockwise-positive rotation.
- The dark Canvas is a labelled qualitative mechanism schematic, never a trained-policy replay or live BDIM/FW-H calculation. Manual ε changes produce no numerical force/noise claims. Keep its instance state independent; pause offscreen, while hidden, on user pause and under reduced motion.
- Table II contains exactly three complete rows (Initial, ξ=1, ξ=50). Pressure-RL has a separate reported-statistics panel; never fill missing metrics. Baseline with stationary cylinders is not the untrained Initial policy.
- Figure 12 playback uses twelve real t*=25…36 crops and the original shared colorbar, without interpolated flow fields. Default to paused; stop at the final frame. Preserve independent source colorbars elsewhere.
- Page-specific semantic colors may use mist blue, muted clay and sage green as specified by the paper studio. Keep all scientific content/configuration in projects.ts and its verification checklist in docs/drl-flow-noise-control-verification.md.
