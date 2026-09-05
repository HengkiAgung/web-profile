import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previous = document.activeElement;
    document.body.classList.add("is-locked");
    document.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.classList.remove("is-locked");
      document.removeEventListener("keydown", onKeyDown);
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const points = project.points ?? [];

  return createPortal(
    <div className="modal" role="presentation" onClick={onClose}>
      <div className="modal__backdrop" />
      <div
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        ref={panelRef}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal__close" onClick={onClose} aria-label="Close" ref={closeRef}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="modal__glyph" aria-hidden="true">
          <span>{project.name.trim().charAt(0)}</span>
        </div>

        <div className="modal__meta">
          {project.period && <span className="chip chip--warm">{project.period}</span>}
          {project.status && <span className="chip chip--live">{project.status}</span>}
          {project.stack && <span className="chip">{project.stack}</span>}
        </div>

        <h3 className="modal__title" id="modal-title">
          {project.name}
        </h3>

        {project.tag && <p className="modal__tag">{project.tag}</p>}
        {project.description && <p className="modal__description">{project.description}</p>}

        {points.length > 0 && (
          <ul className="modal__points">
            {points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        )}

        {project.url && (
          <a className="btn btn--primary modal__cta" href={project.url} target="_blank" rel="noreferrer">
            {project.url.includes("github.com") ? "View on GitHub" : "Visit project"}
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </div>,
    document.body,
  );
}
