import { useRef, useState } from "react";
import { usePausableAnimation } from "../research/usePausableAnimation";
import type { ForceDecompositionProject } from "../../data/projects";

type Point = { x: number; y: number };
type Vortex = Point & {
  sign: number;
  age: number;
  origin: number;
  opacity: number;
};
const WIDTH = 720;
const HEIGHT = 500;
const LENGTH = 128;
const CENTER = 256;
const STARTS = [98, 344];
const TAU = Math.PI * 2;

/** Kinematic illustration, not LBM/FSI output. Geometry follows Fig. 1 / Eq. (1).
 * Length is preserved by integrating a bending tangent along the plate.
 * Wake packets and flow strokes are illustrative, not a solved flow field.
 */
export default function TandemPlatePreview({
  preview,
  fallback,
  fallbackAlt,
}: {
  preview: ForceDecompositionProject["preview"];
  fallback: string;
  fallbackAlt: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const painted = useRef(false);
  const [ready, setReady] = useState(false);
  const phaseLag = (preview.phaseDegrees / 180) * Math.PI;
  const amplitude = LENGTH * preview.amplitudeRatio;

  const plateAt = (time: number, index: number): Point[] => {
    const phase = TAU * time - index * phaseLag;
    let x = STARTS[index];
    // Canvas y increases downward, so the sign reverses the paper's y axis.
    let y = CENTER - amplitude * Math.cos(phase);
    const points = [{ x, y }];
    for (let i = 1; i <= 40; i++) {
      const s = (i - 0.5) / 40;
      const shape = s * s * (3 - 2 * s);
      const angle = -0.72 * shape * Math.sin(phase - 1.2 * shape);
      x += (LENGTH / 40) * Math.cos(angle);
      y += (LENGTH / 40) * Math.sin(angle);
      points.push({ x, y });
    }
    return points;
  };

  usePausableAnimation(ref, (seconds, still) => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    ctx.fillStyle = "#FAF9F5";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    // Playback speed is an editorial choice, not a measured flapping frequency.
    const time = 6 + (still ? 0.36 : seconds / 5.6);
    const plates = STARTS.map((_, i) => plateAt(time, i));
    const vortices: Vortex[] = [];
    for (let origin = 0; origin < 2; origin++) {
      const last = Math.floor(time * 2 - origin * 0.5);
      for (let i = last - 12; i <= last; i++) {
        const birth = (i + origin * 0.5) / 2;
        const age = time - birth;
        if (age < 0) continue;
        const tail = plateAt(birth, origin).at(-1)!;
        const x = tail.x + age * 235;
        if (x > WIDTH + 50) continue;
        const sign = i % 2 === 0 ? 1 : -1;
        let y = tail.y + sign * 8 * (1 - Math.exp(-age * 2));
        if (origin === 0) {
          const rear = plates[1][18];
          const encounter = Math.exp(-Math.pow((x - rear.x) / 93, 2));
          // Qualitative wake distortion near the moving rear plate.
          y += encounter * (26 * Math.sin(TAU * time - phaseLag) + sign * 17);
        } else {
          y += 14 * Math.sin(age * 2.3 + sign) * (1 - Math.exp(-age));
        }
        const entrance = Math.min(1, age / 0.14);
        const exit = Math.min(1, (WIDTH + 45 - x) / 90);
        vortices.push({
          x,
          y,
          age,
          sign,
          origin,
          opacity: entrance * exit * Math.exp(-age * 0.16),
        });
      }
    }

    // Extremely light drafting references; no physical grid scale is implied.
    ctx.strokeStyle = "rgba(158,149,137,.09)";
    ctx.lineWidth = 0.8;
    ctx.setLineDash([2, 7]);
    for (const y of [128, 256, 384]) {
      ctx.beginPath();
      ctx.moveTo(28, y);
      ctx.lineTo(694, y);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // A two-tone signed-vorticity wash, without calibrated values or colorbar.
    for (const vortex of vortices) {
      const radius = 19 + Math.min(vortex.age, 2) * 9;
      const color = vortex.sign > 0 ? "92,115,130" : "158,149,137";
      ctx.save();
      ctx.translate(vortex.x, vortex.y);
      ctx.rotate(vortex.sign * 0.24 * Math.sin(TAU * time));
      ctx.scale(1.5 + vortex.age * 0.08, 0.9);
      const wash = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      wash.addColorStop(0, `rgba(${color},${0.38 * vortex.opacity})`);
      wash.addColorStop(0.4, `rgba(${color},${0.18 * vortex.opacity})`);
      wash.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = wash;
      ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
      ctx.restore();
    }

    // Stream strokes bend around the shed packets and couple the two wakes.
    for (let row = 0; row < 15; row++) {
      let y = 89 + row * 24;
      ctx.beginPath();
      ctx.lineWidth = row % 3 === 0 ? 0.85 : 0.6;
      ctx.strokeStyle =
        row % 3 === 0 ? "rgba(92,115,130,.25)" : "rgba(158,149,137,.17)";
      for (let x = 28; x <= 695; x += 6) {
        let slope = 0;
        for (const vortex of vortices) {
          const dx = x - vortex.x,
            dy = y - vortex.y;
          slope +=
            ((vortex.sign * 27 * dx) / (dx * dx + dy * dy + 470)) *
            vortex.opacity;
        }
        for (let p = 0; p < 2; p++) {
          const leading = plates[p][0];
          const distance = Math.exp(
            -Math.pow((x - leading.x - LENGTH * 0.4) / 65, 2),
          );
          slope +=
            distance *
            0.16 *
            Math.sin(TAU * time - p * phaseLag) *
            Math.exp(-Math.pow((y - leading.y) / 60, 2));
        }
        y += Math.max(-0.9, Math.min(0.9, slope)) * 6;
        if (x === 28) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    for (const vortex of vortices) {
      const radius = 8 + Math.min(vortex.age, 2.5) * 6;
      ctx.strokeStyle =
        vortex.sign > 0
          ? `rgba(92,115,130,${0.48 * vortex.opacity})`
          : `rgba(158,149,137,${0.45 * vortex.opacity})`;
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      for (let i = 0; i <= 45; i++) {
        const fraction = i / 45;
        const theta = vortex.sign * (fraction * TAU * 1.35 - time * 2.2);
        const r = radius * fraction;
        const x = vortex.x + Math.cos(theta) * r * 1.35;
        const y = vortex.y + Math.sin(theta) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    for (let p = 0; p < 2; p++) {
      const points = plates[p],
        leading = points[0];
      // The vertical guide marks fixed horizontal position / prescribed heave.
      ctx.strokeStyle = "rgba(158,149,137,.35)";
      ctx.lineWidth = 0.8;
      ctx.setLineDash([2, 5]);
      ctx.beginPath();
      ctx.moveTo(leading.x, CENTER - amplitude - 18);
      ctx.lineTo(leading.x, CENTER + amplitude + 18);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      points.forEach((point, i) => {
        if (i === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
      });
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.strokeStyle = "#FAF9F5";
      ctx.lineWidth = 8;
      ctx.stroke();
      ctx.strokeStyle = p === 0 ? "#465B68" : "#5C7382";
      ctx.lineWidth = 3.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(leading.x, leading.y - 6);
      ctx.lineTo(leading.x, leading.y + 6);
      ctx.stroke();
      ctx.fillStyle = "#465B68";
      ctx.beginPath();
      ctx.arc(leading.x, leading.y, 3.4, 0, TAU);
      ctx.fill();
    }
    // Uniform incoming-flow arrows, intentionally independent of the wake glyphs.
    ctx.strokeStyle = "rgba(92,115,130,.65)";
    ctx.lineWidth = 1.1;
    for (const y of [222, 250, 278]) {
      ctx.beginPath();
      ctx.moveTo(24, y);
      ctx.lineTo(63, y);
      ctx.lineTo(57, y - 4);
      ctx.moveTo(63, y);
      ctx.lineTo(57, y + 4);
      ctx.stroke();
    }
    ctx.font = '15px "JetBrains Mono", monospace';
    ctx.fillStyle = "#5C7382";
    ctx.fillText("U∞", 28, 202);
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.fillStyle = "#6E6A61";
    ctx.fillText("FRONT PLATE", 98, 416);
    ctx.fillText("REAR PLATE", 344, 416);
    if (!painted.current) {
      painted.current = true;
      setReady(true);
    }
  });

  return (
    <div className={`tandem-preview${ready ? " is-ready" : ""}`}>
      <img
        className="tandem-fallback"
        src={fallback}
        alt={fallbackAlt}
        loading="lazy"
        width="800"
        height="560"
        aria-hidden={ready ? true : undefined}
      />
      <canvas
        ref={ref}
        width={WIDTH * 2}
        height={HEIGHT * 2}
        role="img"
        aria-hidden={!ready ? true : undefined}
        aria-label={preview.description}
      />
    </div>
  );
}
