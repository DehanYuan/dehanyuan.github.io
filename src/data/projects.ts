export interface ProjectBase {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  venue: string;
  authors: string;
  tags: string[];
  cover: string;
  coverAlt: string;
  pdf: string | null;
  codeUrl?: string;
  bibtex: string;
  abstract: string;
}
export interface SampleProject extends ProjectBase {
  kind: "sample";
  video: string | null;
  metrics: {
    value: number;
    suffix: string;
    label: string;
    decimals?: number;
  }[];
  comparison: {
    before: string;
    after: string;
    beforeLabel: string;
    afterLabel: string;
    caption: string;
  };
}
export interface PaperFigure {
  src: string;
  alt: string;
  caption: string;
  source: string;
  width: number;
  height: number;
}
export interface PaperEquation {
  number: string;
  tex: string;
  description: string;
  source: string;
}
export interface EquationTerm {
  id: "evolution" | "viscosity" | "domain";
  title: string;
  tex: string;
  description: string;
  role: string;
  source: string;
}
export interface PhaseDatum {
  phase: number;
  minimum: number;
  mean: number;
}
export interface ForceDecompositionProject extends ProjectBase {
  kind: "force-decomposition";
  preview: {
    phaseDegrees: number;
    amplitudeRatio: number;
    label: string;
    description: string;
    source: string;
  };
  doi: string;
  onlineDate: string;
  publication: string;
  figures: {
    hero: PaperFigure;
    chart: PaperFigure;
    reconstruction: PaperFigure;
  };
  equations: PaperEquation[];
  definitions: { tex: string; explanation: string; source: string }[];
  terms: EquationTerm[];
  phaseData: PhaseDatum[];
  cases: {
    phase: number;
    title: string;
    explanation: string;
    figure: PaperFigure;
  }[];
  highlights: {
    value?: number;
    decimals?: number;
    suffix?: string;
    display?: string;
    label: string;
    detail: string;
    source: string;
  }[];
  narrative: {
    id: string;
    label: string;
    title: string;
    paragraphs: string[];
    source: string;
  }[];
}
export type Project =
  | SampleProject
  | ForceDecompositionProject
  | TandemForceMethodsProject
  | DrlFlowNoiseProject;
const asset = "/projects/force-decomposition-of-vortex/";

// Verified against the supplied PDF and page renders. No generated measurements.
// TODO (optional): add codeUrl only if a public repository becomes available.
// TODO (optional): add a separately authorized open-access Paper URL if available.
export const forceDecomposition: ForceDecompositionProject = {
  kind: "force-decomposition",
  slug: "force-decomposition-of-vortex",
  preview: {
    phaseDegrees: 90,
    amplitudeRatio: 0.5,
    label: "TANDEM FLEXIBLE PLATES / ψ = 90°",
    description:
      "Conceptual animation of two tandem flexible plates in a left-to-right uniform flow. Their leading edges stay horizontally fixed and heave with a 90-degree phase lag while the plates bend. Alternating vortices from the front plate advect toward the rear plate and interact with its wake. The animated deformation and wake are qualitative, not CFD results.",
    source:
      "Figure 1 and Equation (1), PDF p. 2; A = 0.5, p. 3; 90° case, pp. 5–6",
  },
  title:
    "Force decomposition of vortex–plate interaction via dynamic mode decomposition",
  subtitle:
    "Connecting wake structures to propulsive force. Dynamic mode decomposition and vortex dynamics reveal how phase-dependent interactions change thrust on a tandem flexible plate.",
  year: "2025",
  venue: "Ocean Engineering · Published research paper",
  publication: "Ocean Engineering 315 (2025), 119757",
  onlineDate: "21 November 2024",
  authors: "Dehan Yuan, LinLin Kang, Guangmin Dai, Mingming Ge, Dixia Fan",
  tags: [
    "Vortex Dynamics",
    "Dynamic Mode Decomposition",
    "Vortex–body Interaction",
    "Collective Locomotion",
  ],
  cover: `${asset}cover-flow.webp`,
  coverAlt:
    "Two tandem flexible plates, their vorticity field, and the rear-plate integration domain, reproduced from Figure 3",
  doi: "10.1016/j.oceaneng.2024.119757",
  pdf: "https://doi.org/10.1016/j.oceaneng.2024.119757",
  abstract:
    "The study examines two tandem flexible plates flapping in a uniform flow. Combining dynamic mode decomposition with vortex dynamics connects the rear plate’s force to surrounding flow structures. A locked-vortex interaction reduces leading-edge suction and thrust; low-frequency modes dominate time-averaged force, while higher-frequency modes remain important to instantaneous force.",
  bibtex: `@article{yuan2025force,
  title   = {Force decomposition of vortex–plate interaction via dynamic mode decomposition},
  author  = {Yuan, Dehan and Kang, LinLin and Dai, Guangmin and Ge, Mingming and Fan, Dixia},
  journal = {Ocean Engineering},
  volume  = {315},
  pages   = {119757},
  year    = {2025},
  doi     = {10.1016/j.oceaneng.2024.119757}
}`,
  figures: {
    hero: {
      src: `${asset}cover-flow.webp`,
      width: 1830,
      height: 630,
      alt: "Original vorticity distribution with front and rear plates and a red integration-domain boundary",
      caption:
        "The wake links the two plates. The outlined analysis domain isolates the rear plate for force estimation; its printed bounds are x ∈ [6, 25] and y ∈ [−3.5, 3.5]. Original scientific colors are preserved.",
      source: "Figure 3 · PDF p. 4",
    },
    chart: {
      src: `${asset}phase-force-source.webp`,
      width: 1050,
      height: 840,
      alt: "Published Figure 5 with labeled minimum and mean horizontal forces at ten phase angles",
      caption:
        "The source plot prints minimum horizontal forces on the bars and mean horizontal forces in green. The interactive chart transcribes these labels, not points estimated from curve pixels.",
      source: "Figure 5 · PDF p. 5",
    },
    reconstruction: {
      src: `${asset}reconstruction.webp`,
      width: 1770,
      height: 615,
      alt: "Published reconstruction comparison: 19 modes, 50 modes, all modes, and the original vorticity field",
      caption:
        "Reconstructed vorticity fields using 19, 50, and all modes retain reported energy shares of 58.98%, 96.97%, and 99.76%, respectively. The fourth panel is the original field.",
      source: "Figure 12 · PDF p. 7; §4.2 · p. 6",
    },
  },
  equations: [
    {
      number: "13",
      tex: String.raw`\boldsymbol{F}(t)=-\int_V\boldsymbol{x}\times\left[\frac{\mathrm{d}\boldsymbol{\omega}}{\mathrm{d}t}-\mu\nabla^2\boldsymbol{\omega}\right]\mathrm{d}V`,
      description:
        "Force from the evolution of the vorticity field within the analysis domain.",
      source: "Equation (13) · PDF p. 4",
    },
    {
      number: "14",
      tex: String.raw`\boldsymbol{\omega}(\boldsymbol{x},t)=\sum_i\boldsymbol{\omega}_i(\boldsymbol{x},t)`,
      description:
        "The original vorticity field is represented as a linear combination of modes.",
      source: "Equation (14) · PDF p. 4",
    },
    {
      number: "15",
      tex: String.raw`\boldsymbol{F}_i(t)=-\int_V\boldsymbol{x}\times\left[\frac{\mathrm{d}\boldsymbol{\omega}_i}{\mathrm{d}t}-\mu\nabla^2\boldsymbol{\omega}_i\right]\mathrm{d}V`,
      description:
        "The corresponding force expression for an individual vorticity mode.",
      source: "Equation (15) · PDF p. 4",
    },
  ],
  definitions: [
    {
      tex: String.raw`\frac{\mathrm{d}}{\mathrm{d}t}=\frac{\partial}{\partial t}+\boldsymbol{u}\cdot\nabla`,
      explanation:
        "Material derivative: local evolution and transport by the velocity field.",
      source: "Below Equation (11) · PDF p. 4",
    },
    {
      tex: String.raw`f^*=f/f_c`,
      explanation:
        "Modal frequency normalized by the plate’s flapping frequency.",
      source: "§4.2 · PDF p. 6",
    },
  ],
  terms: [
    {
      id: "evolution",
      title: "Vorticity evolution",
      tex: String.raw`\frac{\mathrm{d}\boldsymbol{\omega}_i}{\mathrm{d}t}`,
      description:
        "The material rate of change follows the vorticity mode through the flow. It includes local time dependence and advection; it is not just a partial time derivative.",
      role: "Connects evolution within V to the mode’s force contribution. The outer minus sign and position-vector cross product remain part of the full expression.",
      source: "Equations (11), (13), (15) · PDF p. 4",
    },
    {
      id: "viscosity",
      title: "Viscous term",
      tex: String.raw`-\mu\nabla^2\boldsymbol{\omega}_i`,
      description:
        "The vorticity Laplacian appears with a minus sign inside the brackets. The printed coefficient μ is retained exactly as in the paper.",
      role: "Accounts for the viscous term in this force expression. Its sign must be read together with the minus sign outside the integral; this schematic does not measure its magnitude.",
      source: "Equation (15) · PDF p. 4",
    },
    {
      id: "domain",
      title: "Domain & moment arm",
      tex: String.raw`-\int_V\boldsymbol{x}\times(\cdot)\,\mathrm{d}V`,
      description:
        "The position vector x weights the cross product over V. The paper defines V as the union of the body-force region and the fluid region, bounded by Σ.",
      role: "The selected rear-plate domain in Figure 3 spans x ∈ [6, 25], y ∈ [−3.5, 3.5]. Its boundary is a control-region choice, not a separate measured force component.",
      source: "Figure 3 and Equations (12)–(15) · PDF p. 4",
    },
  ],
  phaseData: [
    { phase: 0, minimum: -4.04, mean: 0.27 },
    { phase: 45, minimum: -10.34, mean: -2.54 },
    { phase: 90, minimum: -12.72, mean: -3.04 },
    { phase: 125, minimum: -10.7, mean: -1.87 },
    { phase: 150, minimum: -8.21, mean: -0.85 },
    { phase: 180, minimum: -5.13, mean: 0.51 },
    { phase: 225, minimum: 0.19, mean: 3.11 },
    { phase: 270, minimum: 3.24, mean: 4.64 },
    { phase: 315, minimum: 1.54, mean: 4.07 },
    { phase: 360, minimum: -4.04, mean: 0.27 },
  ],
  cases: [
    {
      phase: 0,
      title: "An inhibited leading edge",
      explanation:
        "At the minimum horizontal-force moment, the plate generates thrust, but less than at 90° or 180°. The paper links this to suppression of the effective leading-edge angle by the induced velocity.",
      figure: {
        src: `${asset}case-phase-0.webp`,
        width: 1050,
        height: 960,
        alt: "Four published flow and force-contribution panels at phase 0 degrees",
        caption:
          "(a) Pressure; (b) surrounding vorticity; (c) local vorticity and velocity near the leading edge; (d) flow-structure contribution to horizontal force. Blue indicates thrust and red indicates drag in panel (d).",
        source: "Figure 7 · PDF p. 6; discussion · p. 5",
      },
    },
    {
      phase: 90,
      title: "Slipping between vortex cores",
      explanation:
        "The rear plate passes near the edges of the incoming vortices. The induced velocity enhances leading-edge suction, supporting stronger thrust than in the locked-vortex case.",
      figure: {
        src: `${asset}case-phase-90.webp`,
        width: 1050,
        height: 960,
        alt: "Four published flow and force-contribution panels at phase 90 degrees",
        caption:
          "Pressure, surrounding vorticity, local leading-edge flow, and horizontal-force contribution at this case’s minimum-force moment. Panel order follows Figure 8.",
        source: "Figure 8 · PDF p. 6; discussion · p. 5",
      },
    },
    {
      phase: 180,
      title: "A contrasting thrust-producing case",
      explanation:
        "The paper compares the pressure field, leading-edge flow, and force-contribution distribution with the other phase conditions at each case’s minimum horizontal force.",
      figure: {
        src: `${asset}case-phase-180.webp`,
        width: 1050,
        height: 990,
        alt: "Four published flow and force-contribution panels at phase 180 degrees",
        caption:
          "Pressure, surrounding vorticity, local leading-edge flow, and horizontal-force contribution. Each case is shown at its own minimum-force moment, not at a shared time.",
        source: "Figure 9 · PDF p. 6; discussion · p. 5",
      },
    },
    {
      phase: 270,
      title: "The locked-vortex state",
      explanation:
        "The rear plate’s path enters the vortex core. The paper attributes the degraded thrust performance to weakened leading-edge suction compared with the 90° interaction.",
      figure: {
        src: `${asset}case-phase-270.webp`,
        width: 1050,
        height: 960,
        alt: "Four published flow and force-contribution panels at phase 270 degrees",
        caption:
          "Pressure, surrounding vorticity, local leading-edge flow, and horizontal-force contribution for the locked-vortex case. Original color scales are preserved independently in every panel.",
        source: "Figure 10 · PDF p. 6; discussion · p. 5",
      },
    },
  ],
  highlights: [
    {
      value: -3.04,
      decimals: 2,
      label: "Mean Fₓ at ψ = 90°",
      detail:
        "The same case reaches a minimum instantaneous Fₓ of −12.72. Negative Fₓ denotes thrust in the paper’s convention.",
      source: "Figure 5 · PDF p. 5; §3 · p. 4",
    },
    {
      value: 96.97,
      decimals: 2,
      suffix: "%",
      label: "Energy share with 50 modes",
      detail:
        "A reported flow-field reconstruction energy share, not a force-prediction accuracy percentage.",
      source: "Figure 12 · PDF p. 7; §4.2 · p. 6",
    },
    {
      display: "f* = 0, 1",
      label: "Dominant mean-force modes",
      detail:
        "Low-frequency modes dominate the time-averaged force. Higher-frequency modes still matter to instantaneous force.",
      source: "§4.3 · PDF p. 9; conclusions · p. 11",
    },
  ],
  narrative: [
    {
      id: "motivation",
      label: "The question",
      title: "When does a wake become useful?",
      paragraphs: [
        "A following flexible plate encounters vortices shed by its upstream neighbor. Changing the phase lag changes whether it passes between vortex cores or through them—and changes the resulting propulsive force.",
        "The study uses a two-dimensional, tandem-plate model. DMD extracts coherent flow information; vortex-based force estimation relates that information to the force on the rear plate.",
      ],
      source: "Abstract · p. 1; §§2–3 · pp. 2–5",
    },
    {
      id: "framework",
      label: "The framework",
      title: "From vorticity modes to force.",
      paragraphs: [
        "The method combines dynamic mode decomposition with an impulse-based force expression. Vorticity is expressed as a sum of modes, and the corresponding force is evaluated for each mode using the paper’s integration domain.",
        "The explorer below separates the notation for reading; it does not claim independent experimental measurements of its highlighted terms.",
      ],
      source: "§§2.2–2.3 · pp. 3–4",
    },
    {
      id: "results",
      label: "The mechanism",
      title: "Mean force and peak force tell different stories.",
      paragraphs: [
        "The paper finds maximum mean thrust at 90° and maximum mean drag at 270°. The phase dependence of the f* = 1 contribution closely follows the mean-force trend.",
        "Modes above f* = 1 can still produce substantial instantaneous fluctuations even when their time-averaged contribution is close to zero. A low mean contribution does not imply an unimportant instantaneous role.",
      ],
      source: "§4.3 · p. 9; conclusions · p. 11",
    },
  ],
};

