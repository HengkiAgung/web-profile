import { education } from "../data/profile";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <p className="section__eyebrow">Academic</p>
        <h2 className="section__title">Education</h2>

        <div className="cards cards--two">
          {education.map((edu) => (
            <article key={edu.school} className="card">
              <p className="card__period">{edu.period}</p>
              <h3 className="card__title">{edu.school}</h3>
              <p className="card__detail">{edu.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
