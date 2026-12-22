import { useState } from "react";
import Words from "./Words";
import { aiSystems } from "../data/profile";

/*
 * Solution rows from the operational-enterprise-ai skill: each system says
 * what it does, where it stops and who stays in control, so a reader can
 * judge scope and risk without any animation.
 */
export default function AISystems() {
  const [open, setOpen] = useState(0);

  return (
    <section id="ai" className="chapter chapter--light ai" aria-labelledby="ai-title">
      <div className="grid">
        <header className="chapter__head">
          <p className="label mono" data-reveal>01 — AI systems</p>
          <h2 id="ai-title" className="chapter__title">
            <Words text="AI that works inside real systems, not beside them." />
          </h2>
          <p className="chapter__aside" data-reveal>
            Chatbots, AI analysis in the ERP, assistants for social media and AI agents. Each one
            is built on a backend that already handles real traffic, with clear limits on what
            the AI may see and do.
          </p>
        </header>

        <ol className="work__list ai__list">
          {aiSystems.map((s, i) => {
            const isOpen = open === i;
            const panelId = `ai-panel-${i}`;
            return (
              <li key={s.name} className="work__item" data-open={isOpen ? "" : undefined} data-reveal>
                <h3 className="work__heading">
                  <button
                    type="button"
                    className="work__row"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="work__num mono">{String(i + 1).padStart(2, "0")}</span>
                    <span className="work__name ai__name">{s.name}</span>
                    <span className="work__tag">{s.summary}</span>
                    <span className="work__year mono ai__context">{s.context}</span>
                    <span className="work__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} className="work__panel" role="region" aria-label={s.name}>
                  <div className="work__panel-inner">
                    <dl className="work__facts">
                      <div>
                        <dt className="label mono">Context</dt>
                        <dd>{s.context}</dd>
                      </div>
                      <div>
                        <dt className="label mono">Stack</dt>
                        <dd>{s.stack}</dd>
                      </div>
                    </dl>
                    <dl className="ai__spec">
                      <div>
                        <dt className="label mono">What it does</dt>
                        <dd>{s.does}</dd>
                      </div>
                      <div>
                        <dt className="label mono">Where it stops</dt>
                        <dd>{s.boundary}</dd>
                      </div>
                      <div>
                        <dt className="label mono">Who stays in control</dt>
                        <dd>{s.control}</dd>
                      </div>
                    </dl>
                    {s.url && (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="link-arrow"
                        tabIndex={isOpen ? 0 : -1}
                      >
                        Visit site
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
