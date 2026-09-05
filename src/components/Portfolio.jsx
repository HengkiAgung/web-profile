import { useState } from "react";
import { portfolio } from "../data/profile";
import Section from "./Section";
import ProjectModal from "./ProjectModal";
import useResponsiveColumns from "../hooks/useResponsiveColumns";

function chunk(items, size) {
  const rows = [];
  for (let i = 0; i < items.length; i += size) rows.push(items.slice(i, i + size));
  return rows;
}

export default function Portfolio() {
  const [selected, setSelected] = useState(null);
  const perRow = useResponsiveColumns({ 1040: 3, 700: 2, 0: 1 });
  const rows = chunk(portfolio, perRow);

  return (
    <Section
      id="portfolio"
      tone="light"
      eyebrow="Selected Work"
      title="Portfolio"
      label="Portfolio"
      lead="Six systems in production. Hover a cell to bring it forward, click to open the full case."
      className="section--portfolio"
    >
      <div className={`honey ${perRow > 1 ? "honey--offset" : ""}`}>
        {rows.map((row, rowIndex) => (
          <div className="honey__row" key={rowIndex} data-odd={rowIndex % 2 === 1 || undefined}>
            {row.map((project, colIndex) => {
              const index = rowIndex * perRow + colIndex;
              return (
                <div
                  className="honey__cell"
                  key={project.name}
                  data-reveal
                  style={{ "--reveal-delay": `${index * 70}ms` }}
                >
                  <button
                    type="button"
                    className="hex"
                    onClick={() => setSelected(project)}
                    aria-label={`Open details for ${project.name}`}
                  >
                    <span className="hex__face">
                      <span className="hex__index">{String(index + 1).padStart(2, "0")}</span>
                      <span className="hex__name">{project.short ?? project.name}</span>
                      <span className="hex__stack">{project.stack.split(/[,&]/)[0].trim()}</span>
                      <span className="hex__cue">Details</span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
