# Personal academic homepage

Astro + React islands + Tailwind CSS + Motion. A warm paper and mist blue editorial research portfolio, deployed at `https://dehanyuan.github.io/`.

## Local development

```sh
npm ci
npm run dev
```

Open the URL printed by Astro (normally `http://localhost:4321`).

```sh
npm run build    # Astro / TypeScript checks + static build into dist/
npm run preview  # Preview the production build
```

## Replace placeholder content

Search for `TODO` in these two files. All personal and research content is kept here:

- `src/data/profile.ts`: name, initials, title, quote, quote attribution, biography, affiliation, location, avatar, CV, GitHub, Google Scholar, email, research pillars, news.
- `src/data/projects.ts`: all verified papers, slugs, titles, authors, venues, tags, covers, abstracts, videos, PDF, optional `codeUrl`, metrics, before/after images, captions, BibTeX.

Place assets in `public/images/` or `public/files/`, then reference them using root paths such as `/images/portrait.jpg` and `/cv.pdf`. External HTTPS links also work. Video accepts native HTML5 MP4/WebM URLs, not YouTube watch-page URLs. Leave PDF/video links `null` and omit `codeUrl` when unavailable; unavailable resource buttons are hidden. The local Interactive Demo and BibTeX anchors remain available. Current SVG images are local illustrative placeholders. All sample metrics are explicitly labeled and must be replaced with validated results.

The current paper workflow keeps the uploaded CV in ignored `private_inputs/cv/`, with no public CV download. Raw/private documents belong in `private_inputs/` or `papers_raw/`; these folders are never copied into the site automatically. The CV existence/override mechanism remains in the homepage, but the current publication check deliberately rejects all PDFs, including CV PDFs, until this private-publication policy is intentionally revised.

The data-generated route `src/pages/projects/[slug].astro` renders every project. Add another object to `projects` to create another page. For custom paper-specific figures, add a component and select it by slug in this template. Shared visual styles live in `src/styles/global.css`; design colors are CSS variables at its start. Fonts are bundled locally at build time.

## Interaction & accessibility

- Hero Canvas and all three research illustrations pause outside the viewport and when the document is hidden; reduced-motion users get static diagrams.
- Research illustrations: layered signal architecture, policy convergence with rollout, and a qualitative alternating vortex wake. Hover or keyboard focus activates subtle interactions; the vortex Canvas also responds to pointer height. These are visual schematics, not numerical simulation results.
- Motion respects the system's reduced-motion setting.
- Filters use real buttons with pressed states; the comparison uses a native range input supporting arrow keys.
- Drafting grid preference persists locally. Keyboard focus and skip navigation are included.
- With JavaScript disabled, personal content, paper links, metrics, citations, and the full project list remain readable; interactive controls require JavaScript.

## Dependency maintenance

`package.json` scopes patched `css-select` and `css-what` overrides to SVGO because the current upstream release still requests older versions. The local SVG optimizer compatibility check and production build pass with these overrides. Revisit them when SVGO updates its dependency ranges.

## GitHub Pages

Push this repository to `dehanyuan/dehanyuan.github.io` on `main`. In **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**. `.github/workflows/deploy.yml` checks and builds with Node 24, uploads `dist` using the official Pages artifact action, and deploys using `actions/deploy-pages`.

The Astro config uses `site: 'https://dehanyuan.github.io'` and `base: '/'`. Update the workflow branch if your default branch changes. No secrets or server runtime are required.

## Verified paper project

`/projects/force-decomposition-of-vortex/` presents the supplied Ocean Engineering paper with three interactive modules: the printed equations (13)–(15), a chart transcribed from Figure 5’s explicit labels, and a four-case Figure 7–10 explorer. KaTeX and its fonts are bundled locally. The explanatory SVG is marked `Interactive schematic`; the homepage tandem-plate Canvas is described as qualitative in its accessible description and verification notes. Neither is a numerical simulation or a measurement.

All real-paper content is in `forceDecomposition` in `src/data/projects.ts`. The `Project` union separates real-paper data from example-paper metrics. The sample layout remains available as unused scaffolding; no example projects are published. Both verified papers are discoverable via the `Vortex Dynamics` filter.

See `docs/force-decomposition-verification.md` for authors, publication details, every displayed equation, the complete numeric transcription, crop provenance, source ambiguities, TODOs, and the implementation file list. Original PDFs, source hashes, extracted full text, full-page renders, and the crop-coordinate manifest stay in ignored local folders.

