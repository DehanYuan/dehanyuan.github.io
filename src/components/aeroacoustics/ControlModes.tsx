import { useEffect, useRef, useState } from "react";
import type { DrlFlowNoiseProject } from "../../data/projects";
import FigureLightbox from "../paper/FigureLightbox";
export default function ControlModes({
  project: p,
}: {
  project: DrlFlowNoiseProject;
}) {
  const [mode, setMode] = useState(0),
    [index, setIndex] = useState(0),
    [playing, setPlaying] = useState(false);
  const frameRoot = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (index === p.frames.length - 1) setPlaying(false);
  }, [index, p.frames.length]);
  useEffect(() => {
    const el = frameRoot.current;
    if (!el) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      timer: ReturnType<typeof setInterval> | undefined;
    const sync = () => {
      clearInterval(timer);
      el.dataset.playback =
        playing && visible && !document.hidden && !media.matches
          ? "running"
          : "paused";
      if (el.dataset.playback === "running")
        timer = setInterval(
          () => setIndex((i) => Math.min(i + 1, p.frames.length - 1)),
          500,
        );
    };
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible)
        p.frames.forEach((f) => {
          const image = new Image();
          image.src = p.figures[f.figure].src;
        });
      sync();
    });
    observer.observe(el);
    const reduced = () => {
      if (media.matches) setPlaying(false);
      sync();
    };
    document.addEventListener("visibilitychange", sync);
    media.addEventListener("change", reduced);
    sync();
    return () => {
      clearInterval(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", reduced);
    };
  }, [playing, p]);
  const step = (delta: number) => {
    setPlaying(false);
    setIndex((i) => Math.max(0, Math.min(p.frames.length - 1, i + delta)));
  };
  return (
    <div className="control-modes">
      <div
        className="studio-segment"
        role="group"
        aria-label="Flow-control mechanism"
      >
        {p.modes.map((m, i) => (
          <button
            key={m.label}
            aria-pressed={mode === i}
            onClick={() => setMode(i)}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="mode-explanation">
        <FigureLightbox key={mode} figure={p.figures[p.modes[mode].figure]} />
        <div>
          <span className="eyebrow">{p.modes[mode].label}</span>
          <p>{p.modes[mode].description}</p>
        </div>
      </div>
      <div ref={frameRoot} className="cfd-player">
        <header>
          <span className="eyebrow">ORIGINAL CFD SNAPSHOTS / ξ = 1</span>
          <output className="mono" aria-live="polite">
            t* = {p.frames[index].time}
          </output>
        </header>
        <div className="cfd-frame">
          <FigureLightbox
            key={index}
            figure={p.figures[p.frames[index].figure]}
          />
          <img
            className="cfd-colorbar"
            src={p.figures.frameScale.src}
            width="65"
            height="285"
            alt={p.figures.frameScale.alt}
            loading="lazy"
          />
        </div>
        <div className="cfd-toolbar">
          <button
            onClick={() => step(-1)}
            disabled={index === 0}
            aria-label="Previous CFD frame"
          >
            ←
          </button>
          <button
            onClick={() => {
              if (index === p.frames.length - 1) setIndex(0);
              setPlaying((v) => !v);
            }}
            disabled={reducedMotion}
            aria-pressed={playing && !reducedMotion}
          >
            {reducedMotion
              ? "Reduced motion"
              : playing
                ? "Pause frames"
                : "Play frames"}
          </button>
          <button
            onClick={() => step(1)}
            disabled={index === p.frames.length - 1}
            aria-label="Next CFD frame"
          >
            →
          </button>
          <span className="mono">2 fps</span>
        </div>
        <label className="cfd-slider">
          <span className="mono">t* 25 → 36</span>
          <input
            type="range"
            min="25"
            max="36"
            step="1"
            value={p.frames[index].time}
            onChange={(e) => {
              setPlaying(false);
              setIndex(Number(e.target.value) - 25);
            }}
            aria-label="CFD snapshot time"
          />
        </label>
      </div>
    </div>
  );
}
