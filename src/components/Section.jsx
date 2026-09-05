/**
 * Shared section shell. Every section drops a `[data-rope-node]` anchor so the
 * scroll rope knows where to bend, and a tone that flips the whole colour
 * scheme between cream-light and ink-dark.
 */
export default function Section({
  id,
  tone = "light",
  eyebrow,
  title,
  lead,
  label,
  className = "",
  children,
}) {
  return (
    <section
      id={id}
      className={`section section--${tone} ${className}`.trim()}
      data-tone={tone}
    >
      <span
        className="section__anchor"
        data-rope-node
        data-rope-label={label ?? title}
        data-rope-tone={tone}
        aria-hidden="true"
      />
      <div className="container section__inner">
        <header className="section__head">
          <p className="section__eyebrow" data-reveal>
            <span className="section__eyebrow-line" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 className="section__title" data-reveal style={{ "--reveal-delay": "60ms" }}>
            {title}
          </h2>
          {lead && (
            <p className="section__lead" data-reveal style={{ "--reveal-delay": "120ms" }}>
              {lead}
            </p>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
