import { portfolio } from "../data/profile";

export default function Portfolio() {
  return (
    <section id="portfolio" className="section">
      <div className="container">
        <p className="section__eyebrow">Selected Work</p>
        <h2 className="section__title">Portfolio</h2>

        <div className="cards cards--three">
          {portfolio.map((project) => (
            <article key={project.name} className="card card--project">
              {project.period && <p className="card__period">{project.period}</p>}
              <h3 className="card__title">{project.name}</h3>
              {project.stack && <p className="card__stack">{project.stack}</p>}
              <p className="card__tag">{project.tag}</p>
              <ul className="card__points">
                {project.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
              {project.url && (
                <a
                  className="card__link"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit project →
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
