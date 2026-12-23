import { useEffect, useRef } from "react";
export default function FlowCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0,
      height = 0,
      frame = 0,
      time = 0,
      visible = false;
    let pointer = { x: -1000, y: -1000 },
      trail = { x: -1000, y: -1000 };
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      trail.x += (pointer.x - trail.x) * 0.045;
      trail.y += (pointer.y - trail.y) * 0.045;
      for (let row = -12; row < 38; row++) {
        ctx.beginPath();
        ctx.strokeStyle =
          row % 4 === 0 ? "rgba(92,115,130,.29)" : "rgba(158,149,137,.12)";
        ctx.lineWidth = 0.65;
        for (let x = 0; x <= width + 8; x += 8) {
          const base = height * 0.43 + row * 18;
          const bell = Math.exp(
            -Math.pow((x - width * 0.73) / (width * 0.24), 2),
          );
          const contour = Math.sin(row * 0.115 + x / 390 + time) * 116 * bell;
          const distance = Math.hypot(x - trail.x, base - trail.y);
          const bend = media.matches
            ? 0
            : Math.exp((-distance * distance) / 22000) *
              Math.sin(time * 2 + row * 0.12) *
              38;
          const y = base + contour + bend;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      // Drafting references remain subtle and static.
      ctx.strokeStyle = "rgba(158,149,137,.16)";
      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.moveTo(width * 0.73, 36);
      ctx.lineTo(width * 0.73, height - 36);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(width * 0.73, height * 0.43, 56, 0, Math.PI * 2);
      ctx.stroke();
    };
    const tick = () => {
      time += 0.003;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !media.matches)
        frame = requestAnimationFrame(tick);
      else draw();
    };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const leave = () => {
      pointer = { x: -1000, y: -1000 };
    };
    const parent = canvas.parentElement!;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    const sizing = new ResizeObserver(resize);
    sizing.observe(canvas);
    parent.addEventListener("pointermove", move);
    parent.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", sync);
    media.addEventListener("change", sync);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizing.disconnect();
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", sync);
    };
  }, []);
  return <canvas ref={ref} className="flow-canvas" aria-hidden="true" />;
}
