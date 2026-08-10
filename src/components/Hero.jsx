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
        <div className="hero__wave-layer hero__wave-layer--back" />
        <div className="hero__wave-layer hero__wave-layer--front" />
      </div>
    </section>
  );
}
