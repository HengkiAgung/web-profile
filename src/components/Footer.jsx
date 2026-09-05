import { profile } from "../data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="footer">
      <div className="container footer__inner">
        <div>
          <h2 className="footer__title">Let's work together</h2>
          <p className="footer__subtitle">
            Open to backend, mobile, and full-stack opportunities.
          </p>
        </div>

        <div className="footer__contacts">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone.replace(/[\s-]/g, "")}`}>{profile.phone}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            {profile.linkedinLabel}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            {profile.githubLabel}
          </a>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
