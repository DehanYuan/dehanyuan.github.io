import { useEffect, useId, useRef, useState } from "react";
import type { PinballMode, PinballModel } from "../../data/projects";

/** Shared qualitative renderer. It never produces CFD fields, learned actions or acoustic readouts. */
export default function ThreeCylinderPinballCanvas({
  variant,
  model,
  fallback,
}: {
  variant: "card" | "hero";
  model: PinballModel;
  fallback: string;
}) {
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const root = useRef<HTMLDivElement>(null),
    canvas = useRef<HTMLCanvasElement>(null),
    redraw = useRef(() => {}),
    sync = useRef(() => {});
  const [mode, setMode] = useState<PinballMode>("baseline"),
    [rates, setRates] = useState<[number, number, number]>([0, 0, 0]),
    [paused, setPaused] = useState(false),
    [hover, setHover] = useState(false),
    [ready, setReady] = useState(false);
  const [layers, setLayers] = useState({
    vorticity: true,
    waves: true,
    geometry: true,
  });
  const uid = useId();
  const settings = useRef({ mode, rates, paused, hover, layers });
  useEffect(() => {
    settings.current = { mode, rates, paused, hover, layers };
    sync.current();
    redraw.current();
  }, [mode, rates, paused, hover, layers]);
  useEffect(() => {
    if (variant !== "card") return;
    const card = root.current?.closest(".project-card");
    if (!card) return;
    const enter = () => setHover(true),
      leave = () => setHover(false),
      blur = (e: Event) => {
        if (!card.contains((e as FocusEvent).relatedTarget as Node)) leave();
      };
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    card.addEventListener("focusin", enter);
    card.addEventListener("focusout", blur);
    return () => {
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
      card.removeEventListener("focusin", enter);
      card.removeEventListener("focusout", blur);
    };
  }, [variant]);
  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const ctx = element.getContext("2d");
    if (!ctx) return;
    // Two cached Gaussian sprites avoid allocating gradients for every puff/frame.
    const puffs = ["92,115,130", "184,123,100"].map((color) => {
      const texture = document.createElement("canvas");
      texture.width = texture.height = 128;
      const brush = texture.getContext("2d")!;
      const fill = brush.createRadialGradient(64, 64, 0, 64, 64, 64);
      fill.addColorStop(0, `rgba(${color},.54)`);
      fill.addColorStop(1, `rgba(${color},0)`);
      brush.fillStyle = fill;
      brush.fillRect(0, 0, 128, 128);
      return texture;
    });
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      frame = 0,
      previous = 0,
      time = 1.8,
      disposed = false,
      painted = false;
    const angles = [0, 0, 0];
    let strength = 1,
      decay = 0.09,
      spread = 1,
      direction = 0;
    const canRun = () =>
      visible && !document.hidden && !media.matches && !settings.current.paused;
    const draw = (dt = 0) => {
      if (disposed) return;
      time += dt;
      const s = settings.current;
      const selected =
        variant === "card" ? (s.hover ? "balanced" : "baseline") : s.mode;
      const preset = model.modes.find((m) => m.id === selected)!;
      const desired =
        selected === "manual"
          ? s.rates
          : preset.rates.map((v, i) =>
              selected === "baseline"
                ? 0
                : v *
                  (0.7 + 0.3 * Math.sin(time * 0.9 + i)) *
                  (selected === "balanced" ? Math.sin(time * 0.48) : 1),
            );
      const activity =
        selected === "manual"
          ? Math.max(
              0.25,
              1 - Math.min(1, Math.abs(desired[1] - desired[2]) / 6) * 0.65,
            )
          : preset.strength;
      const blend = canRun() && painted ? 1 - Math.exp(-dt * 4) : 1;
      strength += (activity - strength) * blend;
      decay += (preset.decay - decay) * blend;
      spread += (preset.spread - spread) * blend;
      direction += (preset.angle - direction) * blend;
      desired.forEach((rate, i) => (angles[i] += rate * dt));
      const width = element.clientWidth || 800,
        height = element.clientHeight || 400,
        dpr = Math.min(devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(width * dpr),
        pixelHeight = Math.round(height * dpr);
      if (element.width !== pixelWidth || element.height !== pixelHeight) {
        element.width = pixelWidth;
        element.height = pixelHeight;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#1C1B18";
      ctx.fillRect(0, 0, width, height);
      const unit = Math.min(width / model.domain[0], height / model.domain[1]);
      const ox = (width - model.domain[0] * unit) / 2,
        oy = (height - model.domain[1] * unit) / 2;
      const X = (x: number) => ox + x * unit,
        Y = (y: number) => oy + (model.domain[1] - y) * unit;
      ctx.save();
      ctx.beginPath();
      ctx.rect(ox, oy, 16 * unit, 8 * unit);
      ctx.clip();
      const mean = (desired[0] + desired[1] + desired[2]) / 3;
      if (s.layers.vorticity) {
        const packets: {
          x: number;
          y: number;
          age: number;
          sign: number;
          a: number;
        }[] = [];
        model.cylinders.forEach((c, p) => {
          for (let n = 0; n < 20; n++) {
            const age = (time * 0.85 + n * 0.5 + p * 0.16) % 10.0;
            const x = c.x + 0.55 + age * 1.35;
            if (x > 17) continue;
            const sign = n % 2 ? 1 : -1;
            const encounter =
              p === 0 ? Math.exp(-Math.pow((x - 5.3) / 0.8, 2)) : 0;
            const wobble =
              spread *
              (sign * (0.22 + Math.min(age, 3) * 0.2) +
                0.28 * Math.sin(age * 1.2 + time * 0.6 + p));
            const y =
              c.y +
              wobble +
              mean * 0.11 * age +
              encounter * 0.35 * Math.sin(time * 2);
            const a = strength * Math.exp(-age * decay) * Math.min(1, age * 3);
            packets.push({ x, y, age, sign, a });
          }
        });
        for (let row = 0; row < 13; row++) {
          let y = 0.6 + row * 0.56;
          ctx.beginPath();
          ctx.strokeStyle = "rgba(158,149,137,.15)";
          ctx.lineWidth = 0.6;
          for (let x = 0.1; x < 16; x += 0.22) {
            let slope = 0;
            for (const v of packets) {
              const dx = x - v.x,
                dy = y - v.y;
              slope +=
                ((v.sign * 0.045 * dx) / (dx * dx + dy * dy + 0.2)) * v.a;
            }
            y += Math.max(-0.12, Math.min(0.12, slope));
            if (x === 0.1) ctx.moveTo(X(x), Y(y));
            else ctx.lineTo(X(x), Y(y));
          }
          ctx.stroke();
        }
        for (const v of packets) {
          const r = (0.19 + Math.min(v.age, 3) * 0.09) * unit;
          const col = v.sign > 0 ? "184,123,100" : "92,115,130";
          const px = X(v.x),
            py = Y(v.y);
          ctx.globalAlpha = v.a;
          ctx.drawImage(
            puffs[v.sign > 0 ? 1 : 0],
            px - r * 2,
            py - r * 2,
            r * 4,
            r * 4,
          );
          ctx.globalAlpha = 1;
          ctx.strokeStyle = `rgba(${col},${0.47 * v.a})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.ellipse(px, py, r * 1.2, r * 0.7, v.sign * 0.2, 0, Math.PI * 2);
          ctx.stroke();
        }
        // A narrow, quiet shear-layer band persists in the balanced schematic.
        if (strength < 0.6) {
          ctx.strokeStyle = `rgba(110,128,113,${(0.6 - strength) * 0.65})`;
          ctx.lineWidth = unit * 0.13;
          for (const side of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(X(5.5), Y(4 + side * 0.75));
            ctx.bezierCurveTo(
              X(7),
              Y(4 + side * 0.9),
              X(9),
              Y(4 + side * 0.5),
              X(11.5),
              Y(4 + side * 0.3),
            );
            ctx.stroke();
          }
        }
      }
      if (s.layers.waves) {
        for (let ring = 0; ring < 8; ring++) {
          const age = (time + ring * 0.73) % 5.84,
            r = age / model.mach;
          if (r < 0.2) continue;
          const sourceX =
            ring % 2
              ? model.probes[0].x
              : model.cylinders.reduce((sum, c) => sum + c.x, 0) / 3;
          const cx = sourceX + model.mach * r,
            cy = 4;
          const alpha = 0.24 * strength * Math.exp(-r * 0.07);
          for (let part = 0; part < 40; part++) {
            const angle = (part * Math.PI * 2) / 40,
              amp = 0.14 + 0.86 * Math.pow(Math.cos(angle - direction), 2);
            ctx.strokeStyle = `rgba(166,109,83,${alpha * amp})`;
            ctx.lineWidth = variant === "card" ? 0.75 : 1;
            ctx.beginPath();
            ctx.arc(
              X(cx),
              Y(cy),
              r * unit,
              angle,
              angle + (Math.PI * 2) / 40 + 0.012,
            );
            ctx.stroke();
          }
        }
      }
      ctx.strokeStyle = "rgba(158,149,137,.32)";
      ctx.lineWidth = 0.8;
      for (const y of [3, 4, 5]) {
        ctx.beginPath();
        ctx.moveTo(X(0.4), Y(y));
        ctx.lineTo(X(1.7), Y(y));
        ctx.lineTo(X(1.53), Y(y + 0.08));
        ctx.moveTo(X(1.7), Y(y));
        ctx.lineTo(X(1.53), Y(y - 0.08));
        ctx.stroke();
      }
      if (variant === "hero" && s.layers.geometry) {
        const b = model.fwh;
        ctx.setLineDash([4, 5]);
        ctx.strokeStyle = "rgba(110,128,113,.9)";
        ctx.strokeRect(
          X(b.left),
          Y(b.top),
          (b.right - b.left) * unit,
          (b.top - b.bottom) * unit,
        );
        ctx.setLineDash([]);
        ctx.font = `${Math.max(8, unit * 0.19)}px 'JetBrains Mono',monospace`;
        ctx.fillStyle = "#9E9589";
        ctx.fillText("FW-H", X(b.left + 0.08), Y(b.bottom + 0.13));
        model.probes.forEach((p, i) => {
          const a = 0.5 + 0.35 * Math.pow(Math.sin(time * 3 - i), 2);
          ctx.strokeStyle = `rgba(184,123,100,${a})`;
          ctx.beginPath();
          ctx.moveTo(X(p.x) - 3, Y(p.y));
          ctx.lineTo(X(p.x) + 3, Y(p.y));
          ctx.moveTo(X(p.x), Y(p.y) - 3);
          ctx.lineTo(X(p.x), Y(p.y) + 3);
          ctx.stroke();
          ctx.fillStyle = "#B87B64";
          ctx.fillText(p.label, X(p.x) + 5, Y(p.y) - 4);
        });
      }
      model.cylinders.forEach((c, i) => {
        const cx = X(c.x),
          cy = Y(c.y),
          r = (model.diameter / 2) * unit;
        const metal = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
        metal.addColorStop(0, "#807C74");
        metal.addColorStop(0.45, "#393A37");
        metal.addColorStop(1, "#262725");
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = metal;
        ctx.fill();
        ctx.strokeStyle = "#A29B8F";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angles[i]);
        ctx.strokeStyle = "rgba(242,239,233,.6)";
        ctx.lineWidth = 0.8;
        for (let j = 0; j < 8; j++) {
          const a = (j * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * r * 0.7, Math.sin(a) * r * 0.7);
          ctx.lineTo(Math.cos(a) * r * 0.91, Math.sin(a) * r * 0.91);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(r * 0.55, 0);
        ctx.stroke();
        ctx.restore();
        if (Math.abs(desired[i]) > 0.015) {
          const sign = Math.sign(desired[i]),
            a = angles[i],
            b = a + sign * 1.5,
            ar = r * 1.18;
          ctx.strokeStyle = sign > 0 ? "#B87B64" : "#7F99A9";
          ctx.beginPath();
          ctx.arc(cx, cy, ar, a, b, sign < 0);
          ctx.stroke();
          const ex = cx + Math.cos(b) * ar,
            ey = cy + Math.sin(b) * ar;
          ctx.beginPath();
          ctx.moveTo(ex, ey);
          ctx.lineTo(
            ex - Math.cos(b + (sign * Math.PI) / 2 - 0.5) * 4,
            ey - Math.sin(b + (sign * Math.PI) / 2 - 0.5) * 4,
          );
          ctx.moveTo(ex, ey);
          ctx.lineTo(
            ex - Math.cos(b + (sign * Math.PI) / 2 + 0.5) * 4,
            ey - Math.sin(b + (sign * Math.PI) / 2 + 0.5) * 4,
          );
          ctx.stroke();
        }
        if (variant === "hero") {
          ctx.fillStyle = "#F2EFE9";
          ctx.font = `${Math.max(8, unit * 0.2)}px 'JetBrains Mono',monospace`;
          ctx.textAlign = "center";
          ctx.fillText(c.label, cx, cy + 3);
          ctx.textAlign = "left";
        }
      });
      ctx.restore();
      element.dataset.rates = desired.map((x) => x.toFixed(3)).join(",");
      element.dataset.angles = angles.map((x) => x.toFixed(4)).join(",");
      element.dataset.mode = selected;
      if (!painted) {
        painted = true;
        setReady(true);
      }
    };
    const tick = (now: number) => {
      const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 0;
      previous = now;
      draw(dt);
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      element.dataset.motionState = media.matches
        ? "reduced"
        : canRun()
          ? "running"
          : "paused";
      if (canRun()) frame = requestAnimationFrame(tick);
    };
    sync.current = update;
    redraw.current = () => draw(0);
    const resize = new ResizeObserver(() => draw(0));
    resize.observe(element);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: 0.05 },
    );
    observer.observe(element);
    const change = () => {
      update();
      if (media.matches) draw(0);
    };
    document.addEventListener("visibilitychange", update);
    media.addEventListener("change", change);
    draw(0);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", update);
      media.removeEventListener("change", change);
      sync.current = () => {};
      redraw.current = () => {};
    };
  }, [model, variant]);
  return (
    <div ref={root} className={`pinball pinball-${variant}`}>
      <div className={`pinball-scene${ready ? " is-ready" : ""}`}>
        <img
          className="pinball-fallback"
          src={fallback}
          alt="Published three-cylinder setup and FW-H integration domain"
          width="855"
          height="465"
          loading="lazy"
          aria-hidden={ready ? true : undefined}
        />
        <canvas
          ref={canvas}
          width="960"
          height="480"
          role="img"
          aria-label={model.description}
          aria-hidden={!ready ? true : undefined}
        />
        <span className="pinball-disclaimer mono">
          {variant === "card" ? model.cardLabel : model.heroLabel}
        </span>
      </div>
      {variant === "hero" && (
        <div className="pinball-controls">
          <div
            className="studio-segment"
            role="group"
            aria-label="Pinball control mode"
          >
            {model.modes.map((m) => (
              <button
                key={m.id}
                aria-pressed={mode === m.id}
                onClick={() => setMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div className="pinball-control-row">
            <button
              className="studio-play"
              onClick={() => setPaused((p) => !p)}
              disabled={reducedMotion}
              aria-pressed={!paused && !reducedMotion}
            >
              {reducedMotion ? "Reduced motion" : paused ? "Play" : "Pause"}
            </button>
            <div role="group" aria-label="Pinball visible layers">
              {(
                [
                  ["vorticity", "Vorticity"],
                  ["waves", "Waves"],
                  ["geometry", "Probes & FW-H"],
                ] as const
              ).map(([key, label]) => (
                <label key={key}>
                  <input
                    type="checkbox"
                    checked={layers[key]}
                    onChange={(e) =>
                      setLayers((v) => ({ ...v, [key]: e.target.checked }))
                    }
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>
          {mode === "manual" && (
            <div className="pinball-sliders">
              {rates.map((v, i) => (
                <label key={i} htmlFor={`${uid}-${i}`}>
                  <span className="mono">
                    ε{i + 1} <output>{v.toFixed(1)}</output>
                  </span>
                  <input
                    id={`${uid}-${i}`}
                    aria-label={`Cylinder ${i + 1} rotation rate`}
                    type="range"
                    min="-3"
                    max="3"
                    step=".1"
                    value={v}
                    onChange={(e) =>
                      setRates(
                        (old) =>
                          old.map((x, j) =>
                            j === i ? Number(e.target.value) : x,
                          ) as [number, number, number],
                      )
                    }
                  />
                </label>
              ))}
            </div>
          )}
          <p className="studio-note" aria-live="polite">
            {model.modes.find((m) => m.id === mode)!.description}
          </p>
        </div>
      )}
    </div>
  );
}
