import { useState } from "react";
import { MotionConfig } from "motion/react";
import { profile } from "../data/profile";
import ArchitectureDiagram from "./research/ArchitectureDiagram";
import LearningDiagram from "./research/LearningDiagram";
import VortexDiagram from "./research/VortexDiagram";

export default function Pillars() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  return (
    <MotionConfig reducedMotion="user">
      <div className="pillar-grid">
        {profile.pillars.map((pillar, i) => {
          const active = hovered === i || focused === i;
          return (
            <article
              className="pillar"
              key={pillar.title}
              tabIndex={0}
              aria-label={pillar.title}
              onPointerEnter={() => setHovered(i)}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => setFocused(i)}
              onBlur={() => setFocused(null)}
            >
              <span className="pillar-index mono">0{i + 1} /</span>
              <div className="pillar-visual">
                {pillar.diagram === "architecture" && (
                  <ArchitectureDiagram active={active} />
                )}
                {pillar.diagram === "learning" && (
                  <LearningDiagram active={active} />
                )}
                {pillar.diagram === "vortex" && (
                  <VortexDiagram active={active} />
                )}
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          );
        })}
      </div>
    </MotionConfig>
  );
}
