import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { projects } from "../data/projects";
import TandemPlatePreview from "./paper/TandemPlatePreview";
import MathFormula from "./paper/Math";
import ForceMethodsPreview from "./diagnostics/ForceMethodsPreview";
import "katex/dist/katex.min.css";
import ThreeCylinderPinballCanvas from "./aeroacoustics/ThreeCylinderPinballCanvas";
import "../styles/aeroacoustics.css";
export default function Projects() {
  const [active, setActive] = useState("All work");
  const filters = ["All work", ...new Set(projects.flatMap((p) => p.tags))];
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="filters" aria-label="Filter projects">
        {filters.map((tag) => (
          <button
            key={tag}
            aria-pressed={active === tag}
            onClick={() => setActive(tag)}
          >
            {active === tag && (
              <motion.span
                className="filter-active"
                layoutId="project-filter"
              />
            )}
            <span>{tag}</span>
          </button>
        ))}
      </div>
      <div className="project-grid" aria-live="polite">
        {projects
          .filter((p) => active === "All work" || p.tags.includes(active))
          .map((p) => (
            <motion.article
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="project-card"
            >
              <a href={`/projects/${p.slug}/`}>
                <div className="project-art">
                  {p.kind === "drl-flow-noise" ? (
                    <ThreeCylinderPinballCanvas
                      variant="card"
                      model={p.pinball}
                      fallback={p.cover}
                    />
                  ) : p.kind === "force-decomposition" ? (
                    <TandemPlatePreview
                      preview={p.preview}
                      fallback={p.cover}
                      fallbackAlt={p.coverAlt}
                    />
                  ) : p.kind === "tandem-force-methods" ? (
                    <div className="methods-card-preview">
                      <ForceMethodsPreview
                        preview={p.preview}
                        fallback={p.cover}
                        fallbackAlt={p.coverAlt}
                      />
                      <div className="project-preview-equation">
                        <MathFormula
                          tex={p.equations.find((e) => e.number === "13")!.tex}
                          display
                        />
                      </div>
                    </div>
                  ) : (
                    <img
                      src={p.cover}
                      alt={p.coverAlt}
                      loading="lazy"
                      width="800"
                      height="560"
                    />
                  )}
                  <span className="project-arrow" aria-hidden="true">
                    ↗
                  </span>
                  {p.kind === "sample" && (
                    <span className="art-caption mono">
                      {p.tags[0]} / {p.year}
                    </span>
                  )}
                </div>
                <div className="project-meta mono">
                  <span>0{projects.indexOf(p) + 1}</span>
                  <span>
                    {p.year} · {p.venue.split(" · ")[0]}
                  </span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.subtitle}</p>
                <div className="tags">
                  {p.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </a>
              <div
                className="pillar-resources"
                aria-label={`${p.title} resources`}
              >
                {p.pdf && (
                  <a href={p.pdf} target="_blank" rel="noopener noreferrer">
                    Paper ↗
                  </a>
                )}
                {p.codeUrl && (
                  <a href={p.codeUrl} target="_blank" rel="noopener noreferrer">
                    Code ↗
                  </a>
                )}
                <a href={`/projects/${p.slug}/#interactive-demo`}>
                  Interactive Demo ↗
                </a>
                <a href={`/projects/${p.slug}/#citation`}>BibTeX ↗</a>
              </div>
            </motion.article>
          ))}
      </div>
    </MotionConfig>
  );
}
