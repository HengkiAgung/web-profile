import { useEffect, useState } from "react";
import { profile, roles, heroStats } from "../data/profile";
import avatar from "../assets/avatar.jpg";

const TYPE_SPEED = 75;
const DELETE_SPEED = 35;
const PAUSE_FULL = 1600;
const PAUSE_EMPTY = 400;

function useTypewriter(words) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let delay = isDeleting ? DELETE_SPEED : TYPE_SPEED;

    if (!isDeleting && text === current) {
      delay = PAUSE_FULL;
    } else if (isDeleting && text === "") {
      delay = PAUSE_EMPTY;
    }

    const timeout = setTimeout(() => {
      if (!isDeleting && text === current) {
        setIsDeleting(true);
        return;
      }
      if (isDeleting && text === "") {
        setIsDeleting(false);
        setIndex((i) => (i + 1) % words.length);
        return;
      }
      setText(current.slice(0, isDeleting ? text.length - 1 : text.length + 1));
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index, words]);

  return text;
}

export default function Hero() {
  const typedRole = useTypewriter(roles);

  return (
    <section id="top" className="hero" data-tone="light">
      <div className="hero__grain" aria-hidden="true" />
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />

      <span
        className="section__anchor hero__anchor"
        data-rope-node
        data-rope-label="Start"
        data-rope-tone="light"
        aria-hidden="true"
      />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow hero__fade" style={{ "--delay": "0s" }}>
            <span className="hero__dot" aria-hidden="true" />
            Available for new work — {profile.location}
          </p>

          <h1 className="hero__name hero__fade" style={{ "--delay": "0.08s" }}>
            <span className="hero__name-line">Hengki</span>
            <span className="hero__name-line hero__name-line--outline">Agung Prayoga</span>
          </h1>

          <h2 className="hero__title hero__fade" style={{ "--delay": "0.16s" }}>
            <span className="sr-only">{profile.title}</span>
            <span className="hero__title-visual" aria-hidden="true">
              <span className="hero__title-prefix">I&apos;m a</span>{" "}
              <span className="hero__title-role">{typedRole}</span>
              <span className="hero__cursor" />
            </span>
          </h2>

          <p className="hero__pitch hero__fade" style={{ "--delay": "0.24s" }}>
            I design and ship ERP ecosystems for the mining sector — backends that stay
            calm under 5,000 concurrent users, and mobile apps that keep working offline
            in the field.
          </p>

          <div className="hero__actions hero__fade" style={{ "--delay": "0.32s" }}>
            <a className="btn btn--primary" href="#portfolio">
              View Portfolio
              <span aria-hidden="true">↓</span>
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

        <div className="hero__media hero__fade" style={{ "--delay": "0.12s" }}>
          <div className="hero__ring" aria-hidden="true" />
          <div className="hero__hex">
            <img
              className="hero__photo"
              src={avatar}
              alt={profile.name}
              width="360"
              height="415"
            />
          </div>
          <span className="hero__badge hero__badge--one" aria-hidden="true">
            Fullstack
          </span>
          <span className="hero__badge hero__badge--two" aria-hidden="true">
            Mobile
          </span>
          <span className="hero__badge hero__badge--three" aria-hidden="true">
            Software Engineer 
          </span>
        </div>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to about">
        <span className="hero__scroll-label">Scroll</span>
        <span className="hero__scroll-track" aria-hidden="true">
          <span className="hero__scroll-thumb" />
        </span>
      </a>
    </section>
  );
}