export interface MethodsFigure extends PaperFigure {
  /** Pixel calibration of the published plotting rectangle, not the outer image. */
  plot?: {
    left: number;
    top: number;
    right: number;
    bottom: number;
    xTicks: [number, number];
    tickPixels: [number, number];
  };
}
export interface AdvisorRule {
  equation: string;
  track: "vp" | "vf";
  status: "supported" | "conditional" | "insufficient";
  reason: string;
  tradeoff: string;
  source: string;
}
export interface TandemForceMethodsProject extends ProjectBase {
  preview: {
    phaseDegrees: number;
    amplitudeRatio: number;
    spacingRatio: number;
    boundaryMin: number;
    boundaryMax: number;
    description: string;
  };
  kind: "tandem-force-methods";
  publication: string;
  doi: string;
  onlineDate: string;
  question: string;
  authorDetails: {
    name: string;
    affiliation: string;
    corresponding?: boolean;
  }[];
  affiliations: { marker: string; text: string }[];
  parameters: string[];
  figures: Record<string, MethodsFigure>;
  phases: { phase: number; figure: string; summary: string }[];
  profiles: { phase: number; figure: string }[];
  equations: PaperEquation[];
  forceDefinitions: { tex: string; description: string }[];
  blindTests: {
    id: string;
    title: string;
    hint: string;
    figures: string[];
    choices: { id: string; label: string }[];
    answer: string;
    reveal: string;
    source: string;
  }[];
  modes: {
    id: "vp" | "vf";
    label: string;
    equation: string;
    phase: number;
    figure: string;
    total: string;
    intervals: { until: number; title: string; text: string }[];
  }[];
  arena: {
    track: "vp" | "vf";
    title: string;
    equation: string;
    figures: [string, string];
    near: string;
    far: string;
  }[];
  comparison: { dimension: string; vp: string; vf: string }[];
  advisor: {
    data: { id: string; label: string }[];
    coverage: { id: string; label: string }[];
    goal: { id: string; label: string }[];
    rules: Record<string, AdvisorRule>;
  };
  acts: { id: string; label: string; title: string; introduction: string }[];
  sourceNotes: string[];
  uiNotes: {
    blindCaption: string;
    profileGallery: string;
    spatialReference: string;
    sourceCursor: string;
    meanProducts: string;
  };
  appendixNotes: { a: string; b: string; conclusion: string };
}
const methodsAsset = "/projects/tandem-plate-force-methods/";
const mf = (
  name: string,
  page: number,
  width: number,
  height: number,
  caption: string,
  alt = caption,
): MethodsFigure => ({
  src: `${methodsAsset}${name}.png`,
  source: `${name.startsWith("figB") ? "Figure B.1" : "Figure " + name.match(/^fig(\d+)/)?.[1] + (name.match(/_([a-f])$/)?.[1] ? "(" + name.match(/_([a-f])$/)![1] + ")" : "")} · PDF p. ${page}`,
  width,
  height,
  caption,
  alt,
});

