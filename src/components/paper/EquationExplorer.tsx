import { useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import type { ForceDecompositionProject } from "../../data/projects";
import MathFormula from "./Math";
export default function EquationExplorer({
  equations,
  definitions,
  terms,
}: Pick<ForceDecompositionProject, "equations" | "definitions" | "terms">) {
  const [active, setActive] = useState(0);
  const selected = terms[active];
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <div className="equation-explorer">
        <div className="equation-stack">
          {equations.map((equation) => (
            <div className="equation-row" key={equation.number}>
              <div>
                <MathFormula tex={equation.tex} display />
                <p>{equation.description}</p>
              </div>
              <span className="mono equation-number">({equation.number})</span>
            </div>
          ))}
        </div>
        <div
          className="equation-terms"
          role="group"
          aria-label="Explore equation terms"
        >
          {terms.map((term, i) => (
            <button
              key={term.id}
              className="term-button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
            >
              <span className="mono">
                0{i + 1} / {term.title}
              </span>
              <MathFormula tex={term.tex} />
            </button>
          ))}
        </div>
        <div className="term-detail">
          <div id="term-explanation" aria-live="polite">
            <span className="eyebrow">READING THE EXPRESSION</span>
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
            <p>{selected.role}</p>
            <span className="source-reference mono">{selected.source}</span>
          </div>
          <figure className="term-schematic">
            <svg
              viewBox="0 0 360 240"
              role="img"
              aria-label={`Control-region schematic highlighting ${selected.title.toLowerCase()}`}
            >
              <motion.rect
                x="25"
                y="29"
                width="310"
                height="172"
                rx="5"
                fill="var(--accent-primary-soft)"
                stroke="var(--accent-primary)"
                strokeDasharray="4 5"
                animate={{
                  fillOpacity: selected.id === "domain" ? 1 : 0.3,
                  strokeOpacity: selected.id === "domain" ? 1 : 0.35,
                }}
                transition={{ duration: reduced ? 0 : 0.45 }}
              />
              <text x="40" y="50" className="svg-mono">
                Σ
              </text>
              <text x="296" y="188" className="svg-mono">
                V
              </text>
              <motion.g
                animate={{ opacity: selected.id === "viscosity" ? 0.95 : 0.3 }}
                transition={{ duration: reduced ? 0 : 0.45 }}
              >
                {[0, 1, 2].map((i) => (
                  <ellipse
                    key={i}
                    cx="180"
                    cy="116"
                    rx={30 + i * 14}
                    ry={16 + i * 10}
                    fill="none"
                    stroke="var(--accent-primary)"
                    strokeWidth=".8"
                  />
                ))}
              </motion.g>
              <motion.g
                animate={{ opacity: selected.id === "evolution" ? 1 : 0.25 }}
                transition={{ duration: reduced ? 0 : 0.45 }}
              >
                {[0, 1, 2].map((i) => (
                  <g key={i}>
                    <path
                      d={`M${60 + i * 94} 87q30 -18 52 0q-30 -4 -45 14`}
                      fill="none"
                      stroke="var(--accent-primary)"
                      strokeWidth="1.1"
                    />
                    <path
                      d={`M${67 + i * 94} 101l-2 -8m2 8 8 -1`}
                      fill="none"
                      stroke="var(--accent-primary)"
                      strokeWidth="1.1"
                    />
                  </g>
                ))}
              </motion.g>
              <path
                d="M130 131Q180 106 230 129Q185 121 130 131Z"
                fill="var(--bg-base)"
                stroke="var(--accent-primary)"
                strokeWidth="1.2"
              />
              <circle cx="130" cy="131" r="2.5" fill="var(--accent-primary)" />
              <path
                d="M49 177L130 131"
                stroke="var(--accent-neutral-line)"
                strokeWidth=".8"
              />
              <text x="78" y="149" className="svg-mono">
                x
              </text>
              <text x="157" y="155" className="svg-mono">
                rear plate
              </text>
            </svg>
            <figcaption className="mono schematic-disclaimer">
              Interactive schematic
            </figcaption>
          </figure>
        </div>
        <div className="equation-definitions">
          {definitions.map((definition) => (
            <div key={definition.tex}>
              <MathFormula tex={definition.tex} />
              <p>{definition.explanation}</p>
              <span className="source-reference mono">{definition.source}</span>
            </div>
          ))}
        </div>
        <p className="editorial-note">
          Transcribed as printed. Coefficients and sign conventions are
          retained; the density/viscosity convention needs author confirmation
          before numerical reuse.
        </p>
      </div>
    </MotionConfig>
  );
}
