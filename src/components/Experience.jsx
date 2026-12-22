import Words from "./Words";
import { experience } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="chapter chapter--light" aria-labelledby="exp-title">
      <div className="grid">
        <header className="chapter__head">
          <p className="label mono" data-reveal>03 — Experience</p>
          <h2 id="exp-title" className="chapter__title">
            <Words text="Three companies, one habit: ship what the field needs." />
          </h2>
        </header>

        <ol className="exp">
          {experience.map((job) => (
            <li className="exp__item" key={job.company} data-reveal>
              <p className="exp__period mono">{job.period}</p>
              <div className="exp__who">
                <h3 className="exp__role">{job.role}</h3>
                <p className="exp__company">
                  {job.company}
                  <span className="exp__loc"> · {job.location}</span>
                </p>
              </div>
              <ul className="exp__points">
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
