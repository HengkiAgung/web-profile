import { experience } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <p className="section__eyebrow">Career</p>
        <h2 className="section__title">Experience</h2>

        <div className="timeline">
          {experience.map((job) => (
            <article key={job.company} className="timeline__item">
              <div className="timeline__marker" aria-hidden="true" />
              <div className="timeline__content">
                <div className="timeline__header">
                  <h3>{job.role}</h3>
                  {job.period && <span className="timeline__period">{job.period}</span>}
                </div>
                <p className="timeline__company">
                  {job.company} — {job.location}
                </p>
                <ul>
                  {job.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
