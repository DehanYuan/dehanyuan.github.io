import { useState } from "react";
import type { TandemForceMethodsProject } from "../../data/projects";
import Equation from "./Equation";
import FigureLightbox from "../paper/FigureLightbox";
import MathFormula from "../paper/Math";
export default function TheoryArena({
  arena,
  figures,
  equations,
  comparison,
  forceDefinitions,
  uiNotes,
}: Pick<
  TandemForceMethodsProject,
  | "arena"
  | "figures"
  | "equations"
  | "comparison"
  | "forceDefinitions"
  | "uiNotes"
>) {
  const [far, setFar] = useState(false);
  const getEquation = (n: string) => equations.find((e) => e.number === n)!;
  return (
    <div className="theory-arena">
      <div
        className="diagnostic-segment"
        role="group"
        aria-label="Arena field coverage"
      >
        <button aria-pressed={!far} onClick={() => setFar(false)}>
          Near-field · Xw = 8
        </button>
        <button aria-pressed={far} onClick={() => setFar(true)}>
          Far-field · Xw = 17
        </button>
      </div>
      <div className="arena-grid">
        {arena.map((track) => (
          <article
            className={`arena-track track-${track.track}`}
            key={track.track}
          >
            <span className="track-badge">
              {track.track.toUpperCase()} / {track.title}
            </span>
            <Equation equation={getEquation(track.equation)} compact />
            <FigureLightbox
              key={far ? "far" : "near"}
              figure={figures[track.figures[far ? 1 : 0]]}
            />
            <p className="arena-reading" aria-live="polite">
              {far ? track.far : track.near}
            </p>
          </article>
        ))}
      </div>
      <div className="comparison-scroll">
        <table className="method-comparison">
          <caption>
            Two formulations, different information requirements
          </caption>
          <thead>
            <tr>
              <th>Diagnostic dimension</th>
              <th>VP</th>
              <th>VF</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((row) => (
              <tr key={row.dimension}>
                <th scope="row">{row.dimension}</th>
                <td>{row.vp}</td>
                <td>{row.vf}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details className="diagnostic-disclosure">
        <summary>Follow the derivation · Eqs. (5)–(13)</summary>
        <div className="diagnostic-reference-equations">
          {equations
            .filter((e) => /^\d+$/.test(e.number) && Number(e.number) >= 5)
            .map((e) => (
              <Equation key={e.number} equation={e} />
            ))}
        </div>
        <div className="force-definitions">
          {forceDefinitions.map((d) => (
            <div key={d.tex}>
              <MathFormula tex={d.tex} display />
              <p>{d.description}</p>
            </div>
          ))}
        </div>
        <FigureLightbox figure={figures.control} />
        <p className="diagnostic-note">{uiNotes.meanProducts}</p>
      </details>
      <details className="diagnostic-disclosure">
        <summary>Compare pressure, weighting and spatial contributions</summary>
        <FigureLightbox figure={figures.vfPhase} />
        <FigureLightbox figure={figures.phaseScan} />
        <FigureLightbox figure={figures.fields} />
      </details>
    </div>
  );
}
