import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { ForceDecompositionProject } from "../../data/projects";
import FigureLightbox from "./FigureLightbox";
export default function CaseExplorer({
  cases,
}: Pick<ForceDecompositionProject, "cases">) {
  const [index, setIndex] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const current = cases[index];
  const keydown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % cases.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + cases.length) % cases.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = cases.length - 1;
    else return;
    event.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };
  return (
    <div className="case-explorer">
      <div
        role="tablist"
        aria-label="Published phase cases"
        className="case-tabs"
      >
        {cases.map((item, i) => (
          <button
            key={item.phase}
            ref={(element) => {
              tabs.current[i] = element;
            }}
            id={`${id}-tab-${i}`}
            role="tab"
            aria-selected={index === i}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={index === i ? 0 : -1}
            onClick={() => setIndex(i)}
            onKeyDown={keydown}
          >
            ψ = {item.phase}°
          </button>
        ))}
      </div>
      {cases.map((item, i) => (
        <div
          key={item.phase}
          id={`${id}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${i}`}
          hidden={index !== i}
          tabIndex={0}
        >
          {index === i && (
            <div className="case-layout">
              <div className="case-explanation">
                <span className="eyebrow">PUBLISHED FLOW FIELD</span>
                <h3>{current.title}</h3>
                <p>{current.explanation}</p>
                <span className="case-timing mono">
                  Each case uses its own minimum-force moment.
                </span>
              </div>
              <FigureLightbox key={item.phase} figure={item.figure} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
