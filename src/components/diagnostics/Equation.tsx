import type { PaperEquation } from "../../data/projects";
import MathFormula from "../paper/Math";
export default function Equation({
  equation,
  compact = false,
}: {
  equation: PaperEquation;
  compact?: boolean;
}) {
  return (
    <div
      className={`diagnostic-equation${compact ? " compact" : ""}`}
      data-equation={equation.number}
    >
      <div>
        <MathFormula tex={equation.tex} display />
        <p>{equation.description}</p>
      </div>
      <span className="mono">({equation.number})</span>
    </div>
  );
}
