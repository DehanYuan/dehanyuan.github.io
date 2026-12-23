import type { DrlFlowNoiseProject } from "../../data/projects";
import MathFormula from "../paper/Math";
import FigureTabs from "./FigureTabs";
export default function SourceMatrix({
  project: p,
}: {
  project: DrlFlowNoiseProject;
}) {
  const groups = [
    {
      id: "pressure",
      label: "Pressure-Control Testing · Fig. 7",
      figures: ["pressureSources"],
      description: p.figures.pressureSources.caption,
    },
    {
      id: "multi",
      label: "Multi-Objective Testing · Fig. 11",
      figures: ["multiSources"],
      description: p.figures.multiSources.caption,
    },
  ];
  return (
    <div>
      <div className="source-row-key">
        {p.decomposition.rows.map((row) => (
          <div key={row.tex}>
            <MathFormula tex={row.tex} />
            <p>{row.description}</p>
          </div>
        ))}
      </div>
      <FigureTabs
        groups={groups}
        figures={p.figures}
        label="Acoustic source matrix"
      />
      <p className="studio-note">{p.decomposition.note}</p>
    </div>
  );
}
