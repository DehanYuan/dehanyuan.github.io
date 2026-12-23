import { useState } from "react";
import type { PaperFigure, StudioFigureGroup } from "../../data/projects";
import FigureLightbox from "../paper/FigureLightbox";
export default function FigureTabs({
  groups,
  figures,
  initialId,
  label = "Evidence views",
}: {
  groups: StudioFigureGroup[];
  figures: Record<string, PaperFigure>;
  initialId?: string;
  label?: string;
}) {
  const [id, setId] = useState(initialId ?? groups[0].id);
  const active = groups.find((g) => g.id === id) ?? groups[0];
  return (
    <div className="studio-evidence">
      <div className="studio-segment" role="group" aria-label={label}>
        {groups.map((g) => (
          <button
            key={g.id}
            aria-pressed={active.id === g.id}
            onClick={() => setId(g.id)}
          >
            {g.label}
          </button>
        ))}
      </div>
      <p className="studio-note">{active.description}</p>
      <div
        className={`studio-figures ${active.figures.length > 1 ? "multiple" : ""}`}
      >
        {active.figures.map((name) => (
          <FigureLightbox key={name} figure={figures[name]} />
        ))}
      </div>
    </div>
  );
}
