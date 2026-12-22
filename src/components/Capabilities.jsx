import { skills } from "../data/profile";

export default function Capabilities() {
  return (
    <section className="chapter chapter--dark caps" aria-labelledby="caps-title">
      <div className="grid">
        <header className="chapter__head">
          <p className="label mono" data-reveal>05 — Capabilities</p>
          <h2 id="caps-title" className="visually-hidden">Capabilities</h2>
        </header>
        <ul className="caps__list">
          {skills.map((s, i) => (
            <li key={s} className="caps__item" data-reveal style={{ "--d": i % 4 }}>
              <span className="caps__num mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="caps__name">{s}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
