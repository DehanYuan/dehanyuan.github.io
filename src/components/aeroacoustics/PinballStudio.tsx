import { useState } from "react";
import type { DrlFlowNoiseProject } from "../../data/projects";
import ThreeCylinderPinballCanvas from "./ThreeCylinderPinballCanvas";
import FigureLightbox from "../paper/FigureLightbox";
export default function PinballStudio({
  project: p,
}: {
  project: DrlFlowNoiseProject;
}) {
  const [view, setView] = useState("studio");
  return (
    <div>
      <div className="studio-segment" role="group" aria-label="Hero visual">
        <button
          aria-pressed={view === "studio"}
          onClick={() => setView("studio")}
        >
          Live Pinball Studio
        </button>
        <button
          aria-pressed={view === "source"}
          onClick={() => setView("source")}
        >
          Original geometry · Fig. 1
        </button>
      </div>
      {view === "studio" ? (
        <ThreeCylinderPinballCanvas
          variant="hero"
          model={p.pinball}
          fallback={p.cover}
        />
      ) : (
        <FigureLightbox figure={p.figures.setup} />
      )}
    </div>
  );
}