`npm run build` performs privacy checks before building and verifies output links, anchors, CSS/font references, and private-file exclusions afterwards. Run `npm run check:site` to repeat these checks on an existing `dist/`. No source PDFs or extraction tools are needed for deployment: the public site builds entirely from verified data and the seven selected WebP crops and 24 selected PNG crops.

The real paper’s homepage preview animates the tandem flexible-plate geometry of Figure 1 with the leading-edge heave phase lag from Equation (1), set to the paper’s 90° case. Its plate-centerline bending and advected wake glyphs are qualitative; playback speed and drawing coordinates are editorial choices. Preview metadata is in `forceDecomposition.preview`. The animation pauses offscreen or in a hidden tab, respects reduced motion, and retains the selected source image as a no-JavaScript/Canvas fallback. The whole card continues to link to the project page.

## Tandem force methods: diagnostics essay

`/projects/tandem-plate-force-methods/` is a separate six-act editorial page: phase-wake switcher, three blind tests, draggable control volume, VP/VF comparison arena, conditional method advisor, and folded appendices with BibTeX. It retains the previous paper’s animated homepage preview and uses the new paper’s Figure 3 as its own cover.

Edit `tandemForceMethods` in `src/data/projects.ts` for the metadata, all 20 equations, captions, qualitative explanations, eight parameters, coordinate calibrations and 12 advisor rules. UI lives in `src/components/diagnostics/`; its dual-track palette is scoped in `src/styles/diagnostics.css`. The route dispatches on the typed project `kind`.

The homepage lists only verified papers; placeholder projects are no longer published. The force-methods card shows a qualitative tandem-wake animation with a sweeping control-volume boundary and Eq. (13) below, without a number or added caption.

The workbench overlays a calibrated cursor on the original Figure 8(a) or 12(b). It provides no invented numeric force-component series. Figure 3 is only a spatial reference; the control-volume right boundary is limited to Xw = 30, with integer positions from 9 through 30. Its displayed image window is clipped from the source at x/c = 0…30, y/c = −4…4. The near/far arena’s 8/17 toggle is independent of this slider. The blind test uses only normalized Figure 10 profiles, preserving their different original axis ranges.

See `docs/tandem-plate-force-methods-verification.md` for a complete human verification checklist, all 24 public PNG crops, coordinate provenance and limitations. Source PDFs, full text, 250-DPI full-page renders and extraction scripts remain ignored under `papers_raw/`. The Paper link uses the official DOI with **2025.104450**, while the publication and BibTeX year remain **2026**. No public Code link is supplied.

The force-methods preview uses its own Canvas (`ForceMethodsPreview.tsx`): a wide wake overview, closed vorticity contours and a scanning boundary, distinct from the first paper’s larger plate/spiral illustration. Geometry uses A/L = 0.5, D/L = 6.7 and the paper’s +ψ phase convention at 90°. Playback, bending and wake glyphs are qualitative. Its accessible description identifies it as a conceptual illustration, with no added visible caption or equation number. It pauses offscreen/when hidden, provides a reduced-motion still and retains the original image as a no-JavaScript fallback.

## Active Aeroacoustic Control Studio

`/projects/drl-flow-noise-control/` presents the Physics of Fluids paper with a separate seven-section studio and horizontal navigation. Its homepage card and interactive Hero share `ThreeCylinderPinballCanvas` with `card`/`hero` variants. Model, author information, all eight equations, Table I/II, captions, strategy explanations and manuscript links live in `drlFlowNoise` in `src/data/projects.ts`. The studio’s scoped styles and components are under `src/styles/aeroacoustics.css` and `src/components/aeroacoustics/`.

The Canvas visualizes mechanisms; no real-time CFD, learned-policy actions or numerical sound/force predictions are claimed. Exact Table II values drive the SVG charts and readable table. Pressure-RL shows only its separately reported test statistic and source figures, never a manufactured fourth Table II row. The 12-frame player uses actual Figure 12 snapshots at 2 fps, with manual stepping, reduced-motion controls and automatic offscreen/hidden-tab pause. Original color scales remain intact.

The new paper links to its official DOI; no publisher PDF or private intermediate is distributed. See `docs/drl-flow-noise-control-verification.md` for source provenance, every rendered formula/number, the 34 selected PNG assets and remaining optional TODOs. Existing deployment settings, CV privacy, previous project animations and the Xw≤30 workbench are retained.
