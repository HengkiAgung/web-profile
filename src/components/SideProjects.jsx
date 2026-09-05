import { sideProjects } from "../data/profile";

export default function SideProjects() {
  return (
    <section id="side-projects" className="section section--alt">
      <div className="container">
        <p className="section__eyebrow">From GitHub</p>
        <h2 className="section__title">Side Projects</h2>

        <div className="cards cards--three">
          {sideProjects.map((project) => (
            <article key={project.name} className="card card--project">
              <h3 className="card__title">
                {project.name}
                {project.status && <span className="pill pill--status">{project.status}</span>}
              </h3>
              <p className="card__stack">{project.stack}</p>
              <p className="card__detail">{project.description}</p>
              {project.url && (
                <a
                  className="card__link"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub →
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
