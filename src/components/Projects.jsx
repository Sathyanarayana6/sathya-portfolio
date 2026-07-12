import { projects } from "../data/content.js";
import "./Projects.css";

function riskTone(value) {
  if (value === "HIGH" || value === true) return "high";
  if (value === "MEDIUM" || value === "REVIEW") return "medium";
  if (value === "LOW" || value === "DEPLOYED" || value === "APPROVED" || value === false) return "low";
  return "neutral";
}

function VerdictChip({ payload }) {
  const entries = Object.entries(payload).slice(0, 3);
  return (
    <div className="verdict-chip">
      {entries.map(([k, v]) => (
        <div className="verdict-chip__row" key={k}>
          <span className="verdict-chip__key">{k}</span>
          <span className={`verdict-chip__val tone--${riskTone(v)}`}>
            {Array.isArray(v) ? v.join(", ") : String(v)}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <p className="eyebrow">Portfolio</p>
        <h2 className="section-heading">Systems built to be trusted before they're deployed.</h2>

        <div className="project-grid">
          {projects.map((p) => (
            <article className={`project-card ${p.flagship ? "project-card--flagship" : ""}`} key={p.name}>
              {p.flagship && <span className="project-card__badge">Flagship Project</span>}
              <div className="project-card__head">
                <h3>{p.name}</h3>
                <p className="project-card__tagline">{p.tagline}</p>
              </div>

              <p className="project-card__desc">{p.description}</p>

              {p.metric && <p className="project-card__metric">{p.metric}</p>}

              <div className="project-card__stack">
                {p.stack.map((s) => (
                  <span key={s} className="stack-chip">
                    {s}
                  </span>
                ))}
              </div>

              <VerdictChip payload={p.verdict} />

              {p.link && (
                <a className="project-card__link" href={p.link} target="_blank" rel="noreferrer">
                  View on GitHub ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
