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
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow hero__fade" style={{ "--delay": "0s" }}>
            Hi, I'm
          </p>
          <h1 className="hero__name hero__fade" style={{ "--delay": "0.08s" }}>
            {profile.name}
          </h1>
          <h2 className="hero__title hero__fade" style={{ "--delay": "0.16s" }}>
            <span className="sr-only">{profile.title}</span>
            <span className="hero__title-visual" aria-hidden="true">
              <span className="hero__title-prefix">I'm a</span>{" "}
              <span className="hero__title-role">{typedRole}</span>
              <span className="hero__cursor" />
            </span>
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

        <div className="hero__media hero__fade" style={{ "--delay": "0.1s" }}>
          <div className="hero__blob" aria-hidden="true" />
          <img
            className="hero__photo"
            src={avatar}
            alt={profile.name}
            width="320"
            height="320"
          />
        </div>
      </div>

      <div className="hero__waves" aria-hidden="true">
        <div className="hero__wave-layer hero__wave-layer--back" />
        <div className="hero__wave-layer hero__wave-layer--front" />
      </div>
    </section>
  );
}
