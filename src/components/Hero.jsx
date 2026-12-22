import Words from "./Words";
import CodeStage from "./CodeStage";
import { heroStats, profile } from "../data/profile";

export default function Hero() {
  return (
    <section id="top" className="hero chapter chapter--dark" aria-labelledby="hero-title">
      <div className="grid hero__grid">
        <p className="label hero__index mono" data-reveal>
          (Portfolio — 2026)
        </p>

        <h1 id="hero-title" className="hero__title">
          <Words text="Hengki" className="hero__line" />
          <Words text="Agung" className="hero__line hero__line--indent" start={1} />
        </h1>

        <div className="hero__code">
          <CodeStage />
        </div>

        <div className="hero__intro" data-reveal>
          <p className="hero__lede">
            Software engineer building ERP systems, backends and mobile apps for mining
            operations in East Kalimantan.
          </p>
          <div className="hero__actions">
            <a href="#work" className="btn btn--light">
              See selected work
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn--ghost">
              Email me
            </a>
          </div>
        </div>

        <dl className="hero__stats">
          {heroStats.map((s, i) => (
            <div className="hero__stat" key={s.label} data-reveal style={{ "--d": i }}>
              <dt className="label mono">{String(i + 1).padStart(2, "0")} / {s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
