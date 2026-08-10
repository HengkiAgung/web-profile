import { skills } from "../data/profile";

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <p className="section__eyebrow">Toolbox</p>
        <h2 className="section__title">Skills</h2>

        <div className="pills">
          {skills.map((skill) => (
            <span key={skill} className="pill">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
