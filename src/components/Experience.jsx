import { experience } from "../data/content.js";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <p className="eyebrow">Work Experience</p>
        <h2 className="section-heading">Three years of shipping ML systems that make real decisions.</h2>

        <div className="timeline">
          {experience.map((job) => (
            <article className="job" key={job.company}>
              <div className="job__dates">
                <span>{job.start}</span>
                <span className="job__dates-sep">→</span>
                <span>{job.end}</span>
              </div>

              <div className="job__content">
                <div className="job__head">
                  <h3 className="job__role">{job.role}</h3>
                  <p className="job__company">
                    {job.company} <span className="job__domain">· {job.domain}</span>
                  </p>
                  <p className="job__project">{job.project}</p>
                </div>
                <ul className="job__bullets">
                  {job.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
