import { about } from "../data/content.js";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <p className="eyebrow">About Me</p>
        <div className="about__grid">
          <div className="about__copy">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="about__pillars">
            {about.pillars.map((p) => (
              <div className="pillar" key={p.number}>
                <span className="pillar__number">{p.number}</span>
                <div>
                  <h3 className="pillar__title">{p.title}</h3>
                  <p className="pillar__desc">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
