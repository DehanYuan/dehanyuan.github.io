import { useState } from "react";
import type { TandemForceMethodsProject } from "../../data/projects";
import FigureLightbox from "../paper/FigureLightbox";
export default function PhaseStage({
  phases,
  figures,
}: Pick<TandemForceMethodsProject, "phases" | "figures">) {
  const [phase, setPhase] = useState(1);
  const [view, setView] = useState("phase");
  return (
    <div className="phase-stage">
      <div
        className="diagnostic-segment"
        role="group"
        aria-label="Hero flow view"
      >
        {[
          ["phase", "Phase wakes"],
          ["panorama", "Full field"],
          ["instant", "Instantaneous force"],
        ].map(([id, label]) => (
          <button
            key={id}
            aria-pressed={view === id}
            onClick={() => setView(id)}
          >
            {label}
          </button>
        ))}
      </div>
      {view === "phase" ? (
        <>
          <div
            className="diagnostic-segment phase-switcher"
            role="group"
            aria-label="Hero phase angle"
          >
            {phases.map((item, i) => (
              <button
                key={item.phase}
                onClick={() => setPhase(i)}
                aria-pressed={phase === i}
              >
                ψ = {item.phase}°
              </button>
            ))}
          </div>
          <FigureLightbox
            key={phases[phase].figure}
            figure={figures[phases[phase].figure]}
            eager
          />
          <div className="phase-status" aria-live="polite">
            <span className="mono">ψ = {phases[phase].phase}°</span>
            <p>{phases[phase].summary}</p>
          </div>
        </>
      ) : (
        <FigureLightbox key={view} figure={figures[view]} eager />
      )}
    </div>
  );
}
