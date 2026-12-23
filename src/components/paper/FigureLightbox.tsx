import { useEffect, useId, useRef, useState } from "react";
import type { PaperFigure } from "../../data/projects";
export default function FigureLightbox({
  figure,
  eager = false,
}: {
  figure: PaperFigure;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const title = useId();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
  const close = () => {
    ref.current?.close();
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };
  return (
    <figure className="source-figure">
      <button
        ref={trigger}
        className="figure-trigger"
        onClick={() => {
          ref.current?.showModal();
          setOpen(true);
        }}
        aria-label={`Enlarge ${figure.source}`}
      >
        <img
          src={figure.src}
          alt={figure.alt}
          width={figure.width}
          height={figure.height}
          loading={eager ? "eager" : "lazy"}
        />
        <span className="enlarge-label mono" aria-hidden="true">
          VIEW FIGURE ↗
        </span>
      </button>
      <figcaption>
        <span className="source-reference mono">{figure.source}</span>
        {figure.caption}
      </figcaption>
      <dialog
        ref={ref}
        className="figure-dialog"
        aria-labelledby={title}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="lightbox-content">
          <div className="lightbox-toolbar">
            <span id={title} className="mono">
              {figure.source}
            </span>
            <div>
              <a href={figure.src} target="_blank" rel="noopener noreferrer">
                Open image ↗
              </a>
              <button onClick={close} aria-label="Close figure">
                Close ×
              </button>
            </div>
          </div>
          <div className="lightbox-image">
            <img
              src={figure.src}
              alt={figure.alt}
              width={figure.width}
              height={figure.height}
            />
          </div>
          <p>{figure.caption}</p>
        </div>
      </dialog>
    </figure>
  );
}
