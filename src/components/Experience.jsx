import { experience } from "../data/profile";
import Section from "./Section";

export default function Experience() {
  return (
    <Section
      id="experience"
      tone="dark"
      eyebrow="Career"
      title="Experience"
      label="Experience"
      lead="Three years of turning messy operational processes into software people actually use."
      className="section--experience"
    >
      <div className="timeline">
        {experience.map((job, index) => (
          <article
            className="timeline__item"
            key={job.company}
            data-reveal
            style={{ "--reveal-delay": `${index * 100}ms` }}
          >
            <div className="timeline__rail" aria-hidden="true">
              <span className="timeline__marker" />
            </div>

            <div className="timeline__content">
              <span className="timeline__period">{job.period}</span>
              <h3 className="timeline__role">{job.role}</h3>
              <p className="timeline__company">
                {job.company} <span aria-hidden="true">·</span> {job.location}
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
    </Section>
  );
}
