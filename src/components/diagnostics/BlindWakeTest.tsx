import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import type { TandemForceMethodsProject } from "../../data/projects";
import FigureLightbox from "../paper/FigureLightbox";
export default function BlindWakeTest({
  blindTests,
  figures,
  profiles,
  uiNotes,
}: Pick<
  TandemForceMethodsProject,
  "blindTests" | "figures" | "profiles" | "uiNotes"
>) {
  const [guesses, setGuesses] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [profile, setProfile] = useState(0);
  return (
    <MotionConfig reducedMotion="user">
      <div className="blind-workbench">
        <div className="blind-toolbar">
          <span className="mono">PROFILE SHAPE ≠ FORCE DIAGNOSIS</span>
          <button
            className="text-control"
            onClick={() =>
              setRevealed(
                Object.fromEntries(blindTests.map((test) => [test.id, true])),
              )
            }
          >
            Reveal All ↗
          </button>
        </div>
        <div className="blind-grid">
          {blindTests.map((test) => (
            <article
              className={`blind-card ${test.figures.length > 1 ? "paired" : ""}`}
              key={test.id}
              data-test-case={test.id}
            >
              <span className="eyebrow">{test.title}</span>
              <p className="blind-hint">{test.hint}</p>
              <div className="blind-images">
                {test.figures.map((id) => (
                  <FigureLightbox
                    key={id}
                    figure={{
                      ...figures[id],
                      caption: revealed[test.id]
                        ? figures[id].caption
                        : uiNotes.blindCaption,
                      alt: "Published normalized wake profile for this blind-test case",
                    }}
                  />
                ))}
              </div>
              <div
                className="blind-choices"
                role="group"
                aria-label={`Prediction for ${test.title}`}
              >
                {test.choices.map((choice) => (
                  <button
                    key={choice.id}
                    aria-pressed={guesses[test.id] === choice.id}
                    onClick={() => {
                      setGuesses((previous) => ({
                        ...previous,
                        [test.id]: choice.id,
                      }));
                      setRevealed((previous) => ({
                        ...previous,
                        [test.id]: true,
                      }));
                    }}
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
              {revealed[test.id] && (
                <motion.div
                  className="blind-answer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  aria-live="polite"
                >
                  <span className="mono">
                    {guesses[test.id]
                      ? guesses[test.id] === test.answer
                        ? "PREDICTION MATCHES · THE MECHANISM STILL MATTERS"
                        : "THE PROFILE WAS MISLEADING"
                      : "PUBLISHED RESULT"}
                  </span>
                  <p>{test.reveal}</p>
                  <small>{test.source}</small>
                </motion.div>
              )}
            </article>
          ))}
        </div>
        <details className="diagnostic-disclosure">
          <summary>Inspect all six normalized phase profiles</summary>
          <div
            className="diagnostic-segment"
            role="group"
            aria-label="Normalized profile gallery"
          >
            {profiles.map((item, i) => (
              <button
                key={item.phase}
                aria-pressed={profile === i}
                onClick={() => setProfile(i)}
              >
                ψ = {item.phase}°
              </button>
            ))}
          </div>
          <div className="profile-gallery">
            <FigureLightbox
              key={profile}
              figure={figures[profiles[profile].figure]}
            />
          </div>
          <p className="diagnostic-note">{uiNotes.profileGallery}</p>
        </details>
      </div>
    </MotionConfig>
  );
}
