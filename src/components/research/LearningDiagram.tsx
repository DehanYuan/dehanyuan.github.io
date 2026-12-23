import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePausableAnimation } from "./usePausableAnimation";

export default function LearningDiagram({ active }: { active: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const lastActive = useRef(false);
  const cycleStart = useRef(0);
  const reduced = useReducedMotion();
  usePausableAnimation(ref, (seconds, still) => {
    if (active && !lastActive.current) cycleStart.current = seconds;
    lastActive.current = active;
    const phase = ((seconds - cycleStart.current) % 8) / 8;
    const progress = still ? 1 : Math.min(1, 0.08 + phase * 2.7);
    const path = ref.current!.querySelector<SVGPathElement>(".policy-path")!;
    path.style.strokeDasharray = `${progress} 1`;
    const position = still
      ? 0.72
      : phase < 0.4
        ? progress
        : (phase - 0.4) / 0.6;
    const point = path.getPointAtLength(path.getTotalLength() * position);
    const dot = ref.current!.querySelector(".rollout-dot")!;
    dot.setAttribute("cx", String(point.x));
    dot.setAttribute("cy", String(point.y));
    ref.current!.querySelector(".convergence")!.textContent =
      `J ${(still ? 0.98 : 0.2 + 0.78 * (1 - Math.exp(-phase * 12))).toFixed(2)}`;
    ref
      .current!.querySelectorAll<SVGPathElement>(".exploration")
      .forEach((branch, i) => {
        branch.style.opacity = String(
          still
            ? 0.28
            : 0.15 +
                (0.24 *
                  Math.max(0, 1 - phase * 2) *
                  (1 + Math.sin(seconds + i))) /
                  2,
        );
      });
  });
  return (
    <svg ref={ref} viewBox="0 0 320 180" aria-hidden="true">
      <g
        stroke="var(--accent-neutral-line)"
        fill="none"
        strokeWidth=".6"
        opacity=".4"
      >
        <path d="M28 22V155H298" />
        <path
          d="M28 110H294M28 65H294M90 25V155M150 25V155M210 25V155M270 25V155"
          strokeDasharray="2 5"
          opacity=".35"
        />
      </g>
      <g stroke="var(--accent-neutral-line)" fill="none" strokeWidth="1">
        <path
          className="exploration"
          opacity=".28"
          d="M38 140C55 30 128 36 98 110S185 151 200 80S247 88 270 52"
        />
        <path
          className="exploration"
          opacity=".28"
          d="M38 140C115 150 63 44 155 38S209 140 270 52"
        />
        <path
          className="exploration"
          opacity=".28"
          d="M38 140C56 74 138 169 170 109S215 25 270 52"
        />
      </g>
      <motion.path
        className="policy-path"
        pathLength="1"
        d={
          active
            ? "M38 140C93 143 78 67 140 90S210 22 270 58"
            : "M38 140C93 143 78 67 140 90S210 22 270 52"
        }
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        animate={{ opacity: active ? 1 : 0.8 }}
        transition={{ duration: reduced ? 0 : 0.5 }}
      />
      <circle
        className="rollout-dot"
        cx="38"
        cy="140"
        r="2.7"
        fill="currentColor"
      />
      <motion.g
        animate={{ y: active ? 6 : 0 }}
        transition={{ duration: reduced ? 0 : 0.5 }}
      >
        <circle
          cx="270"
          cy="52"
          r="8"
          fill="var(--accent-primary-soft)"
          stroke="currentColor"
          strokeWidth=".7"
        />
        <circle cx="270" cy="52" r="2" fill="currentColor" />
      </motion.g>
      <text
        className="convergence"
        x="293"
        y="18"
        textAnchor="end"
        fill="currentColor"
        fontFamily="var(--font-mono)"
        fontSize="8"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        J 0.98
      </text>
    </svg>
  );
}
