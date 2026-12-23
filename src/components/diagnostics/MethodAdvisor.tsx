import { useId, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import type { TandemForceMethodsProject } from "../../data/projects";
import Equation from "./Equation";
export default function MethodAdvisor({
  advisor,
  equations,
}: Pick<TandemForceMethodsProject, "advisor" | "equations">) {
  const [selection, setSelection] = useState({
    data: "cfd",
    coverage: "wake",
    goal: "trend",
  });
  const unique = useId();
  const rule =
    advisor.rules[`${selection.data}|${selection.coverage}|${selection.goal}`];
  const rows = [
    ["data", "Data availability"],
    ["coverage", "Spatial coverage"],
    ["goal", "Diagnostic goal"],
  ] as const;
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="method-advisor">
        <div className="advisor-controls">
          {rows.map(([key, label]) => (
            <fieldset key={key}>
              <legend>{label}</legend>
              <div>
                {advisor[key].map((option) => (
                  <button
                    key={option.id}
                    aria-pressed={selection[key] === option.id}
                    onClick={() =>
                      setSelection((previous) => ({
                        ...previous,
                        [key]: option.id,
                      }))
                    }
                  >
                    {selection[key] === option.id && (
                      <motion.span
                        className="advisor-selection"
                        layoutId={`${unique}-${key}`}
                      />
                    )}
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div
          className={`advisor-result track-${rule.track}`}
          aria-live="polite"
        >
          <span className={`advisor-status mono ${rule.status}`}>
            {rule.status === "insufficient"
              ? "INSUFFICIENT CURRENT COVERAGE"
              : rule.status === "conditional"
                ? "CONDITIONAL TREND ESTIMATE"
                : "CONDITIONAL METHOD RECOMMENDATION"}
          </span>
          <h3>
            {rule.status === "insufficient"
              ? "Target after expanding coverage"
              : "Recommended lens"}
            <strong>Eq. ({rule.equation})</strong>
          </h3>
          <p>{rule.reason}</p>
          <div className="advisor-tradeoff">
            <span className="mono">THE TRADE-OFF</span>
            <p>{rule.tradeoff}</p>
          </div>
          <span className="source-reference mono">{rule.source}</span>
          <details className="advisor-equation">
            <summary>Read the full expression</summary>
            <Equation
              equation={equations.find((e) => e.number === rule.equation)!}
            />
          </details>
        </div>
      </div>
    </MotionConfig>
  );
}
