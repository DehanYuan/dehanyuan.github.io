import { useId, useRef, useState, type PointerEvent } from "react";
import type { TandemForceMethodsProject } from "../../data/projects";
import FigureLightbox from "../paper/FigureLightbox";
export default function ControlVolumeWorkbench({
  modes,
  figures,
  uiNotes,
}: Pick<TandemForceMethodsProject, "modes" | "figures" | "uiNotes">) {
  const [modeIndex, setModeIndex] = useState(0);
  const [boundary, setBoundary] = useState(9);
  const dragging = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const mode = modes[modeIndex];
  const reference = figures.panorama;
  const region = reference.plot!;
  const figure = figures[mode.figure];
  const plot = figure.plot!;
  const cursor =
    plot.tickPixels[0] +
    ((boundary - plot.xTicks[0]) / (plot.xTicks[1] - plot.xTicks[0])) *
      (plot.tickPixels[1] - plot.tickPixels[0]);
  const explanation = mode.intervals.find(
    (interval) => boundary <= interval.until,
  )!;
  const setAtPointer = (event: PointerEvent<SVGSVGElement>) => {
    if (!dragging.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 660;
    const physical = (x - 42) / 20;
    setBoundary(Math.max(9, Math.min(30, Math.round(physical))));
  };
  return (
    <div className={`control-workbench track-${mode.id}`}>
      <div
        className="diagnostic-segment theory-switch"
        role="group"
        aria-label="Control-volume theory"
      >
        {modes.map((item, i) => (
          <button
            key={item.id}
            aria-pressed={i === modeIndex}
            onClick={() => setModeIndex(i)}
          >
            {item.id.toUpperCase()} · Eq. ({item.equation}) · ψ = {item.phase}°
          </button>
        ))}
      </div>
      <div className="cv-canvas">
        <svg
          ref={svgRef}
          viewBox="0 0 660 310"
          role="group"
          aria-label="Calibrated spatial reference with movable control-volume boundary"
          onPointerMove={setAtPointer}
          onPointerUp={() => {
            dragging.current = false;
          }}
          onPointerCancel={() => {
            dragging.current = false;
          }}
        >
          <defs>
            <pattern
              id={`${id}-hatch`}
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M-2 7L7 -2M0 9L9 0"
                stroke="var(--accent-neutral-line)"
                strokeWidth=".6"
                strokeOpacity=".32"
              />
            </pattern>
            <clipPath id={`${id}-window`}>
              <rect x="42" y="50" width="600" height="200" />
              {/* Retain the original colorbar’s negative label just outside x/c = 0. */}
              <rect x="36" y="215" width="80" height="30" />
            </clipPath>
          </defs>
          <rect
            x="42"
            y="25"
            width="600"
            height="250"
            fill="var(--bg-recessed)"
          />
          <rect
            x="42"
            y="25"
            width="600"
            height="250"
            fill={`url(#${id}-hatch)`}
          />
          <image
            href={reference.src}
            x={42 - (region.left * 600) / (region.right - region.left)}
            y={50 - (region.top * 200) / (region.bottom - region.top)}
            width={(reference.width * 600) / (region.right - region.left)}
            height={(reference.height * 200) / (region.bottom - region.top)}
            preserveAspectRatio="none"
            clipPath={`url(#${id}-window)`}
          />
          <rect
            data-control-volume
            x="142"
            y="25"
            width={(boundary - 5) * 20}
            height="250"
            fill="var(--track-soft)"
            stroke="var(--track-color)"
            strokeWidth="1.7"
          />
          <line
            data-cv-boundary
            x1={42 + boundary * 20}
            x2={42 + boundary * 20}
            y1="25"
            y2="275"
            stroke="var(--track-color)"
            strokeWidth="3"
          />
          <line
            x1={42 + boundary * 20}
            x2={42 + boundary * 20}
            y1="25"
            y2="275"
            stroke="transparent"
            strokeWidth="22"
            className="cv-drag-handle"
            onPointerDown={(event) => {
              dragging.current = true;
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
          />
          {[0, 5, 10, 15, 20, 25, 30].map((x) => (
            <text
              key={x}
              x={42 + x * 20}
              y="296"
              textAnchor="middle"
              className="cv-label"
            >
              {x}
            </text>
          ))}
          <text x="13" y="30" className="cv-label">
            5
          </text>
          <text x="10" y="278" className="cv-label">
            −5
          </text>
        </svg>
      </div>
      <div className="cv-controls">
        <label htmlFor={`${id}-range`}>
          Right boundary <strong className="mono">Xw = {boundary}</strong>
        </label>
        <input
          id={`${id}-range`}
          type="range"
          min="9"
          max="30"
          step="1"
          value={boundary}
          onChange={(event) => setBoundary(Number(event.target.value))}
          aria-label="Control-volume right boundary Xw"
          aria-valuetext={`Xw ${boundary}; left boundary fixed at 5`}
        />
        <span className="mono">9 → 30</span>
      </div>
      <p className="diagnostic-note">{uiNotes.spatialReference}</p>
      <div className="scan-header">
        <span className="track-badge">
          {mode.id.toUpperCase()} / Eq. ({mode.equation})
        </span>
        <span className="mono">
          ψ = {mode.phase}° · {mode.total}
        </span>
      </div>
      <div className="calibrated-plot">
        <img
          src={figure.src}
          width={figure.width}
          height={figure.height}
          alt={figure.alt}
          loading="lazy"
        />
        <svg
          viewBox={`0 0 ${figure.width} ${figure.height}`}
          aria-hidden="true"
        >
          <line
            data-plot-cursor
            x1={cursor}
            x2={cursor}
            y1={plot.top}
            y2={plot.bottom}
            stroke="var(--track-color)"
            strokeWidth="2.5"
            strokeDasharray="5 4"
          />
          <circle cx={cursor} cy={plot.top} r="4" fill="var(--track-color)" />
        </svg>
      </div>
      <div className="scan-explanation" aria-live="polite">
        <span className="mono">
          Xw = {boundary} / {explanation.title}
        </span>
        <p>{explanation.text}</p>
      </div>
      <p className="diagnostic-note mono">{uiNotes.sourceCursor}</p>
      <details className="diagnostic-disclosure">
        <summary>View original figure without the cursor</summary>
        <FigureLightbox key={figure.src} figure={figure} />
      </details>
    </div>
  );
}
