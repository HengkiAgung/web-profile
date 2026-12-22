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

export default function Header() {
  const active = useScrollSpy(ids);
  const time = useLocalTime();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`header ${open ? "is-open" : ""}`}>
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
