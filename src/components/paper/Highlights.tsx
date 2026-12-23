import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import type { ForceDecompositionProject } from "../../data/projects";
function Highlight({
  item,
}: {
  item: ForceDecompositionProject["highlights"][number];
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!visible || reduced || item.value === undefined) return;
    const animation = animate(0, item.value, {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => {
        if (ref.current)
          ref.current.textContent = value
            .toFixed(item.decimals ?? 0)
            .replace("-", "−");
      },
    });
    return () => animation.stop();
  }, [visible, reduced, item]);
  return (
    <article className="finding-card">
      <div className="finding-value">
        <span ref={ref}>
          {item.value === undefined
            ? item.display
            : item.value.toFixed(item.decimals ?? 0).replace("-", "−")}
        </span>
        {item.suffix && <span className="finding-suffix">{item.suffix}</span>}
      </div>
      <h2>{item.label}</h2>
      <p>{item.detail}</p>
      <span className="source-reference mono">{item.source}</span>
    </article>
  );
}
export default function Highlights({
  items,
}: {
  items: ForceDecompositionProject["highlights"];
}) {
  return (
    <div className="finding-grid">
      {items.map((item) => (
        <Highlight key={item.label} item={item} />
      ))}
    </div>
  );
}
