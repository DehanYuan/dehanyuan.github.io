import { useRef, useState } from "react";
import { usePausableAnimation } from "../research/usePausableAnimation";
import type { TandemForceMethodsProject } from "../../data/projects";

const W = 720,
  H = 300,
  TAU = Math.PI * 2;
type Point = { x: number; y: number };
/** Qualitative kinematics and wake glyphs, not a numerical flow/force solution.
 * The sweeping control boundary illustrates the paper's diagnostic question.
 * No changing component curves, force values or calibrated color scale are invented.
 */
export default function ForceMethodsPreview({
  preview,
  fallback,
  fallbackAlt,
}: {
  preview: TandemForceMethodsProject["preview"];
  fallback: string;
  fallbackAlt: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const painted = useRef(false);
  const [ready, setReady] = useState(false);
  usePausableAnimation(ref, (seconds, reduced) => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const t = 8 + (reduced ? 0.28 : seconds / 4.8);
    const scale = 21;
    const originX = 46;
    const center = H / 2;
    const lag = (preview.phaseDegrees / 180) * Math.PI;
    const plate = (time: number, index: number): Point[] => {
      // Eq. (1) in this paper uses +ψ; Canvas y reverses the physical y axis.
      const phase = TAU * time + index * lag;
      let x = originX + index * preview.spacingRatio * scale;
      let y = center - preview.amplitudeRatio * scale * Math.cos(phase);
      const points = [{ x, y }];
      for (let i = 1; i <= 24; i++) {
        const s = (i - 0.5) / 24;
        const angle = -0.65 * s * s * Math.sin(phase - s * 1.3);
        x += (scale / 24) * Math.cos(angle);
        y += (scale / 24) * Math.sin(angle);
        points.push({ x, y });
      }
      return points;
    };
    const packets: (Point & { sign: number; age: number; alpha: number })[] =
      [];
    for (let p = 0; p < 2; p++) {
      const last = Math.floor(t * 2 + (p * preview.phaseDegrees) / 180);
      for (let n = last - 24; n <= last; n++) {
        const birth = (n - (p * preview.phaseDegrees) / 180) / 2;
        const age = t - birth;
        if (age < 0) continue;
        const tail = plate(birth, p).at(-1)!;
        const x = tail.x + age * 74;
        if (x > W + 35) continue;
        const sign = n % 2 ? -1 : 1;
        const encounter =
          p === 0
            ? Math.exp(
                -Math.pow(
                  (x - (originX + preview.spacingRatio * scale)) / 48,
                  2,
                ),
              )
            : 0;
        const y =
          tail.y +
          sign * (12 + 10 * Math.min(age, 2)) +
          encounter * 15 * Math.sin(TAU * t + lag);
        packets.push({
          x,
          y,
          sign,
          age,
          alpha:
            Math.min(1, age * 5) *
            Math.min(1, (W + 35 - x) / 65) *
            Math.exp(-age * 0.07),
        });
      }
    }
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#FAF9F5";
    ctx.fillRect(0, 0, W, H);
    // Domain shown in L units; the boundary moves within the real page's 9…30 range.
    const right =
      originX +
      scale *
        (preview.boundaryMin +
          (preview.boundaryMax - preview.boundaryMin) *
            (0.5 - 0.5 * Math.cos(seconds * 0.32 + (reduced ? 1.1 : 0))));
    const left = originX + 5 * scale;
    ctx.fillStyle = "rgba(92,115,130,.045)";
    ctx.fillRect(left, 40, right - left, 220);
    for (let row = 0; row < 11; row++) {
      let y = 47 + row * 20.5;
      ctx.beginPath();
      ctx.strokeStyle =
        row % 2 ? "rgba(158,149,137,.17)" : "rgba(92,115,130,.22)";
      ctx.lineWidth = 0.75;
      for (let x = 15; x <= W - 15; x += 7) {
        let slope = 0;
        for (const v of packets) {
          const dx = x - v.x,
            dy = y - v.y;
          slope += ((v.sign * 15 * dx) / (dx * dx + dy * dy + 240)) * v.alpha;
        }
        y += Math.max(-0.65, Math.min(0.65, slope)) * 7;
        if (x === 15) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    for (const v of packets) {
      const r = 8 + Math.min(v.age, 3) * 4;
      const color = v.sign > 0 ? "92,115,130" : "110,128,113";
      const fill = ctx.createRadialGradient(v.x, v.y, 0, v.x, v.y, r * 2.2);
      fill.addColorStop(0, `rgba(${color},${0.3 * v.alpha})`);
      fill.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = fill;
      ctx.fillRect(v.x - r * 2.2, v.y - r * 2.2, r * 4.4, r * 4.4);
      // Closed vorticity contours distinguish this overview from the first card's spirals.
      for (const f of [0.65, 1.15]) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${color},${0.42 * v.alpha})`;
        ctx.lineWidth = 0.8;
        ctx.ellipse(
          v.x,
          v.y,
          r * f * 1.45,
          r * f * 0.7,
          v.sign * 0.25 * Math.sin(t * TAU + v.age),
          0,
          TAU,
        );
        ctx.stroke();
      }
    }
    for (let p = 0; p < 2; p++) {
      const points = plate(t, p);
      ctx.beginPath();
      points.forEach((point, i) =>
        i ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y),
      );
      ctx.strokeStyle = "#465B68";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(points[0].x, points[0].y, 2.8, 0, TAU);
      ctx.fillStyle = "#465B68";
      ctx.fill();
      ctx.strokeStyle = "rgba(158,149,137,.4)";
      ctx.lineWidth = 0.8;
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(points[0].x, center - 24);
      ctx.lineTo(points[0].x, center + 24);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    // Both volume and outer-boundary information matter; this is not a force readout.
    ctx.strokeStyle = "rgba(92,115,130,.55)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 5]);
    ctx.strokeRect(left, 40, right - left, 220);
    ctx.setLineDash([]);
    ctx.strokeStyle = "#6E8071";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(right, 40);
    ctx.lineTo(right, 260);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const y = 59 + ((i / 6 + seconds * 0.045) % 1) * 180;
      ctx.beginPath();
      ctx.arc(right, y, 1.8, 0, TAU);
      ctx.fillStyle = "rgba(110,128,113,.75)";
      ctx.fill();
    }
    if (!painted.current) {
      painted.current = true;
      setReady(true);
    }
  });
  return (
    <div className={`methods-flow-preview${ready ? " is-ready" : ""}`}>
      <img
        src={fallback}
        alt={fallbackAlt}
        loading="lazy"
        width="1490"
        height="515"
        aria-hidden={ready ? true : undefined}
      />
      <canvas
        ref={ref}
        width={W * 2}
        height={H * 2}
        role="img"
        aria-label={preview.description}
        aria-hidden={!ready ? true : undefined}
      />
    </div>
  );
}
