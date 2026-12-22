import Words from "./Words";
import portrait from "../assets/avatar.jpg";
import { education, profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="chapter chapter--light about" aria-labelledby="about-title">
      <div className="grid">
        <header className="chapter__head">
          <p className="label mono" data-reveal>04 — About</p>
          <h2 id="about-title" className="chapter__title">
            <Words text="Informatics graduate. Builder by trade." />
          </h2>
        </header>

        <figure className="about__portrait" data-reveal>
          <img
            src={portrait}
            alt="Hengki Agung Prayoga standing outdoors"
            width="780"
            height="780"
            loading="lazy"
          />
        </figure>

        <div className="about__body">
          <p className="about__text" data-reveal>{profile.about}</p>

          <div className="about__edu">
            <p className="label mono" data-reveal>Education</p>
            <ul>
              {education.map((e) => (
                <li key={e.school} data-reveal>
                  <span className="about__edu-period mono">{e.period}</span>
                  <span className="about__edu-school">{e.school}</span>
                  <span className="about__edu-detail">{e.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
