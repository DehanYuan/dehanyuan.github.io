import { useState } from "react";
import type { DrlFlowNoiseProject } from "../../data/projects";
import FigureLightbox from "../paper/FigureLightbox";
export default function WallExplorer({
  project: p,
}: {
  project: DrlFlowNoiseProject;
}) {
  const [index, setIndex] = useState(0);
  return (
    <div>
      <div
        className="studio-segment"
        role="group"
        aria-label="Wall BEF strategy"
      >
        {p.wall.map((item, i) => (
          <button
            key={item.label}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="studio-wall-reading" aria-live="polite">
        {p.wall[index].description}
      </p>
      <FigureLightbox key={index} figure={p.figures[p.wall[index].figure]} />
    </div>
  );
}
