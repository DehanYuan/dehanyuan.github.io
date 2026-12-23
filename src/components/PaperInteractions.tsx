import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import type { SampleProject } from "../data/projects";
function Metric({ metric }: { metric: SampleProject["metrics"][number] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!visible || !ref.current) return;
    if (reduced) {
      ref.current.textContent = metric.value.toFixed(metric.decimals ?? 0);
      return;
    }
    const controls = animate(0, metric.value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => {
        if (ref.current)
          ref.current.textContent = value.toFixed(metric.decimals ?? 0);
      },
    });
    return () => controls.stop();
  }, [visible, reduced, metric]);
  return (
    <div className="metric">
      <div>
        <span ref={ref}>{metric.value.toFixed(metric.decimals ?? 0)}</span>
        <span className="metric-suffix">{metric.suffix}</span>
      </div>
      <p>{metric.label}</p>
    </div>
  );
}
export function Metrics({ metrics }: { metrics: SampleProject["metrics"] }) {
  return (
    <div className="metrics">
      {metrics.map((metric) => (
        <Metric key={metric.label} metric={metric} />
      ))}
    </div>
  );
}
export function Comparison({
  comparison,
}: {
  comparison: SampleProject["comparison"];
}) {
  const [position, setPosition] = useState(50);
  return (
    <figure>
      <div className="comparison">
        <img
          src={comparison.before}
          alt={comparison.beforeLabel}
          width="1200"
          height="650"
        />
        <div
          className="comparison-after"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        >
          <img
            src={comparison.after}
            alt={comparison.afterLabel}
            width="1200"
            height="650"
          />
        </div>
        <span className="compare-label before mono">
          {comparison.beforeLabel}
        </span>
        <span className="compare-label after mono">
          {comparison.afterLabel}
        </span>
        <div className="compare-divider" style={{ left: `${position}%` }}>
          <span>↔</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Before and after comparison position"
          aria-valuetext={`${position}% baseline, ${100 - position}% refined`}
        />
      </div>
      <figcaption>{comparison.caption}</figcaption>
    </figure>
  );
}
export function BibTeX({ text }: { text: string }) {
  const [status, setStatus] = useState("Copy BibTeX");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied ✓");
    } catch {
      setStatus("Select text to copy");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("Copy BibTeX"), 3000);
  };
  return (
    <div className="bibtex">
      <div className="code-toolbar">
        <span className="mono">BIBTEX / CITATION</span>
        <button onClick={copy} aria-live="polite">
          {status}
        </button>
      </div>
      <pre tabIndex={0}>
        <code>{text}</code>
      </pre>
    </div>
  );
}
