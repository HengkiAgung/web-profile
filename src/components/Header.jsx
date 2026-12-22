import { useEffect, useState } from "react";
import useScrollSpy from "../hooks/useScrollSpy";

const links = [
  { id: "ai", label: "AI" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];
const ids = links.map((l) => l.id);

function useLocalTime() {
  const format = () =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Makassar",
    }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const t = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(t);
  }, []);
  return time;
}

/** Tone of the chapter under the bar, and whether the page has scrolled. */
function useHeaderTone(probe = 32) {
  const [state, setState] = useState({ tone: "dark", scrolled: false });
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      let tone = "dark";
      for (const el of document.querySelectorAll(".chapter")) {
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) {
          tone = el.classList.contains("chapter--light") ? "light" : "dark";
          break;
        }
      }
      const scrolled = window.scrollY > 8;
      setState((s) => (s.tone === tone && s.scrolled === scrolled ? s : { tone, scrolled }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [probe]);
  return state;
}

export default function Header() {
  const active = useScrollSpy(ids);
  const { tone, scrolled } = useHeaderTone();
  const time = useLocalTime();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`header ${open ? "is-open" : ""}`}
      data-tone={tone}
      data-scrolled={scrolled ? "" : undefined}
    >
      <div className="header__inner">
        <a href="#top" className="header__brand" onClick={() => setOpen(false)}>
          Hengki Agung<span className="header__brand-dim"> Prayoga</span>
        </a>

        <p className="header__meta mono">
          Balikpapan <span className="header__dot" aria-hidden="true" /> {time} WITA
        </p>

        <nav className="header__nav" aria-label="Primary">
          <ul>
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={active === l.id ? "is-active" : ""}
                  aria-current={active === l.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav id="mobile-nav" className="header__sheet" aria-label="Mobile" hidden={!open}>
        <ul>
          {links.map((l, i) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={() => setOpen(false)}>
                <span className="mono">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
