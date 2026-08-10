import { profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <p className="section__eyebrow">About Me</p>
        <h2 className="section__title">A bit about my background</h2>
        <p className="about__text">{profile.about}</p>
      </div>
    </section>
  );
}
