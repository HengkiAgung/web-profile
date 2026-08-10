import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <p className="hero__eyebrow">Hi, I'm</p>
        <h1 className="hero__name">{profile.name}</h1>
        <h2 className="hero__title">{profile.title}</h2>
        <p className="hero__location">{profile.location}</p>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#portfolio">
            View Portfolio
          </a>
          <a className="btn btn--ghost" href="#contact">
            Contact Me
          </a>
        </div>
      </div>
      <div className="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,64 C240,120 480,0 720,32 C960,64 1200,120 1440,64 L1440,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