// Verified against the supplied 2026 paper, including the PLUS sign in Eq. (1).
// TODO (optional): add codeUrl only when an actual public repository is available.
// TODO (optional): add an authorized open-access manuscript link; never publish the source PDF.
export const tandemForceMethods: TandemForceMethodsProject = {
  preview: {
    phaseDegrees: 90,
    amplitudeRatio: 0.5,
    spacingRatio: 6.7,
    boundaryMin: 9,
    boundaryMax: 30,
    description:
      "Conceptual illustration: two tandem flexible plates in a 90-degree phase-lag flow, with advecting vorticity contours and a sweeping control-volume boundary. Geometry follows Figure 1 and Equation (1); wake glyphs and playback are qualitative, not simulated measurements.",
  },
  kind: "tandem-force-methods",
  slug: "tandem-plate-force-methods",
  title:
    "Evaluation of calculation methods for time-averaged hydrodynamic forces on tandem flapping flexible plates: Velocity–pressure integration versus vorticity-based formulations",
  subtitle:
    "Can a wake velocity profile tell thrust from drag? And when should we trade pressure for vorticity?",
  question:
    "Can a wake velocity profile tell thrust from drag? And when should we trade pressure for vorticity?",
  authors: "Dehan Yuan, LinLin Kang, Weicheng Cui, Dixia Fan",
  authorDetails: [
    { name: "Dehan Yuan", affiliation: "b" },
    { name: "LinLin Kang", affiliation: "a", corresponding: true },
    { name: "Weicheng Cui", affiliation: "b" },
    { name: "Dixia Fan", affiliation: "b", corresponding: true },
  ],
  affiliations: [
    {
      marker: "a",
      text: "Hangzhou International Innovation Institute, Beihang University, Hangzhou, China",
    },
    {
      marker: "b",
      text: "Key Laboratory of Coastal Environment and Resources of Zhejiang Province, School of Engineering, Westlake University, Hangzhou, China",
    },
  ],
  year: "2026",
  venue: "Journal of Fluids and Structures · Published research paper",
  publication: "Journal of Fluids and Structures · Vol. 140 (2026) 104450",
  onlineDate: "6 November 2025",
  doi: "10.1016/j.jfluidstructs.2025.104450",
  pdf: "https://doi.org/10.1016/j.jfluidstructs.2025.104450",
  tags: [
    "Vortex Dynamics",
    "Time-averaged Force",
    "Vortex–body Interaction",
    "Collective Locomotion",
  ],
  cover: `${methodsAsset}fig3_vorticity_panorama.png`,
  coverAlt:
    "Published tandem-plate wake from Figure 3 of the 2026 force-methods study",
  abstract:
    "The paper tests whether a time-averaged wake velocity profile can determine hydrodynamic force, then compares velocity–pressure and vorticity-based formulations. The wake profile alone is insufficient: pressure, control-volume selection, and the available spatial field matter. The two formulations offer different diagnostic advantages rather than a universal winning method.",
  bibtex: `@article{yuan2026evaluation,
  title = {Evaluation of calculation methods for time-averaged hydrodynamic forces on tandem flapping flexible plates: Velocity-pressure integration versus vorticity-based formulations},
  author = {Yuan, Dehan and Kang, LinLin and Cui, Weicheng and Fan, Dixia},
  journal = {Journal of Fluids and Structures},
  volume = {140},
  pages = {104450},
  year = {2026},
  issn = {0889-9746},
  doi = {10.1016/j.jfluidstructs.2025.104450},
  publisher = {Elsevier}
}`,
  parameters: [
    "Re = 200",
    "K = 0.8",
    "S = 1000",
    "M = 0.2",
    "A/L = 0.5",
    "D/L = 6.7",
    "G/L = 5.7",
    "45L × 30L",
  ],
  figures: {
    schematic: mf(
      "fig1_tandem_schematic",
      2,
      980,
      240,
      "Two flexible plates driven in heave with fixed horizontal leading-edge positions. D is leading-edge spacing; G is the stationary gap.",
    ),
    control: mf(
      "fig2_control_volume",
      4,
      650,
      420,
      "The control volume and outward normals. S₁ is the inlet, S₂/S₃ are the side boundaries, and W is the wake section.",
    ),
    panorama: {
      ...mf(
        "fig3_vorticity_panorama",
        5,
        1490,
        515,
        "Published partial vorticity field. The calibrated display window is x/c = 0…30 and y/c = −4…4; this is a spatial reference, not a new flow solution for the selected workbench mode.",
      ),
      plot: {
        left: 160,
        top: 22,
        right: 1444,
        bottom: 451,
        xTicks: [0, 30],
        tickPixels: [160, 1444],
      },
    },
    instant: mf(
      "fig4_instant_force",
      5,
      820,
      640,
      "Instantaneous horizontal forces over t = 10…11. The 90° rear plate has large fluctuations; 270° remains in the drag range with smaller fluctuations.",
    ),
    phase0: mf(
      "fig5_a",
      6,
      745,
      550,
      "ψ = 0°, t = 10: the rear plate moves between stronger incoming vortex cores.",
    ),
    phase90: mf(
      "fig5_b",
      6,
      735,
      550,
      "ψ = 90°, t = 10: the rear plate passes near vortex-core edges.",
    ),
    phase180: mf(
      "fig5_c",
      6,
      745,
      550,
      "ψ = 180°, t = 10: a contrasting wake-interaction condition.",
    ),
    phase270: mf(
      "fig5_d",
      6,
      735,
      550,
      "ψ = 270°, t = 10: the rear leading edge aligns with a main vortex core, the locked-vortex state.",
    ),
    vpNear: mf(
      "fig7_a",
      7,
      730,
      595,
      "Velocity and static-pressure perturbation contributions at Xw = 8. The near-field velocity contribution tracks the phase trend, but pressure remains necessary for numerical accuracy.",
    ),
    vpFar: mf(
      "fig7_b",
      7,
      745,
      595,
      "Velocity and static-pressure perturbation contributions at Xw = 17. Contributions change with the selected wake section.",
    ),
    vpScan: {
      ...mf(
        "fig8_a",
        8,
        780,
        605,
        "VP control-volume scan at ψ = 90°. Signed momentum-flux and static-pressure contributions vary, while the reported total remains approximately −3.0.",
      ),
      plot: {
        left: 90,
        top: 34,
        right: 755,
        bottom: 483,
        xTicks: [9, 36],
        tickPixels: [125.5, 741.5],
      },
    },
    phaseScan: mf(
      "fig8_b",
      8,
      800,
      605,
      "Momentum flux, static pressure, and total force across phase lag at Xw = 9. Approximate blind-test force references are read from this source figure.",
    ),
    profile0: mf(
      "fig10_a",
      10,
      480,
      635,
      "ψ = 0°. Dimensionless time-averaged velocity profiles at Xw = 9, 11, 21 and 35; red, blue, black and green respectively.",
    ),
    profile90: mf(
      "fig10_b",
      10,
      485,
      642,
      "ψ = 90°. Dimensionless profiles. The green curve is Xw = 35; compare shape qualitatively while retaining the original axis range.",
    ),
    profile150: mf(
      "fig10_c",
      10,
      490,
      635,
      "ψ = 150°. The centerline deficit at Xw = 9 and 11 coexists with thrust; the deepest deficit is approximately 0.72 by visual reading, not an exact tabulated sample.",
    ),
    profile180: mf(
      "fig10_d",
      10,
      480,
      645,
      "ψ = 180°. Dimensionless time-averaged velocity profiles; each original axis scale is preserved.",
    ),
    profile225: mf(
      "fig10_e",
      10,
      485,
      645,
      "ψ = 225°. Dimensionless time-averaged velocity profiles; each original axis scale is preserved.",
    ),
    profile270: mf(
      "fig10_f",
      10,
      490,
      655,
      "ψ = 270°. A jet-like profile coexists with strong mean drag. Green identifies Xw = 35; the horizontal scale differs from the 90° panel.",
    ),
    fields: mf(
      "fig11_overview",
      11,
      1590,
      1045,
      "Time-averaged total-pressure and vortex-force fields at ψ = 0°, 90°, 270°. Original field scales are retained.",
    ),
    vfPhase: mf(
      "fig12_a",
      11,
      780,
      600,
      "Vortex-force and total-pressure contributions across phase at Xw = 17. This is the reference for the far-field pressure/weighting comparison.",
    ),
    vfScan: {
      ...mf(
        "fig12_b",
        11,
        790,
        600,
        "VF control-volume scan at ψ = 180°. Opposite-signed contributions peak near Xw = 11, then fluctuate and diminish; the total is approximately +0.5.",
      ),
      plot: {
        left: 86,
        top: 33,
        right: 753,
        bottom: 479,
        xTicks: [9, 36],
        tickPixels: [122.5, 740.5],
      },
    },
    vfNear: mf(
      "fig13_a",
      12,
      775,
      605,
      "Pressure-free vorticity form at Xw = 8. Neither the vortex-force nor position-weighted term alone follows the full force trend reliably.",
    ),
    vfFar: mf(
      "fig13_b",
      12,
      790,
      605,
      "Pressure-free vorticity form at Xw = 17. The position-weighted term is close to the total-pressure contribution in Figure 12(a).",
    ),
    continuity: mf(
      "figB1_continuity",
      14,
      1635,
      1300,
      "Vorticity contours and velocity profiles at t/T = 0.03, 0.24, 0.52. The paper discusses continuity across a zero-thickness moving plate, with leading/trailing-edge singularities excluded.",
    ),
  },
  phases: [
    {
      phase: 0,
      figure: "phase0",
      summary:
        "Between incoming vortex cores; the mean force is near zero / weak drag.",
    },
    {
      phase: 90,
      figure: "phase90",
      summary:
        "Near vortex-core edges; strong thrust excursions and large force fluctuations.",
    },
    {
      phase: 180,
      figure: "phase180",
      summary:
        "A different encounter between the rear plate and the incident wake.",
    },
    {
      phase: 270,
      figure: "phase270",
      summary:
        "Locked vortex: leading edge aligned with the main core; drag throughout the cycle, with small fluctuations.",
    },
  ],
  profiles: [
    { phase: 0, figure: "profile0" },
    { phase: 90, figure: "profile90" },
    { phase: 150, figure: "profile150" },
    { phase: 180, figure: "profile180" },
    { phase: 225, figure: "profile225" },
    { phase: 270, figure: "profile270" },
  ],
  equations: [
    {
      number: "1",
      tex: String.raw`y_1(t)=A\cos(2\pi ft),\qquad y_2(t)=A\cos(2\pi ft+\psi)`,
      description:
        "Prescribed heave; the rear-plate phase uses a plus sign in this paper.",
      source: "PDF p. 2",
    },
    {
      number: "2",
      tex: String.raw`\frac{\partial\boldsymbol{u}}{\partial t}+\boldsymbol{u}\cdot\nabla\boldsymbol{u}=-\frac{1}{\rho}\nabla p+\frac{\mu}{\rho}\nabla^2\boldsymbol{u}+\boldsymbol{f}`,
      description: "Incompressible-flow momentum equation.",
      source: "PDF p. 2",
    },
    {
      number: "3",
      tex: String.raw`\nabla\cdot\boldsymbol{u}=0`,
      description: "Incompressibility.",
      source: "PDF p. 3",
    },
    {
      number: "4",
      tex: String.raw`\rho_l\frac{\partial^2\boldsymbol{X}}{\partial t^2}-\frac{\partial}{\partial s}\left[Eh\left(1-\left|\frac{\partial\boldsymbol{X}}{\partial s}\right|^{-1}\right)\frac{\partial\boldsymbol{X}}{\partial s}\right]+EI\frac{\partial^4\boldsymbol{X}}{\partial s^4}=\boldsymbol{F}_s`,
      description: "Flexible-plate structural equation.",
      source: "PDF p. 3",
    },
    {
      number: "5",
      tex: String.raw`\begin{aligned}\boldsymbol{F}&=-\frac{\partial}{\partial t}\int_V\rho\boldsymbol{u}\,\mathrm{d}V+\int_\Sigma(-p\boldsymbol{n}+\mu\boldsymbol{\omega}\times\boldsymbol{n}-\rho\boldsymbol{u}\boldsymbol{u}\cdot\boldsymbol{n})\,\mathrm{d}S\\&=-\frac{\partial}{\partial t}\int_V\rho\boldsymbol{u}\,\mathrm{d}V+\int_\Sigma[-(p-p_\infty)\boldsymbol{n}+\mu\boldsymbol{\omega}\times\boldsymbol{n}-\rho(\boldsymbol{u}-\boldsymbol{U})\boldsymbol{u}\cdot\boldsymbol{n}]\,\mathrm{d}S\end{aligned}`,
      description:
        "Control-volume force balance and equivalent perturbation form.",
      source: "PDF p. 3",
    },
    {
      number: "6",
      tex: String.raw`\boldsymbol{F}=-\frac{\partial}{\partial t}\int_V\rho\boldsymbol{u}\,\mathrm{d}V+\int_\Sigma[-(p-p_\infty)\boldsymbol{n}-\rho\boldsymbol{v}\boldsymbol{u}\cdot\boldsymbol{n}]\,\mathrm{d}S`,
      description:
        "The stated high-Reynolds-number simplification; v = u − U is the disturbed velocity.",
      source: "PDF p. 3",
    },
    {
      number: "7",
      tex: String.raw`F_x=-\frac{\partial}{\partial t}\int_V\rho u\,\mathrm{d}V-\int_{S_1}\frac{\partial\phi}{\partial t}\,\mathrm{d}S+\int_W[-(p-p_\infty)-\rho u'u]\,\mathrm{d}S`,
      description:
        "Horizontal force under the stated far-boundary assumptions.",
      source: "PDF p. 3",
    },
    {
      number: "8",
      tex: String.raw`\overline{F}_x=\int_W[-\overline{(p-p_\infty)}-\overline{\rho u'u}]\,\mathrm{d}S`,
      description:
        "VP wake-section form: pressure and velocity-product perturbations are both retained.",
      source: "PDF p. 3",
    },
    {
      number: "9",
      tex: String.raw`\overline{\boldsymbol{F}}=\frac{1}{T}\int_0^T\left[\int_\Sigma(-p\boldsymbol{n}+\mu\boldsymbol{\omega}\times\boldsymbol{n}-\rho\boldsymbol{u}\boldsymbol{u}\cdot\boldsymbol{n})\,\mathrm{d}S\right]\mathrm{d}t`,
      description: "Periodic full-boundary velocity–pressure force balance.",
      source: "PDF p. 4",
    },
    {
      number: "10",
      tex: String.raw`\int_\Sigma\rho\boldsymbol{u}\boldsymbol{u}\cdot\boldsymbol{n}\,\mathrm{d}S=\int_V\rho\boldsymbol{\omega}\times\boldsymbol{u}\,\mathrm{d}V+\int_V\nabla\left(\frac{1}{2}\rho|\boldsymbol{u}|^2\right)\mathrm{d}V`,
      description: "Momentum-flux identity used in the vortical formulation.",
      source: "PDF p. 4",
    },
    {
      number: "11",
      tex: String.raw`\overline{\boldsymbol{F}}=-\int_V\overline{\rho\boldsymbol{\omega}\times\boldsymbol{u}}\,\mathrm{d}V-\int_\Sigma\overline{P}\boldsymbol{n}\,\mathrm{d}S+\int_\Sigma\mu\overline{\boldsymbol{\omega}}\times\boldsymbol{n}\,\mathrm{d}S`,
      description:
        "VF form with a total-pressure boundary term; this equation is not pressure-free.",
      source: "PDF p. 4",
    },
    {
      number: "12",
      tex: String.raw`\int_\Sigma\overline{P}\boldsymbol{n}\,\mathrm{d}S=-\int_\Sigma\overline{\boldsymbol{x}\times[\boldsymbol{n}\times(\rho\boldsymbol{\omega}\times\boldsymbol{u})]}\,\mathrm{d}S+\int_\Sigma\mu\boldsymbol{x}\times[\boldsymbol{n}\times(\overline{\nabla\times\boldsymbol{\omega}})]\,\mathrm{d}S`,
      description:
        "Periodic-average replacement of the total-pressure boundary integral.",
      source: "PDF p. 4",
    },
    {
      number: "13",
      tex: String.raw`\overline{\boldsymbol{F}}=-\int_V\overline{\rho\boldsymbol{\omega}\times\boldsymbol{u}}\,\mathrm{d}V+\int_\Sigma\overline{\boldsymbol{x}\times[\boldsymbol{n}\times(\rho\boldsymbol{\omega}\times\boldsymbol{u})]}\,\mathrm{d}S+\overline{\boldsymbol{F}}_\mu`,
      description:
        "Pressure-free VF form: vortex-force, position-weighted boundary contribution, and viscous remainder.",
      source: "PDF p. 4",
    },
    {
      number: "A.1",
      tex: String.raw`\int_V\boldsymbol{g}\,\mathrm{d}V=\frac{1}{k}\int_V\boldsymbol{x}\times(\nabla\times\boldsymbol{g})\,\mathrm{d}V-\frac{1}{k}\int_{\partial V}\boldsymbol{x}\times(\boldsymbol{n}\times\boldsymbol{g})\,\mathrm{d}S`,
      description:
        "Derivative-moment identity for a vector field; n = 2 or 3 and k = n − 1.",
      source: "Appendix A · PDF p. 13",
    },
    {
      number: "A.2",
      tex: String.raw`\int_S\Phi\boldsymbol{n}\,\mathrm{d}S=-\frac{1}{k}\int_S\boldsymbol{x}\times(\boldsymbol{n}\times\nabla\Phi)\,\mathrm{d}S+\frac{1}{k}\oint_C\Phi\boldsymbol{x}\times\mathrm{d}\boldsymbol{x}`,
      description:
        "Scalar-field identity; the open surface S is bounded by the closed loop C.",
      source: "Appendix A · PDF p. 13",
    },
    {
      number: "B.1",
      tex: String.raw`\boldsymbol{n}\cdot[\![\boldsymbol{u}]\!]=0,\qquad\boldsymbol{n}\times[\![\boldsymbol{u}]\!]=\boldsymbol{0}`,
      description: "No-through and no-slip continuity conditions.",
      source: "Appendix B · PDF p. 13",
    },
    {
      number: "B.2",
      tex: String.raw`\boldsymbol{n}\cdot[\![\boldsymbol{a}]\!]=0,\qquad\boldsymbol{n}\times[\![\boldsymbol{a}]\!]=\boldsymbol{0}`,
      description: "Continuity of material acceleration.",
      source: "Appendix B · PDF p. 13",
    },
    {
      number: "B.3",
      tex: String.raw`\nabla\boldsymbol{u}=\boldsymbol{n}\boldsymbol{n}\cdot\nabla\boldsymbol{u}+\nabla_\pi\boldsymbol{u}`,
      description: "Normal/tangential decomposition of the velocity gradient.",
      source: "Appendix B · PDF p. 13",
    },
    {
      number: "B.4",
      tex: String.raw`\boldsymbol{u}\cdot\nabla\boldsymbol{u}=u_n\frac{\partial\boldsymbol{u}}{\partial n}+\boldsymbol{u}_\pi\cdot\nabla_\pi\boldsymbol{u}`,
      description: "Convective acceleration in normal/tangential components.",
      source: "Appendix B · PDF p. 13",
    },
    {
      number: "B.5",
      tex: String.raw`[\![\boldsymbol{u}\cdot\nabla\boldsymbol{u}]\!]=u_n[\![\partial\boldsymbol{u}/\partial n]\!]=0`,
      description:
        "With nonzero normal velocity the paper concludes vorticity continuity; leading and trailing edges may be singular.",
      source: "Appendix B · PDF p. 14",
    },
  ],
  forceDefinitions: [
    {
      tex: String.raw`P=p+\tfrac{1}{2}\rho|\boldsymbol{u}|^2`,
      description:
        "Total pressure. Time averages cover the full products printed in the equations.",
    },
    {
      tex: String.raw`\boldsymbol{F}_\mu=\int_\Sigma\mu\{\boldsymbol{\omega}\times\boldsymbol{n}-\boldsymbol{x}\times[\boldsymbol{n}\times(\nabla\times\boldsymbol{\omega})]\}\,\mathrm{d}S`,
      description:
        "Viscous remainder in Eq. (13). Neglecting it requires the paper's stated high-Reynolds-number approximation.",
    },
  ],
  blindTests: [
    {
      id: "a",
      title: "Case A · The deficit",
      hint: "ψ = 150°. Inspect the near-wake centerline at Xw = 9 and 11: the normalized velocity falls below 1, to roughly 0.72 at its deepest point.",
      figures: ["profile150"],
      choices: [
        { id: "thrust", label: "Thrust" },
        { id: "drag", label: "Drag" },
      ],
      answer: "thrust",
      reveal:
        "Thrust. A centerline velocity deficit does not establish mean drag. The missing pressure contribution changes the diagnosis.",
      source: "Figure 10(c), p. 10; discussion, p. 8",
    },
    {
      id: "b",
      title: "Case B · The apparent jet",
      hint: "ψ = 270°. The centerline has a jet-like bulge above the normalized free-stream value. What does that imply for the force?",
      figures: ["profile270"],
      choices: [
        { id: "thrust", label: "Thrust" },
        { id: "drag", label: "Drag" },
      ],
      answer: "drag",
      reveal:
        "Drag—strong drag. A jet-like profile does not prove thrust. The paper also identifies a jet-like ψ = 0° case with near-zero / weak mean drag.",
      source: "Figures 8(b) and 10(f), pp. 8, 10",
    },
    {
      id: "c",
      title: "Case C · Similar far wakes",
      hint: "Compare the GREEN Xw = 35 curves: left ψ = 90°, right ψ = 270°. Original horizontal-axis ranges differ; compare shape qualitatively, not pixel width.",
      figures: ["profile90", "profile270"],
      choices: [
        { id: "left-thrust", label: "Left thrust · right drag" },
        { id: "right-thrust", label: "Left drag · right thrust" },
      ],
      answer: "left-thrust",
      reveal:
        "Left: strong thrust (≈ −3.0). Right: strong drag (≈ +4.6). Similar far-wake profile shapes can accompany opposite mean-force states. These force values are approximate readings of Figure 8(b), not a new exact dataset.",
      source: "Figures 10(b,f), p. 10; Figure 8(b), p. 8",
    },
  ],
  modes: [
    {
      id: "vp",
      label: "Velocity–Pressure",
      equation: "9",
      phase: 90,
      figure: "vpScan",
      total: "F̄ₓ ≈ −3.0",
      intervals: [
        {
          until: 11,
          title: "Near wake: flux-led balance",
          text: "Near Xw = 9, the static-pressure contribution is comparatively small and the signed momentum-flux term supplies most of the thrust contribution.",
        },
        {
          until: 25,
          title: "Coupled contributions exchange roles",
          text: "The plotted momentum-flux contribution rises toward positive values while the static-pressure contribution becomes more negative. Their signed sum remains approximately constant.",
        },
        {
          until: 35,
          title: "Same force, different attribution",
          text: "Downstream the pressure contribution carries more of the negative force, while the momentum-flux term can be positive. A changed decomposition does not mean a changed total force.",
        },
      ],
    },
    {
      id: "vf",
      label: "Vorticity-Based",
      equation: "11",
      phase: 180,
      figure: "vfScan",
      total: "F̄ₓ ≈ +0.5",
      intervals: [
        {
          until: 11,
          title: "Near-field extrema",
          text: "Near Xw = 11, the vortex-force and total-pressure contributions have opposing extrema. The paper associates this region with the transition from local wake disturbance to downstream dissipation.",
        },
        {
          until: 23,
          title: "Fluctuation and dissipation",
          text: "The signed contributions fluctuate and decrease in magnitude as the wake develops downstream; their total stays close to the same small positive force.",
        },
        {
          until: 35,
          title: "Compact vortical information",
          text: "The plotted components continue to vary weakly downstream. No individual component is a universal substitute for the full mean-force balance.",
        },
      ],
    },
  ],
  arena: [
    {
      track: "vp",
      title: "Velocity–Pressure",
      equation: "8",
      figures: ["vpNear", "vpFar"],
      near: "At Xw = 8, the near-field velocity-perturbation contribution tracks the phase trend reasonably well. Pressure is still needed for accurate force magnitude.",
      far: "At Xw = 17, velocity and pressure contributions redistribute. Wake-section data can close Eq. (8) only with its stated assumptions and required pressure information.",
    },
    {
      track: "vf",
      title: "Vorticity-Based",
      equation: "13",
      figures: ["vfNear", "vfFar"],
      near: "At Xw = 8, neither the vortex-force nor the position-weighted term alone reliably reproduces the force trend. Use the complete expression.",
      far: "At Xw = 17, the position-weighted term is close to the total-pressure contribution in Figure 12(a). Eq. (13) removes the explicit boundary-pressure integral using Appendix A.",
    },
  ],
  comparison: [
    {
      dimension: "Measured quantities",
      vp: "Velocity and static pressure; their periodic products and perturbations.",
      vf: "Velocity, vorticity and spatial derivatives; Eq. (11) also retains total pressure.",
    },
    {
      dimension: "Spatial coverage",
      vp: "Wake section W for Eq. (8); full outer boundary for Eq. (9).",
      vf: "Volume V and boundary Σ, including the position-weighted term.",
    },
    {
      dimension: "Pressure dependency",
      vp: "Pressure is required for force magnitude closure.",
      vf: "Eq. (11) includes pressure. Eq. (13) replaces its boundary integral; pressure physics is not removed.",
    },
    {
      dimension: "Useful diagnostic",
      vp: "Near-field phase trends and velocity/pressure contribution analysis.",
      vf: "Relating vortical structure to mean force when boundary pressure is difficult to measure.",
    },
    {
      dimension: "Decay discussed in the paper",
      vp: "Velocity perturbation O(|x|⁻¹) under the stated two-dimensional far-field assumptions.",
      vf: "Exponential vorticity decay in the paper's discussion; not a universal claim for every flow.",
    },
  ],
  advisor: {
    data: [
      { id: "cfd", label: "Velocity + Pressure (CFD)" },
      { id: "piv", label: "Velocity Only (PIV / Exp.)" },
    ],
    coverage: [
      { id: "wake", label: "Single Wake Plane (W)" },
      { id: "field", label: "Full 2D Field (V & Σ)" },
    ],
    goal: [
      { id: "trend", label: "Quick Phase Trend" },
      { id: "magnitude", label: "Exact Force Magnitude" },
      { id: "mechanism", label: "Vortex-Structure Mechanism" },
    ],
    rules: {},
  },
  acts: [
    {
      id: "question",
      label: "The question",
      title: "Read the wake. Then question the reading.",
      introduction:
        "A diagnostic essay and interactive workbench on two ways to calculate mean force—and the assumptions a wake profile cannot reveal.",
    },
    {
      id: "wake-test",
      label: "The blind test",
      title: "A convincing profile can tell the wrong story.",
      introduction:
        "Choose a force state before revealing each case. The profiles are the paper's dimensionless ū/ū∞ panels, with original scales intact.",
    },
    {
      id: "control-volume",
      label: "The workbench",
      title: "Move the boundary. Watch the explanation change.",
      introduction:
        "The same total force can be assigned very different contributions as the control volume changes. Follow a calibrated cursor across the published plots.",
    },
    {
      id: "arena",
      label: "Two theoretical lenses",
      title: "Different data. Different diagnostic strengths.",
      introduction:
        "Near-field and far-field choices expose the advantages—and limits—of velocity–pressure and vorticity-based force formulations.",
    },
    {
      id: "method-advisor",
      label: "Choose a method",
      title: "Start with the data you can actually measure.",
      introduction:
        "This advisor applies the paper's qualitative recommendations. It does not calculate force, certify accuracy, or close missing measurements.",
    },
    {
      id: "references",
      label: "The derivation",
      title: "Keep the assumptions within reach.",
      introduction:
        "The two appendices explain the derivative-moment transformation and the moving zero-thickness plate's vorticity continuity conditions.",
    },
  ],
  uiNotes: {
    blindCaption:
      "Published normalized profile. Inspect the axes and legend, then choose a force state.",
    profileGallery:
      "These are normalized ū/ū∞ profiles from Figure 10. The original horizontal-axis ranges remain different; no raw-velocity panel is used for a cross-phase numerical comparison. Green = Xw 35; black = Xw 21.",
    spatialReference:
      "Figure 3 supplies the spatial reference at x/c = 0…30, y/c = −4…4. The control-volume boundary is limited to Xw = 30 and extends vertically to y = ±5. Switching theory changes the source plot below, not the phase of this reference field.",
    sourceCursor:
      "Original published plot · cursor only · no digitized component readouts",
    meanProducts:
      "Read the overbar across the entire printed product. The mean of an instantaneous product cannot generally be replaced by the product of mean fields.",
  },
  appendixNotes: {
    a: "The derivative-moment transformation rewrites the total-pressure boundary integral as a position-weighted vortical contribution, leading to Eqs. (12)–(13).",
    b: "For nonzero normal plate velocity, the paper concludes continuity of vorticity across the moving zero-thickness plate. Leading and trailing edges may be singular; a fixed plate with zero normal velocity does not imply the same conclusion.",
    conclusion: String.raw`u_n\ne0\quad\Longrightarrow\quad[\![\boldsymbol{\omega}]\!]=\boldsymbol{0}`,
  },
  sourceNotes: [
    "All force readouts marked ≈ are approximate descriptions of the source plots. No time series or digitized component dataset is generated.",
    "Figure 3 is a spatial reference only. Switching VP/VF plots does not turn that one snapshot into a different phase's simulated field.",
    "Only Figure 10's normalized profiles are used for the cross-phase blind tests. Original plot-axis ranges are retained and remain different between panels.",
    "Averages must cover the full products shown; do not replace an average of instantaneous products with a product of mean fields.",
    "The original figures use x/c and the model uses L; the page preserves the source notation rather than inventing a conversion.",
  ],
};
// Explicit rules cover every combination. These are conditional recommendations,
// not a numerical solver or a claim that sparse velocity data close the balance.
for (const data of ["cfd", "piv"])
  for (const coverage of ["wake", "field"])
    for (const goal of ["trend", "magnitude", "mechanism"]) {
      let rule: AdvisorRule;
      if (data === "piv" && coverage === "wake") {
        rule =
          goal === "trend"
            ? {
                equation: "8",
                track: "vp",
                status: "conditional",
                reason:
                  "Use only the near-field velocity-perturbation contribution as a limited phase-trend diagnostic.",
                tradeoff:
                  "Pressure is missing: the force balance is not closed. This is not a wake-profile-shape test and does not provide exact force magnitude.",
                source: "§4.3, pp. 10–12; §5, p. 13",
              }
            : {
                equation: "13",
                track: "vf",
                status: "insufficient",
                reason:
                  "Expand the measurement to the full 2D field and boundary before applying the pressure-free vortical form.",
                tradeoff:
                  "A single velocity plane cannot supply the volume and position-weighted boundary integrals. No closed force estimate is available with the selected coverage.",
                source: "§4.3, pp. 10–12; §5, p. 13",
              };
      } else if (data === "piv") {
        rule = {
          equation: "13",
          track: "vf",
          status: "supported",
          reason:
            "Relate vortical structure to mean force using velocity/vorticity volume and boundary information, without an explicit pressure boundary integral.",
          tradeoff:
            "Resolve spatial derivatives and include the full balance. Individual terms do not establish phase trends; dropping viscous terms needs the stated approximation. Exactness is not guaranteed by the method label.",
          source: "Eq. (13), p. 4; §4.3, pp. 9–12; §5, p. 13",
        };
      } else if (coverage === "wake") {
        rule = {
          equation: "8",
          track: "vp",
          status: "supported",
          reason:
            goal === "mechanism"
              ? "Diagnose velocity/pressure contributions at the measured wake section."
              : "Use the wake-section perturbation form with both velocity and pressure retained.",
          tradeoff:
            goal === "mechanism"
              ? "A wake plane does not provide the full vortical mechanism. Extend to V and Σ to use Eq. (11) or (13)."
              : "Requires the stated periodic and far-side-boundary assumptions. A velocity profile alone cannot replace the velocity-product and pressure integrals.",
          source: "Eqs. (7)–(8), pp. 3–4; §5, p. 13",
        };
      } else if (goal === "mechanism") {
        rule = {
          equation: "11",
          track: "vf",
          status: "supported",
          reason:
            "Resolve the mean vortex-force contribution and the total-pressure boundary contribution over the measured field.",
          tradeoff:
            "Eq. (11) still includes pressure. Switch to Eq. (13) if replacing that boundary integral, and retain its position-weighted and viscous terms as required.",
          source: "Eqs. (11)–(13), p. 4; §5, p. 13",
        };
      } else {
        rule = {
          equation: "9",
          track: "vp",
          status: "supported",
          reason:
            "Use the complete periodic velocity–pressure balance on the outer control boundary.",
          tradeoff:
            "Requires the full boundary data and periodic averaging, including the viscous term unless its omission is justified. Selecting the equation alone does not ensure exact numerical force.",
          source: "Eq. (9), p. 4; §4.3, p. 10",
        };
      }
      tandemForceMethods.advisor.rules[`${data}|${coverage}|${goal}`] = rule;
    }

