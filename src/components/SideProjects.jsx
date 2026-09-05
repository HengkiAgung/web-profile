import { useState } from "react";
import { sideProjects } from "../data/profile";
import Section from "./Section";
import ProjectModal from "./ProjectModal";

/** Bubble sizes and drift offsets cycle so the cluster never looks like a grid. */
const SIZES = ["lg", "md", "sm", "md", "lg", "sm"];
const DRIFT = [0, 22, -14, 18, -20, 10];

export default function SideProjects() {
  const [selected, setSelected] = useState(null);

  return (
    <Section
      id="side-projects"
      tone="dark"
      eyebrow="From GitHub"
      title="Side Projects"
      label="Side Projects"
      lead="Things I build after hours. Every bubble opens its own story."
      className="section--bubbles"
    >
      <div className="bubbles">
        {sideProjects.map((project, index) => (
          <div
            className={`bubbles__slot bubbles__slot--${SIZES[index % SIZES.length]}`}
            key={project.name}
            data-reveal
            style={{
              "--reveal-delay": `${index * 80}ms`,
              "--drift": `${DRIFT[index % DRIFT.length]}px`,
              "--float-delay": `${(index % 4) * 0.9}s`,
            }}
          >
            <button
              type="button"
              className="bubble"
              onClick={() => setSelected(project)}
              aria-label={`Open details for ${project.name}`}
            >
              <span className="bubble__face">
                {project.status && <span className="bubble__status">{project.status}</span>}
                <span className="bubble__name">{project.name}</span>
                <span className="bubble__stack">{project.stack.split(",")[0].trim()}</span>
                <span className="bubble__cue">Details</span>
              </span>
            </button>
          </div>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
