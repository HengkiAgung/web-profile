import { education } from "../data/profile";
import Section from "./Section";

export default function Education() {
  return (
    <Section
      id="education"
      tone="light"
      eyebrow="Academic"
      title="Education"
      label="Education"
      className="section--education"
    >
      <div className="edu">
        {education.map((edu, index) => (
          <article
            className="edu__card"
            key={edu.school}
            data-reveal
            style={{ "--reveal-delay": `${index * 100}ms` }}
          >
            <span className="edu__index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="edu__period">{edu.period}</p>
            <h3 className="edu__school">{edu.school}</h3>
            <p className="edu__detail">{edu.detail}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
