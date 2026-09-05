import { skills } from "../data/profile";
import Section from "./Section";

/** The marquee needs the list twice so the loop can wrap seamlessly. */
const firstRow = skills.slice(0, Math.ceil(skills.length / 2));
const secondRow = skills.slice(Math.ceil(skills.length / 2));

function Marquee({ items, reverse }) {
  return (
    <div className={`marquee ${reverse ? "marquee--reverse" : ""}`}>
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <ul className="marquee__group" key={copy} aria-hidden={copy === 1 || undefined}>
            {items.map((skill) => (
              <li className="marquee__item" key={skill}>
                <span className="marquee__bullet" aria-hidden="true" />
                {skill}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <Section
      id="skills"
      tone="dark"
      eyebrow="Toolbox"
      title="Skills"
      label="Skills"
      lead="The stack I reach for when a system has to survive real operations."
      className="section--skills"
    >
      <div className="skills" data-reveal>
        <Marquee items={firstRow} />
        <Marquee items={secondRow} reverse />
      </div>
    </Section>
  );
}
