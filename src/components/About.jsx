import { profile } from "../data/profile";
import Section from "./Section";

const highlights = [
  { value: "ERP", label: "Mining-sector ecosystems, end to end" },
  { value: "Mobile", label: "Offline-first Flutter & Kotlin apps" },
  { value: "Scale", label: "Backends tuned for peak-hour traffic" },
];

export default function About() {
  return (
    <Section
      id="about"
      tone="light"
      eyebrow="About Me"
      title="Building systems that hold up in the field"
      label="About"
      className="section--about"
    >
      <div className="about">
        <p className="about__text" data-reveal>
          {profile.about}
        </p>

        <ul className="about__highlights">
          {highlights.map((item, i) => (
            <li key={item.value} data-reveal style={{ "--reveal-delay": `${i * 90}ms` }}>
              <span className="about__highlight-value">{item.value}</span>
              <span className="about__highlight-label">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
