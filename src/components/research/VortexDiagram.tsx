import { useRef } from "react";
import { usePausableAnimation } from "./usePausableAnimation";

/** Qualitative Kármán wake illustration, deliberately not a CFD solver. */
export default function VortexDiagram({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef(0);
  const angle = useRef(0);
  const strength = useRef(1);
  usePausableAnimation(ref, (seconds, still) => {
    const ctx = ref.current!.getContext("2d");
    if (!ctx) return;
    const width = 320,
      height = 180;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, width, height);
    angle.current +=
      ((still ? 0 : active ? target.current : 0) - angle.current) * 0.035;
    if (still) { angle.current = 0; strength.current = 1; }
    const time = still ? 2 : seconds;
    strength.current +=
      ((active && !still ? 1.2 : 1) - strength.current) * 0.035;
    const intensity = still ? 1 : strength.current;
    ctx.save();
    ctx.translate(0, 90);
    ctx.rotate(angle.current * 0.08);
    ctx.translate(0, -90);
    for (let row = 0; row < 15; row++) {
      ctx.beginPath();
      ctx.strokeStyle =
        row % 3 === 0 ? "rgba(92,115,130,.48)" : "rgba(158,149,137,.24)";
      ctx.lineWidth = 0.65;
      for (let x = 8; x <= 314; x += 3) {
        const y0 = 20 + row * 10;
        const radius = Math.exp(-Math.pow((x - 73) / 28, 2));
        const deflection =
          (y0 < 90 ? -1 : 1) *
          22 *
          radius *
          Math.exp(-Math.pow((y0 - 90) / 35, 2));
        const downstream = Math.max(0, x - 92);
        const wake =
          Math.sin(downstream / 23 - time * 1.5) *
          (1 - Math.exp(-downstream / 60)) *
          9 *
          Math.exp(-Math.pow((y0 - 90) / 36, 2)) *
          intensity;
        const y = y0 + deflection + wake;
        if (x === 8) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // Alternating, advecting spiral vortices downstream of the cylinder.
    for (let i = 0; i < 7; i++) {
      const age = (time * 18 + i * 31) % 217;
      const sign = i % 2 ? 1 : -1;
      const x = 101 + age,
        y = 90 + sign * (10 + age * 0.035);
      ctx.beginPath();
      ctx.strokeStyle =
        i % 2 ? "rgba(158,149,137,.43)" : "rgba(92,115,130,.52)";
      ctx.lineWidth = 0.7;
      for (let j = 0; j <= 48; j++) {
        const phase = (j / 48) * Math.PI * 3 * sign + time * 0.4 * sign;
        const radius = (j / 48) * (4 + age * 0.025) * intensity;
        const px = x + Math.cos(phase) * radius,
          py = y + Math.sin(phase) * radius;
        if (!j) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.fillStyle = "#FAF9F5";
    ctx.strokeStyle = "#5C7382";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(73, 90, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(158,149,137,.45)";
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(16, 90);
    ctx.lineTo(302, 90);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  });
  return (
    <canvas
      ref={ref}
      width="640"
      height="360"
      aria-hidden="true"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        target.current = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
      }}
      onPointerLeave={() => {
        target.current = 0;
      }}
    />
  );
}
