import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePausableAnimation } from "./usePausableAnimation";

const layers = [
  { label: "PERCEPTION", x: 46, y: 116 },
  { label: "PHYSICAL PRIORS", x: 69, y: 76 },
  { label: "DECISION / CONTROL", x: 92, y: 36 },
];
export default function ArchitectureDiagram({ active }: { active: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();
  usePausableAnimation(ref, (seconds, still) => {
    const root = ref.current!;
    root.querySelectorAll<SVGPathElement>(".signal-path").forEach((path, i) => {
      const dot = root.querySelector<SVGCircleElement>(`[data-signal="${i}"]`);
      const point = path.getPointAtLength(
        path.getTotalLength() * (still ? 0.5 : (seconds * 0.2 + i * 0.33) % 1),
      );
      dot?.setAttribute("cx", String(point.x));
      dot?.setAttribute("cy", String(point.y));
    });
  });
  return (
    <svg ref={ref} viewBox="0 0 320 180" aria-hidden="true">
      <g
        fill="none"
        stroke="var(--accent-neutral-line)"
        strokeWidth=".6"
        opacity=".3"
      >
        <path d="M20 159H300M33 20V164" strokeDasharray="2 5" />
      </g>
      {[0, 1, 2].map((i) => (
        <motion.g
          key={i}
          animate={{ opacity: active && i > 0 ? 0.22 : 0.65 }}
          transition={{ duration: reduced ? 0 : 0.5 }}
        >
          <path
            className="signal-path"
            d={`M${82 + i * 65} 130 C${70 + i * 65} 90,${130 + i * 45} 98,${120 + i * 50} 50`}
            fill="none"
            stroke="currentColor"
            strokeWidth=".8"
          />
          <circle
            data-signal={i}
            cx={110 + i * 50}
            cy="86"
            r={active && i === 0 ? 2.7 : 1.9}
            fill="currentColor"
          />
        </motion.g>
      ))}
      {layers.map((layer, i) => (
        <motion.g
          key={layer.label}
          animate={{ y: active ? (1 - i) * 7 : 0 }}
          transition={{ duration: reduced ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <path
            d={`M${layer.x} ${layer.y}l135 -14 38 25 -135 14Z`}
            fill="var(--bg-base)"
            fillOpacity=".72"
            stroke="currentColor"
            strokeWidth=".8"
          />
          <path
            d={`M${layer.x + 12} ${layer.y + 8}l135 -14`}
            fill="none"
            stroke="currentColor"
            strokeWidth=".6"
            opacity=".25"
          />
          <circle
            cx={layer.x + 23}
            cy={layer.y + 1}
            r="2"
            fill="currentColor"
          />
          <text
            x={layer.x + 34}
            y={layer.y + 4}
            fill="currentColor"
            fontFamily="var(--font-mono)"
            fontSize="6.5"
            letterSpacing=".3"
          >
            {layer.label}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}
