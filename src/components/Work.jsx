import { useState } from "react";
import Words from "./Words";
import { portfolio } from "../data/profile";

function yearOf(period) {
  if (!period) return "—";
  const years = period.match(/\d{4}/g) ?? [];
  if (/present/i.test(period)) return `${years[0]}–Now`;
  if (years.length > 1 && years[0] !== years[1]) return `${years[0]}–${years[1].slice(2)}`;
  return years[0] ?? "—";
}

export default function Work() {
  const [open, setOpen] = useState(0);

  return (
    <section id="work" className="chapter chapter--dark work" aria-labelledby="work-title">
      <div className="grid">
        <header className="chapter__head">
          <p className="label mono" data-reveal>01 — Selected work</p>
          <h2 id="work-title" className="chapter__title">
            <Words text="Systems that run real operations." />
          </h2>
          <p className="chapter__aside" data-reveal>
            ERP ecosystems, retail platforms and field apps — from requirements and
            architecture through to production on web, Android and iOS.
          </p>
        </header>

        <ol className="work__list">
          {portfolio.map((p, i) => {
            const isOpen = open === i;
            const panelId = `work-panel-${i}`;
            return (
              <li key={p.name} className="work__item" data-open={isOpen ? "" : undefined} data-reveal>
                <h3 className="work__heading">
                  <button
                    type="button"
                    className="work__row"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="work__num mono">{String(i + 1).padStart(2, "0")}</span>
                    <span className="work__name">{p.short}</span>
                    <span className="work__tag">{p.tag}</span>
                    <span className="work__year mono">{yearOf(p.period)}</span>
                    <span className="work__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} className="work__panel" role="region" aria-label={p.name}>
                  <div className="work__panel-inner">
                    <dl className="work__facts">
                      <div>
                        <dt className="label mono">Project</dt>
                        <dd>{p.name}</dd>
                      </div>
                      <div>
                        <dt className="label mono">Stack</dt>
                        <dd>{p.stack}</dd>
                      </div>
                      {p.period && (
                        <div>
                          <dt className="label mono">Period</dt>
                          <dd>{p.period}</dd>
                        </div>
                      )}
                    </dl>
                    <ul className="work__points">
                      {p.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="link-arrow"
                        tabIndex={isOpen ? 0 : -1}
                      >
                        {p.url.includes("github.com") ? "View source" : "Visit project"}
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
