import Words from "./Words";
import { profile } from "../data/profile";

const channels = [
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/[\s-]/g, "")}` },
  { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin, external: true },
  { label: "GitHub", value: profile.githubLabel, href: profile.github, external: true },
];

export default function Contact() {
  return (
    <footer id="contact" className="chapter chapter--light contact" aria-labelledby="contact-title">
      <div className="grid">
        <p className="label mono contact__label" data-reveal>06 — Contact</p>

        <h2 id="contact-title" className="contact__title">
          <Words text="Have a system" />
          <Words text="that needs building?" start={3} />
        </h2>

        <div className="contact__cta" data-reveal>
          <p>
            Open to AI, backend, mobile and full-stack work — roles or projects, remote or on site in{" "}
            {profile.location}.
          </p>
          <a href={`mailto:${profile.email}`} className="contact__email">
            {profile.email}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <ul className="contact__channels">
          {channels.map((c) => (
            <li key={c.label} data-reveal>
              <span className="label mono">{c.label}</span>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
              >
                {c.value}
              </a>
            </li>
          ))}
        </ul>

        <div className="contact__legal mono">
          <span>© {new Date().getFullYear()} Hengki Agung Prayoga</span>
          <span>Balikpapan, East Kalimantan</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