export type PinballMode = "baseline" | "pressure" | "balanced" | "manual";
export interface PinballModel {
  domain: [number, number];
  diameter: number;
  mach: number;
  cylinders: { x: number; y: number; label: string }[];
  probes: { x: number; y: number; label: string }[];
  fwh: { left: number; right: number; bottom: number; top: number };
  modes: {
    id: PinballMode;
    label: string;
    description: string;
    rates: [number, number, number];
    strength: number;
    decay: number;
    spread: number;
    angle: number;
  }[];
  cardLabel: string;
  heroLabel: string;
  description: string;
}
export interface StudioFigureGroup {
  id: string;
  label: string;
  figures: string[];
  description: string;
}
export interface AcousticResult {
  id: "initial" | "balanced" | "acoustic";
  label: string;
  color: string;
  values: [number, number, number, number, number, number, number];
}
export interface DrlFlowNoiseProject extends ProjectBase {
  kind: "drl-flow-noise";
  publication: string;
  doi: string;
  onlineDate: string;
  authorDetails: {
    name: string;
    affiliations: string;
    corresponding?: boolean;
  }[];
  affiliations: { marker: string; text: string }[];
  contribution: string;
  parameters: string[];
  pinball: PinballModel;
  figures: Record<string, PaperFigure>;
  equations: PaperEquation[];
  sections: { id: string; label: string; title: string; intro: string }[];
  hyperparameters: { label: string; value: string }[];
  loop: { label: string; detail: string }[];
  loopNote: string;
  validation: StudioFigureGroup[];
  training: StudioFigureGroup[];
  results: AcousticResult[];
  metrics: { label: string; unit: string; max: number }[];
  pressure: {
    before: number;
    after: number;
    description: string;
    source: string;
  };
  tradeoff: string[];
  decomposition: {
    tex: string;
    rows: { tex: string; description: string }[];
    note: string;
  };
  modes: { label: string; figure: string; description: string }[];
  frames: { time: number; figure: string }[];
  wall: { label: string; figure: string; description: string }[];
  limitations: string[];
  notes: string[];
}
const acousticAsset = "/projects/drl-flow-noise-control/";
const af = (
  name: string,
  page: number,
  width: number,
  height: number,
  caption: string,
): PaperFigure => ({
  src: `${acousticAsset}${name}.png`,
  width,
  height,
  caption,
  alt: caption,
  source: `Figure ${name.match(/^fig(\d+)/)?.[1]}${name.match(/_([a-d])$/)?.[1] ? "(" + name.match(/_([a-d])$/)![1] + ")" : ""} · PDF p. ${page} / article p. ${page - 1}`,
});
// Verified paper metadata and tables. Preset rates below are illustrative, not learned-action recordings.
// TODO (optional): add codeUrl only if a real public repository is supplied.
export const drlFlowNoise: DrlFlowNoiseProject = {
  kind: "drl-flow-noise",
  slug: "drl-flow-noise-control",
  title:
    "Deep reinforcement learning for flow-induced noise control: Multi-objective optimization of acoustic suppression and drag reduction",
  subtitle:
    "Can one controller quiet the wake and reduce drag? Explore the flow, the acoustic proxy, and the reward trade-off.",
  abstract:
    "A TD3 agent controls three rotating cylinders using near-field pressure observations. The study compares pressure-fluctuation control with a multi-objective lift–drag reward, then traces the resulting acoustic changes to wake organization and boundary vorticity generation.",
  authors: "Dehan Yuan, Haodong Feng, Guoqing Di, Yan Yang, Dixia Fan",
  authorDetails: [
    { name: "Dehan Yuan", affiliations: "1,2" },
    { name: "Haodong Feng", affiliations: "1,2" },
    { name: "Guoqing Di", affiliations: "1", corresponding: true },
    { name: "Yan Yang", affiliations: "3", corresponding: true },
    { name: "Dixia Fan", affiliations: "2", corresponding: true },
  ],
  affiliations: [
    {
      marker: "1",
      text: "School of Environment and Resource, Zhejiang University, Hangzhou, China",
    },
    {
      marker: "2",
      text: "School of Engineering, Westlake University, Hangzhou, China",
    },
    {
      marker: "3",
      text: "State Key Laboratory of High Temperature Gas Dynamics, Institute of Mechanics, Chinese Academy of Sciences, Beijing, China",
    },
  ],
  contribution:
    "Guoqing Di, Yan Yang, and Dixia Fan contributed equally to this paper. * Corresponding authors.",
  year: "2026",
  venue: "Physics of Fluids · Published research paper",
  publication: "Physics of Fluids 38, 027117 (2026)",
  doi: "10.1063/5.0310175",
  onlineDate: "9 February 2026",
  pdf: "https://doi.org/10.1063/5.0310175",
  tags: ["Reinforcement Learning", "Vortex Dynamics", "Aeroacoustics"],
  cover: `${acousticAsset}fig1_setup.png`,
  coverAlt:
    "Published geometry of the three-cylinder fluidic pinball and permeable FW-H surface",
  bibtex: `@article{yuan2026deep,
  title = {Deep reinforcement learning for flow-induced noise control: Multi-objective optimization of acoustic suppression and drag reduction},
  author = {Yuan, Dehan and Feng, Haodong and Di, Guoqing and Yang, Yan and Fan, Dixia},
  journal = {Physics of Fluids},
  volume = {38},
  number = {2},
  pages = {027117},
  year = {2026},
  doi = {10.1063/5.0310175},
  publisher = {AIP Publishing}
}`,
  parameters: [
    "Re = 100",
    "M = 0.2",
    "Triangle 1.5D",
    "Domain 16D × 8D",
    "FW-H 4D × 4D",
    "Δx = D/16",
    "Δt = 0.0075",
    "40 t*/ep",
  ],
  pinball: {
    domain: [16, 8],
    diameter: 1,
    mach: 0.2,
    cylinders: [
      { x: 4, y: 4, label: "1" },
      { x: 4 + 1.5 * Math.cos(Math.PI / 6), y: 4.75, label: "2" },
      { x: 4 + 1.5 * Math.cos(Math.PI / 6), y: 3.25, label: "3" },
    ],
    probes: [
      { x: 4 + 1.5 * Math.cos(Math.PI / 6), y: 4, label: "x₁" },
      { x: 5 + 1.5 * Math.cos(Math.PI / 6), y: 4.75, label: "x₂" },
      { x: 5 + 1.5 * Math.cos(Math.PI / 6), y: 4, label: "x₃" },
      { x: 5 + 1.5 * Math.cos(Math.PI / 6), y: 3.25, label: "x₄" },
    ],
    fwh: {
      left: 1 + 1.5 * Math.cos(Math.PI / 6),
      right: 5 + 1.5 * Math.cos(Math.PI / 6),
      bottom: 2,
      top: 6,
    },
    modes: [
      {
        id: "baseline",
        label: "Baseline",
        description:
          "Stationary cylinders; persistent alternating shedding and strong illustrative dipole radiation.",
        rates: [0, 0, 0],
        strength: 1,
        decay: 0.09,
        spread: 1,
        angle: 0,
      },
      {
        id: "pressure",
        label: "Pressure-RL",
        description:
          "Illustrative weak rotation and faster-decaying wake; a qualitative pressure-control mechanism, not a learned action replay.",
        rates: [0.12, 0.28, -0.22],
        strength: 0.48,
        decay: 0.55,
        spread: 0.6,
        angle: -Math.PI / 6,
      },
      {
        id: "balanced",
        label: "Multi-Obj ξ=1",
        description:
          "Qualitative alternating control modes: extended shear layers and weaker large-scale shedding.",
        rates: [0.18, -0.55, 0.55],
        strength: 0.22,
        decay: 0.8,
        spread: 0.28,
        angle: -Math.PI / 6,
      },
      {
        id: "manual",
        label: "Manual",
        description:
          "Adjust the three rotation rates. Wake deflection and waves illustrate mechanisms; they are not CFD predictions.",
        rates: [0, 0, 0],
        strength: 1,
        decay: 0.1,
        spread: 1,
        angle: 0,
      },
    ],
    cardLabel: "Schematic",
    heroLabel: "Interactive schematic · Not live BDIM/FW-H CFD",
    description:
      "Interactive schematic of a three-cylinder fluidic pinball with rotating walls, qualitative vorticity puffs and convected dipole sound-wave fronts. Not a live BDIM or FW-H computation.",
  },
  figures: {
    setup: af(
      "fig1_setup",
      3,
      855,
      465,
      "Three diameter-D cylinders, equilateral center spacing 1.5D; four near-field probes and the 4D-square permeable FW-H surface.",
    ),
    validation: af(
      "fig2_validation",
      5,
      850,
      710,
      "Far-field pressure RMS validation against Inoue and Hatakeyama (2002). Original reference curves and error scale are preserved.",
    ),
    maps: af(
      "fig3_param_maps",
      6,
      1660,
      1125,
      "Six normalized OASPL/pressure-STD parameter maps. Rotation axes are normalized to −1…1; physical actions span −3…3.",
    ),
    directivity: af(
      "fig4_directivity_minmax",
      7,
      850,
      660,
      "Directivity at 100D for minimum and maximum near-field STD: normalized rotation cases [0,0,0] and [−1,−1,−0.5]. The paper reports differences of about 4 dB at 0° and nearly 30 dB at 90°.",
    ),
    pressureReward: af(
      "fig5_reward_pressure",
      7,
      850,
      590,
      "Pressure-reward training: convergence toward approximately −400 after about 300 episodes. Original uncertainty band retained.",
    ),
    pressureTrain: af(
      "fig6_a",
      8,
      890,
      520,
      "Training pressure histories at four probes: first episode versus the highest-reward episode.",
    ),
    pressureTrainSound: af(
      "fig6_b",
      8,
      680,
      525,
      "Training OASPL at 100D: the best episode reduces the peak by approximately 10 dB relative to the stationary baseline.",
    ),
    pressureTest: af(
      "fig6_c",
      8,
      890,
      525,
      "Testing pressure histories: the reported combined fluctuation statistic decreases from 1.5702 to 0.3032, nearly 80%. Pressure is in Pa.",
    ),
    pressureTestSound: af(
      "fig6_d",
      8,
      680,
      525,
      "Testing OASPL at 100D: the trained model limits maxima to about 110 dB. Baseline and Initial are different reference cases.",
    ),
    pressureSources: af(
      "fig7_sources_pressure",
      9,
      1660,
      1195,
      "Pressure-control testing: rows show mean vorticity, total acoustic source, vortex source, and kinetic source. Columns: Baseline, Initial, Trained. Independent row color scales are retained.",
    ),
    correlation: af(
      "fig8_kcc",
      10,
      850,
      480,
      "Kendall correlation between lift-coefficient STD and mean OASPL at 100D. Most reported cases exceed 0.6; this association motivates the proxy and is not a universal equivalence.",
    ),
    xi1Reward: af(
      "fig9_reward_xi1",
      10,
      850,
      630,
      "Multi-objective training with ζ = ξ = Cₗref = 1. Reward approaches zero near episode 80 and stabilizes after a dip near 180.",
    ),
    xi50Reward: af(
      "fig10_reward_xi50",
      10,
      850,
      590,
      "Multi-objective training with ξ = 50, ζ = Cₗref = 1. Reward is near-optimal by episode 3 and stabilizes after roughly 100 episodes.",
    ),
    forces: af(
      "fig11_a",
      11,
      1095,
      380,
      "Testing lift and drag histories for Initial, ξ = 1 and ξ = 50.",
    ),
    multiSound: af(
      "fig11_b",
      11,
      580,
      380,
      "OASPL directivity at 100D for Initial, Baseline and both trained multi-objective policies.",
    ),
    multiSources: af(
      "fig11_fields",
      11,
      1660,
      1200,
      "Multi-objective source matrix: rows are mean vorticity, total acoustic source, vortex source, kinetic source; columns are Initial, ξ = 1, ξ = 50. Original row scales preserved.",
    ),
    mode1: af(
      "fig13_a",
      14,
      600,
      520,
      "Mode I: inner-wall vorticity suppression. Original enhancement/suppression signs and regions I–VI retained.",
    ),
    mode2: af(
      "fig13_b",
      14,
      765,
      520,
      "Mode II: outer-wall suppression and inward entrainment (Inhalation). Original signs and regions I–VI retained.",
    ),
    wallBaseline: af(
      "fig14_row_baseline",
      15,
      1660,
      410,
      "Baseline BEF across front, rear-upper and rear-lower cylinders; continuous positive peaks near φ = 126° and 234°.",
    ),
    wallPressure: af(
      "fig14_row_pressure",
      15,
      1660,
      405,
      "Pressure-RL BEF: positive peaks weaken and become discontinuous. Columns retain the original cylinder order.",
    ),
    wallMulti: af(
      "fig14_row_multi",
      15,
      1660,
      465,
      "Multi-objective ξ = 1 BEF: positive/negative alternation; the rear-upper cylinder shows nearly surface-wide suppression at t* = 20–23.",
    ),
    frameScale: af(
      "fig12_colorbar",
      13,
      65,
      285,
      "Original shared Figure 12 vorticity color scale: −0.3…0.3.",
    ),
  },
  equations: [
    {
      number: "1",
      tex: String.raw`\begin{aligned}\nabla\cdot\boldsymbol{u}&=0,\\ \frac{\partial\boldsymbol{u}}{\partial t}+\boldsymbol{u}\cdot\nabla\boldsymbol{u}&=-\frac{1}{\rho}\nabla p+\frac{\mu}{\rho}\nabla^2\boldsymbol{u}+\boldsymbol{f}.\end{aligned}`,
      description: "Incompressible flow solved using BDIM.",
      source: "PDF p. 3 / article p. 2",
    },
    {
      number: "2",
      tex: String.raw`\begin{aligned}\Box[\rho'H(f)]&=\frac{\partial^2}{\partial x_i\partial x_j}[T_{ij}H(f)]+\frac{\partial}{\partial t}[\rho_0v_n+\rho(u_n-v_n)\delta(f)]\\&\quad-\frac{\partial}{\partial x_i}\{[p_{ij}n_j+\rho u_i(u_n-v_n)]\delta(f)\},\\ \Box&=\frac{\partial^2}{\partial t^2}-c_0^2\frac{\partial^2}{\partial x_i^2}.\end{aligned}`,
      description:
        "FW-H form and d’Alembert operator, transcribed as printed. The placement of δ(f) in the printed monopole term is retained.",
      source: "PDF p. 4 / article p. 3",
    },
    {
      number: "3",
      tex: String.raw`\max_{\pi_\Theta}\mathbb{E}\left[\sum_{i=0}^{\infty}\gamma^i r(s_i,a_i)\right]`,
      description: "Expected discounted return optimized by the policy.",
      source: "PDF p. 4 / article p. 3",
    },
    {
      number: "4",
      tex: String.raw`r=-100\sum_{k=1}^{4}\operatorname{STD}(p_k'{}^{1},p_k'{}^{2},\ldots,p_k'{}^{i})`,
      description:
        "Near-field pressure reward accumulates probe-signal standard deviations up to the current step.",
      source: "PDF p. 5 / article p. 4",
    },
    {
      number: "5",
      tex: String.raw`\Box p'=-\rho_0\beta`,
      description:
        "The left-side operator is the wave operator □, visible in the rendered source; it was lost in text extraction.",
      source: "PDF p. 7 / article p. 6",
    },
    {
      number: "6",
      tex: String.raw`r=-\zeta\operatorname{sgn}(C_{di})|C_{di}|^{1/2}-\xi(C_{li}-C_l^{\mathrm{ref}})^2`,
      description:
        "Drag and lift-stability reward. Both experiments keep ζ = Cₗref = 1; ξ is 1 or 50.",
      source: "PDF p. 10 / article p. 9",
    },
    {
      number: "7",
      tex: String.raw`\sigma=\nu\frac{\partial\omega}{\partial n}=\frac{1}{\rho}\frac{\partial p}{\partial s}`,
      description:
        "Boundary vorticity flux, with n and s denoting the wall-normal and tangential directions.",
      source: "PDF p. 14 / article p. 13",
    },
    {
      number: "8",
      tex: String.raw`\eta=\nu\boldsymbol{\omega}_B\cdot\boldsymbol{\sigma}`,
      description:
        "Boundary enstrophy flux as printed. Positive η corresponds to strengthening; negative η to attenuation.",
      source: "PDF p. 14 / article p. 13",
    },
  ],
  sections: [
    {
      id: "pinball",
      label: "Pinball",
      title: "Quiet the wake. Keep the lift.",
      intro:
        "An active aeroacoustic control studio: inspect what the agent senses, changes, and trades away.",
    },
    {
      id: "td3-loop",
      label: "TD3 Loop",
      title: "A short pressure history. A continuous action.",
      intro:
        "Four near-field probes provide the feedback. Far-field FW-H acoustics evaluate the result rather than replacing the probe observations.",
    },
    {
      id: "trade-off",
      label: "Trade-off",
      title: "The quietest maximum is not the smallest source.",
      intro:
        "Compare exact published testing metrics, then inspect what each reward changes. Initial is an untrained policy; Baseline means stationary cylinders.",
    },
    {
      id: "sources",
      label: "Sources",
      title: "Separate the source from its far-field signature.",
      intro:
        "The source decomposition distinguishes vortical and kinetic contributions. A time-averaged spatial source RMS is not a far-field pressure history.",
    },
    {
      id: "modes",
      label: "Modes",
      title: "Two control modes. Twelve real snapshots.",
      intro:
        "Read the physical mechanism in the paper’s diagrams, then step through the actual ξ = 1 CFD snapshots without synthesized intermediate frames.",
    },
    {
      id: "wall-bef",
      label: "Wall BEF",
      title: "Trace the wake back to the wall.",
      intro:
        "Vorticity generation and its wall flux provide a physical explanation for the agent’s changing rotation strategies.",
    },
    {
      id: "citation",
      label: "Cite",
      title: "Use the result within its tested regime.",
      intro:
        "The reported mechanisms come from a low-Reynolds-number configuration; changing objectives and flow regimes remains a research task.",
    },
  ],
  hyperparameters: [
    { label: "Actor learning rate", value: "10⁻³" },
    { label: "Exploration noise", value: "N(0, 0.01)" },
    { label: "Discount factor", value: "0.9" },
    { label: "Regularization intensity", value: "0.2" },
    { label: "Soft update coefficient", value: "0.005" },
    { label: "Hidden layers", value: "2" },
    { label: "Units per hidden layer", value: "256" },
    { label: "Training iterations", value: "1000" },
    { label: "Target update iterations", value: "2" },
    { label: "Batch size", value: "512" },
  ],
  loop: [
    { label: "BDIM flow", detail: "Incompressible solver" },
    { label: "4 pressure probes", detail: "6-step buffer · n = 5" },
    { label: "TD3 actor + twin critics", detail: "2 × 256 · ReLU" },
    { label: "Cylinder rotations", detail: "ε₁, ε₂, ε₃ ∈ [−3, 3]" },
  ],
  loopNote:
    "The actor outputs normalized actions in [−1,1], mapped to physical rotation rates [−3,3]. FW-H evaluates sound at 100D; it is a diagnostic branch of this decoupled method.",
  validation: [
    {
      id: "fwh",
      label: "FW-H Validation",
      figures: ["validation"],
      description:
        "Agreement with the Inoue–Hatakeyama reference is shown in the published RMS directivity comparison.",
    },
    {
      id: "space",
      label: "Rotation Space",
      figures: ["maps", "directivity"],
      description:
        "The sampled rotation-space comparison connects smaller near-field pressure fluctuations with lower far-field OASPL. Normalized rotation axes must not be confused with physical ε.",
    },
    {
      id: "coupling",
      label: "Lift–OASPL Coupling",
      figures: ["correlation"],
      description:
        "Most sampled Kendall coefficients exceed 0.6. Correlation supports a useful proxy, not a guarantee for arbitrary flows.",
    },
  ],
  training: [
    {
      id: "pressure",
      label: "Pressure training / testing",
      figures: [
        "pressureReward",
        "pressureTrain",
        "pressureTrainSound",
        "pressureTest",
        "pressureTestSound",
      ],
      description:
        "Reported test statistic: 1.5702 → 0.3032, nearly 80% lower. Training peak reduction is approximately 10 dB relative to Baseline; testing and training references remain distinct.",
    },
    {
      id: "balanced",
      label: "ξ = 1 training",
      figures: ["xi1Reward"],
      description:
        "A balanced lift–drag objective achieves simultaneous mean-drag reduction and noise suppression.",
    },
    {
      id: "acoustic",
      label: "ξ = 50 training",
      figures: ["xi50Reward"],
      description:
        "More lift weighting suppresses lift variability but increases mean drag relative to Initial.",
    },
    {
      id: "testing",
      label: "Multi-objective testing",
      figures: ["forces", "multiSound"],
      description:
        "Original time histories and OASPL directivity, including the separate stationary Baseline curve.",
    },
  ],
  results: [
    {
      id: "initial",
      label: "Initial",
      color: "#9E9589",
      values: [1.01, 0.6, 1.09, 5.12, 6.56, 109, 125],
    },
    {
      id: "balanced",
      label: "Multi-Obj ξ=1",
      color: "#5C7382",
      values: [0.39, 0.26, 0.3, 2.11, 2.67, 101, 119],
    },
    {
      id: "acoustic",
      label: "Multi-Obj ξ=50",
      color: "#A66D53",
      values: [1.87, 0.37, 0.11, 3.55, 4.51, 106, 117],
    },
  ],
  metrics: [
    { label: "Mean Cd", unit: "coefficient", max: 2 },
    { label: "Cd STD", unit: "coefficient", max: 0.7 },
    { label: "Cl STD", unit: "coefficient", max: 1.2 },
    { label: "β RMS", unit: "reported source statistic", max: 6 },
    { label: "Kinetic source RMS", unit: "reported source statistic", max: 7 },
    { label: "OASPL", unit: "dB · min–max", max: 130 },
  ],
  pressure: {
    before: 1.5702,
    after: 0.3032,
    description:
      "Pressure-RL has no complete row in Table II. The original pressure test reports this near-field fluctuation statistic (Pa), while Fig. 6 supplies the pressure histories and sound directivity. No missing force/source metrics are filled in.",
    source: "§IV.A, PDF p. 7; Fig. 6(c,d), PDF p. 8",
  },
  tradeoff: [
    "ξ = 50 has a larger time-averaged spatial source RMS (3.55 versus 2.11), yet a lower maximum OASPL (117 versus 119 dB). These statistics describe different things; source RMS alone does not determine the acoustic result.",
    "The paper’s qualitative explanation invokes the second time derivative ∂²ₜTᵢⱼ in far-field radiation and the spatially distributed source, rather than only the RMS of a mean field.",
    "The sum of lift and drag standard deviations is 0.48 at ξ = 50 versus 0.56 at ξ = 1. The authors use this comparison to interpret the marginal difference in maximum OASPL; it is not a new predictive noise law.",
  ],
  decomposition: {
    tex: String.raw`-\beta=\nabla\cdot(\boldsymbol{\omega}\times\boldsymbol{u})+\nabla^2\!\left(\frac{|\boldsymbol{u}|^2}{2}\right)`,
    rows: [
      {
        tex: String.raw`\overline{\omega}`,
        description:
          "Mean vorticity: wake organization and near-cylinder shear layers.",
      },
      {
        tex: String.raw`-\overline{\beta}`,
        description: "Total mean acoustic-source distribution.",
      },
      {
        tex: String.raw`\overline{\nabla\cdot(\boldsymbol{\omega}\times\boldsymbol{u})}`,
        description:
          "Vortex-source contribution; minor in the reported trained cases.",
      },
      {
        tex: String.raw`\overline{\nabla^2(|\boldsymbol{u}|^2/2)}`,
        description:
          "Kinetic contribution; its distribution closely resembles the total source.",
      },
    ],
    note: "Read each row’s original colorbar independently. The kinetic source dominates the overall distribution in the reported comparisons; the total source field is not an OASPL map.",
  },
  modes: [
    {
      label: "Mode I",
      figure: "mode1",
      description:
        "The dominant stage suppresses generation along the rear cylinders’ inner walls (IV, V) and weakens the front-to-upper connecting shear layer (I–III). The lower connection (II–V) strengthens. Original local +/− marks are preserved in the figure.",
    },
    {
      label: "Mode II",
      figure: "mode2",
      description:
        "Following shedding from the upper cylinder, inner-wall generation is promoted and outer-wall generation (III, VI) suppressed. Enveloping shear layers and inward entrainment of small wake vortices accompany this mode; strong layers need not coexist at every instant.",
    },
  ],
  frames: Array.from({ length: 12 }, (_, i) => ({
    time: 25 + i,
    figure: `frame${25 + i}`,
  })),
  wall: [
    {
      label: "Baseline",
      figure: "wallBaseline",
      description:
        "Continuous positive BEF around φ = 126° and 234° feeds persistent shear-layer shedding.",
    },
    {
      label: "Pressure-RL",
      figure: "wallPressure",
      description:
        "Positive peaks weaken and become discontinuous: damping reduces the strength of the acoustic feedback without fully eliminating the shedding cycle.",
    },
    {
      label: "Multi-Obj ξ=1",
      figure: "wallMulti",
      description:
        "Alternating positive/negative BEF actively modulates wall-vorticity growth. At t* = 20–23, the rear-upper cylinder exhibits nearly whole-surface suppression.",
    },
  ],
  limitations: [
    "Each reward weighting requires a separately trained policy; weights are not an inference-time knob for a single learned controller.",
    "The reported flow is laminar at Re = 100 and M = 0.2. Generalization to high-Re turbulence is not demonstrated.",
    "The authors propose adaptive reward strategies and transfer learning toward more demanding turbulent conditions.",
  ],
  notes: [
    "The Canvas is a mechanism illustration, not a live CFD solver, trained-policy replay or acoustic predictor. Manual controls generate no measured dB or force values.",
    "The 12-frame scrubber shows original ξ = 1 snapshots at t* = 25…36; no interpolated flow fields are generated.",
    "Table II supplies three exact rows. Its caption mentions a vortex-source RMS, but the actual printed columns do not contain a separate vortex-source RMS column; none is invented.",
    "PDF page numbers include the publisher cover, so article page 6 (Eq. 5) is PDF page 7. Figures and equations carry both references.",
  ],
};
for (let i = 0; i < 12; i++)
  drlFlowNoise.figures[`frame${25 + i}`] = af(
    `fig12_t${25 + i}`,
    13,
    520,
    330,
    `Published ξ = 1 vorticity snapshot at t* = ${25 + i}; Figure 12 panel (${String.fromCharCode(97 + i)}). The original shared scale is shown beside the player.`,
  );
export const projects: Project[] = [
  drlFlowNoise,
  tandemForceMethods,
  forceDecomposition,
];
