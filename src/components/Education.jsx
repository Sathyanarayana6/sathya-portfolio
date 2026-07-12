import { education } from "../data/content.js";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <p className="eyebrow">Academic Background</p>
        <div className="edu-card">
          <div>
            <h3 className="edu-card__degree">{education.degree}</h3>
            <p className="edu-card__school">{education.school}</p>
          </div>
          <div className="edu-card__meta">
            <span>
              {education.start} — {education.end}
            </span>
            <span>GPA {education.gpa}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
