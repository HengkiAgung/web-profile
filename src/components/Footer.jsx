import { profile } from "../data/profile";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/[\s-]/g, "")}`,
  },
  { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin, external: true },
  { label: "GitHub", value: profile.githubLabel, href: profile.github, external: true },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="footer" data-tone="dark">
      <span
        className="section__anchor footer__anchor"
        data-rope-node
        data-rope-label="Contact"
        data-rope-tone="dark"
        aria-hidden="true"
      />

      <div className="container footer__inner">
        <div className="footer__lead" data-reveal>
          <p className="section__eyebrow">
            <span className="section__eyebrow-line" aria-hidden="true" />
            Contact
          </p>
          <h2 className="footer__title">
            Let&apos;s build something
            <span className="footer__title-accent"> that lasts.</span>
          </h2>
          <p className="footer__subtitle">
            Open to backend, mobile, and full-stack opportunities — remote or based in
            {" "}
            {profile.location}.
          </p>
          <a className="btn btn--primary btn--invert" href={`mailto:${profile.email}`}>
            Start a conversation
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <ul className="footer__channels">
          {channels.map((channel, i) => (
            <li key={channel.label} data-reveal style={{ "--reveal-delay": `${i * 80}ms` }}>
              <a
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noreferrer" : undefined}
              >
                <span className="footer__channel-label">{channel.label}</span>
                <span className="footer__channel-value">{channel.value}</span>
                <span className="footer__channel-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {profile.name}
        </p>
        <a href="#top" className="footer__top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
