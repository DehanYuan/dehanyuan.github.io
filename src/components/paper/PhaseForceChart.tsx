import { useState, type PointerEvent } from "react";
import type { PhaseDatum, PaperFigure } from "../../data/projects";
import FigureLightbox from "./FigureLightbox";
const format = (value: number) => String(value).replace("-", "−");
export default function PhaseForceChart({
  data,
  source,
}: {
  data: PhaseDatum[];
  source: PaperFigure;
}) {
  const [selected, setSelected] = useState(2);
  const [shown, setShown] = useState({ minimum: true, mean: true });
  const current = data[selected];
  const x = (phase: number) => 58 + (phase / 360) * 684;
  const y = (force: number) => 36 + ((5 - force) / 20) * 272;
  const series = [
    {
      key: "minimum" as const,
      label: "Minimum Fₓ",
      color: "var(--accent-primary)",
      dash: undefined,
    },
    {
      key: "mean" as const,
      label: "Mean Fₓ",
      color: "var(--accent-neutral-line)",
      dash: "5 5",
    },
  ];
  const path = (key: "minimum" | "mean") =>
    data
      .map((point, i) => `${i ? "L" : "M"}${x(point.phase)},${y(point[key])}`)
      .join(" ");
  const pointAtPointer = (event: PointerEvent<SVGSVGElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const position = ((event.clientX - bounds.left) / bounds.width) * 800;
    const nearest = data.reduce(
      (best, point, i) =>
        Math.abs(x(point.phase) - position) <
        Math.abs(x(data[best].phase) - position)
          ? i
          : best,
      0,
    );
    setSelected(nearest);
  };
  return (
    <div className="phase-chart">
      <div className="chart-toolbar">
        <span className="source-reference mono">
          PUBLISHED VALUES / FIGURE 5
        </span>
        <div
          className="chart-legend"
          role="group"
          aria-label="Visible force series"
        >
          {series.map((item) => (
            <button
              key={item.key}
              aria-pressed={shown[item.key]}
              onClick={() =>
                setShown((previous) => ({
                  ...previous,
                  [item.key]: !previous[item.key],
                }))
              }
            >
              <span className={`legend-key ${item.key}`} />
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <svg
        className="force-plot"
        viewBox="0 0 800 365"
        role="img"
        aria-label="Published minimum and mean horizontal forces by phase angle"
        onPointerMove={pointAtPointer}
      >
        {[-15, -10, -5, 0, 5].map((tick) => (
          <g key={tick}>
            <path
              d={`M58 ${y(tick)}H742`}
              stroke={
                tick === 0 ? "var(--border-strong)" : "var(--border-subtle)"
              }
              strokeDasharray={tick === 0 ? undefined : "2 5"}
            />
            <text
              x="45"
              y={y(tick) + 4}
              textAnchor="end"
              className="chart-tick"
            >
              {format(tick)}
            </text>
          </g>
        ))}
        {data.map((point) => (
          <g key={point.phase}>
            <path
              d={`M${x(point.phase)} 308v5`}
              stroke="var(--border-strong)"
            />
            <text
              x={x(point.phase)}
              y="331"
              textAnchor="middle"
              className="chart-tick"
            >
              {point.phase}°
            </text>
          </g>
        ))}
        <text x="22" y="23" className="chart-axis">
          Fₓ
        </text>
        <text x="742" y="355" textAnchor="end" className="chart-axis">
          Phase lag ψ
        </text>
        <path
          d={`M${x(current.phase)} 36V308`}
          stroke="var(--accent-primary)"
          strokeOpacity=".22"
          strokeDasharray="3 5"
        />
        {series
          .filter((item) => shown[item.key])
          .map((item) => (
            <g key={item.key} data-series={item.key}>
              <path
                d={path(item.key)}
                fill="none"
                stroke={item.color}
                strokeWidth="1.7"
                strokeDasharray={item.dash}
              />
              {data.map((point, i) => (
                <circle
                  key={point.phase}
                  cx={x(point.phase)}
                  cy={y(point[item.key])}
                  r={i === selected ? 4.5 : 2.5}
                  fill={i === selected ? item.color : "var(--bg-base)"}
                  stroke={item.color}
                  strokeWidth="1.4"
                />
              ))}
            </g>
          ))}
        {!shown.minimum && !shown.mean && (
          <text x="400" y="165" textAnchor="middle" className="chart-empty">
            Select a series to explore.
          </text>
        )}
      </svg>
      <div className="chart-readout mono" aria-live="polite" aria-atomic="true">
        <span>ψ = {current.phase}°</span>
        {shown.minimum && (
          <span>
            Minimum Fₓ <strong>{format(current.minimum)}</strong>
          </span>
        )}
        {shown.mean && (
          <span>
            Mean Fₓ <strong>{format(current.mean)}</strong>
          </span>
        )}
        {!shown.minimum && !shown.mean && <span>No series selected</span>}
      </div>
      <div
        className="phase-choices"
        role="group"
        aria-label="Select phase angle"
      >
        {data.map((point, i) => (
          <button
            key={point.phase}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            {point.phase}°
          </button>
        ))}
      </div>
      <p className="editorial-note">
        Negative Fₓ indicates thrust; positive Fₓ indicates drag. Lines connect
        the published labels as visual guides, not an interpolated model. Values
        retain the paper’s plotted scale; no SI units are inferred.
      </p>
      <details className="paper-details">
        <summary>Exact values & source figure</summary>
        <div className="table-scroll">
          <table>
            <caption>Transcription of Figure 5 · PDF p. 5</caption>
            <thead>
              <tr>
                <th scope="col">ψ (deg.)</th>
                <th scope="col">Minimum Fₓ</th>
                <th scope="col">Mean Fₓ</th>
              </tr>
            </thead>
            <tbody>
              {data.map((point) => (
                <tr key={point.phase}>
                  <th scope="row">{point.phase}°</th>
                  <td>{format(point.minimum)}</td>
                  <td>{format(point.mean)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <FigureLightbox figure={source} />
      </details>
    </div>
  );
}
