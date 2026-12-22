import { sideProjects } from "../data/profile";

export default function SideProjects() {
  return (
    <section className="chapter chapter--dark side" aria-labelledby="side-title">
      <div className="grid">
        <header className="chapter__head chapter__head--compact">
          <p className="label mono" data-reveal>05 — Side projects</p>
          <h2 id="side-title" className="chapter__title chapter__title--sm" data-reveal>
            Things I build after hours.
          </h2>
        </header>

        <ul className="side__grid">
          {sideProjects.map((p) => {
            const body = (
              <>
                <div className="side__top">
                  <h3 className="side__name">{p.name}</h3>
                  {p.status ? (
                    <span className="side__status mono">{p.status}</span>
                  ) : p.url ? (
                    <span className="side__arrow" aria-hidden="true">↗</span>
                  ) : null}
                </div>
                <p className="side__desc">{p.description}</p>
                <p className="side__stack mono">{p.stack}</p>
              </>
            );
            return (
              <li key={p.name} className="side__item" data-reveal>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noreferrer noopener" className="side__card">
                    {body}
                  </a>
                ) : (
                  <div className="side__card">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
