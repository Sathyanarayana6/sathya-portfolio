import { skillGroups } from "../data/content.js";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <p className="eyebrow">Technical Skillset</p>
        <h2 className="section-heading">Tools I reach for in production, not just in notebooks.</h2>

        <div className="skills__grid">
          {skillGroups.map((g) => (
            <div className="skills__group" key={g.label}>
              <h3 className="skills__label">{g.label}</h3>
              <div className="skills__chips">
                {g.skills.map((s) => (
                  <span className="skill-chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
