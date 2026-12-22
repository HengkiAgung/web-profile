import { Fragment } from "react";

/**
 * Splits a short line into masked words that rise into place.
 * The full sentence stays available to screen readers via aria-label on the parent.
 */
export default function Words({ text, as: Tag = "span", className = "", start = 0 }) {
  const words = text.split(" ");
  return (
    <Tag className={`words ${className}`} aria-label={text} data-reveal>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="words__mask" aria-hidden="true">
            <span className="words__word" style={{ "--i": i + start }}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
