import { profile, heroStats } from "../data/profile";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <p className="hero__eyebrow hero__fade" style={{ "--delay": "0s" }}>
          Hi, I'm
        </p>
        <h1 className="hero__name hero__fade" style={{ "--delay": "0.08s" }}>
          {profile.name}
        </h1>
        <h2 className="hero__title hero__fade" style={{ "--delay": "0.16s" }}>
          {profile.title}
        </h2>
        <p className="hero__location hero__fade" style={{ "--delay": "0.24s" }}>
          {profile.location}
        </p>

        <div className="hero__actions hero__fade" style={{ "--delay": "0.32s" }}>
          <a className="btn btn--primary" href="#portfolio">
            View Portfolio
          </a>
          <a className="btn btn--ghost" href="#contact">
            Contact Me
          </a>
        </div>

        <dl className="hero__stats hero__fade" style={{ "--delay": "0.4s" }}>
          {heroStats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hero__waves" aria-hidden="true">
        <svg
          className="hero__wave-svg hero__wave-svg--back"
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
        >
          <path d="M0,60 C240,90 480,30 720,60 C960,90 1200,30 1440,60 C1680,90 1920,30 2160,60 C2400,90 2640,30 2880,60 L2880,120 L0,120 Z" />
        </svg>
        <svg
          className="hero__wave-svg hero__wave-svg--front"
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
        >
          <path d="M0,45 C240,20 480,80 720,45 C960,20 1200,80 1440,45 C1680,20 1920,80 2160,45 C2400,20 2640,80 2880,45 L2880,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
}
