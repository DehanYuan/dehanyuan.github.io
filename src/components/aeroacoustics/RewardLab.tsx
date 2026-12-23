import { useState } from "react";
import type { DrlFlowNoiseProject } from "../../data/projects";
import FigureTabs from "./FigureTabs";
export default function RewardLab({
  project: p,
}: {
  project: DrlFlowNoiseProject;
}) {
  const [selected, setSelected] = useState("initial"),
    [hover, setHover] = useState<{ metric: number; row: number } | null>(null);
  const choices = [
    { id: "initial", label: p.results[0].label },
    { id: "pressure", label: "Pressure-RL" },
    ...p.results.slice(1),
  ];
  return (
    <div className="reward-lab">
      <div className="studio-segment" role="group" aria-label="Reward strategy">
        {choices.map((c) => (
          <button
            key={c.id}
            aria-pressed={selected === c.id}
            onClick={() => setSelected(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
      {selected === "pressure" && (
        <div className="pressure-result" aria-live="polite">
          <span className="eyebrow">REPORTED PRESSURE TEST / Pa</span>
          <p className="pressure-readout mono">
            {p.pressure.before.toFixed(4)} <span>→</span>{" "}
            {p.pressure.after.toFixed(4)}
          </p>
          <p>{p.pressure.description}</p>
          <span className="source-reference mono">{p.pressure.source}</span>
        </div>
      )}
      <div className="metric-chart-grid">
        {p.metrics.map((metric, m) => (
          <div
            className="studio-metric-chart"
            key={metric.label}
            data-result-metric={m}
          >
            <header>
              <h3>{metric.label}</h3>
              <span className="mono">{metric.unit}</span>
            </header>
            <svg
              viewBox="0 0 380 165"
              role="group"
              aria-label={`${metric.label}, exact Table II values`}
            >
              {p.results.map((row, r) => {
                const y = 35 + r * 39,
                  low = m === 5 ? 100 : 0,
                  high = m === 5 ? 130 : metric.max;
                const x = (v: number) => 125 + ((v - low) / (high - low)) * 190;
                const value = row.values[m],
                  end = m === 5 ? row.values[6] : value;
                const active = selected === row.id || selected === "pressure";
                return (
                  <g
                    key={row.id}
                    tabIndex={0}
                    role="img"
                    aria-label={`${row.label}: ${m === 5 ? value + "–" + end + " dB" : value.toFixed(2)}`}
                    data-result-case={row.id}
                    onMouseEnter={() => setHover({ metric: m, row: r })}
                    onFocus={() => setHover({ metric: m, row: r })}
                    onMouseLeave={() => setHover(null)}
                    onBlur={() => setHover(null)}
                    opacity={active ? 1 : 0.35}
                  >
                    <text x="8" y={y + 5}>
                      {row.label}
                    </text>
                    {m === 5 ? (
                      <>
                        <line
                          x1={x(value)}
                          x2={x(end)}
                          y1={y}
                          y2={y}
                          stroke={row.color}
                          strokeWidth="5"
                        />
                        <circle cx={x(value)} cy={y} r="4" fill={row.color} />
                        <circle cx={x(end)} cy={y} r="4" fill={row.color} />
                      </>
                    ) : (
                      <rect
                        x="125"
                        y={y - 8}
                        width={x(value) - 125}
                        height="16"
                        rx="2"
                        fill={row.color}
                      />
                    )}
                    <text x="324" y={y + 4} className="chart-value">
                      {m === 5 ? `${value}–${end}` : value.toFixed(2)}
                    </text>
                  </g>
                );
              })}
              <path d="M125 145H315" stroke="var(--border-subtle)" />
              <text x="125" y="160">
                {m === 5 ? "100" : "0"}
              </text>
              <text x="315" y="160" textAnchor="end">
                {metric.max}
              </text>
            </svg>
          </div>
        ))}
      </div>
      <div className="metric-readout mono" aria-live="polite">
        {hover
          ? `${p.results[hover.row].label} / ${p.metrics[hover.metric].label}: ${hover.metric === 5 ? p.results[hover.row].values.slice(5).join("–") + " dB" : p.results[hover.row].values[hover.metric].toFixed(2)}`
          : "TABLE II · Published testing results · Focus or hover a mark to inspect"}
      </div>
      <div className="studio-table-scroll">
        <table className="studio-table">
          <caption>Table II · exact published values</caption>
          <thead>
            <tr>
              <th scope="col">Policy</th>
              {p.metrics.slice(0, 5).map((m) => (
                <th key={m.label} scope="col">
                  {m.label}
                </th>
              ))}
              <th scope="col">OASPL min (dB)</th>
              <th scope="col">OASPL max (dB)</th>
            </tr>
          </thead>
          <tbody>
            {p.results.map((row) => (
              <tr key={row.id} data-selected={selected === row.id}>
                <th scope="row">{row.label}</th>
                {row.values.map((v, i) => (
                  <td key={i} className="mono">
                    {i < 5 ? v.toFixed(2) : v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <aside className="studio-insight">
        <span className="eyebrow">THE TRADE-OFF</span>
        {p.tradeoff.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </aside>
      <FigureTabs
        key={selected}
        groups={p.training}
        figures={p.figures}
        initialId={
          selected === "pressure"
            ? "pressure"
            : selected === "initial"
              ? "testing"
              : selected
        }
        label="Training and testing evidence"
      />
    </div>
  );
}
