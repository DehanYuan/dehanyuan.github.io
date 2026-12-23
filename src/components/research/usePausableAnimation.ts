import { useEffect, useRef, type RefObject } from "react";

/** One clock per illustration; no per-frame React updates or hidden-tab work. */
export function usePausableAnimation<T extends Element>(
  ref: RefObject<T | null>,
  draw: (seconds: number, reduced: boolean) => void,
) {
  const latestDraw = useRef(draw);
  useEffect(() => {
    latestDraw.current = draw;
  }, [draw]);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      previous = 0,
      elapsed = 0,
      visible = false;
    const tick = (now: number) => {
      if (previous) elapsed += Math.min((now - previous) / 1000, 0.05);
      previous = now;
      latestDraw.current(elapsed, false);
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      element.setAttribute(
        "data-motion-state",
        media.matches
          ? "reduced"
          : visible && !document.hidden
            ? "running"
            : "paused",
      );
      if (visible && !document.hidden && !media.matches)
        frame = requestAnimationFrame(tick);
      else if (media.matches) latestDraw.current(0, true);
    };
    latestDraw.current(0, media.matches);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.05 },
    );
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    media.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", sync);
    };
  }, [ref]);
}
