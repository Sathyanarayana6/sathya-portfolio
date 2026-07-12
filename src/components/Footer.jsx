import { profile, tickerSkills } from "../data/content.js";
import "./Footer.css";

export default function Footer() {
  const doubled = [...tickerSkills, ...tickerSkills];

  return (
    <footer id="contact" className="footer">
      <div className="container footer__top">
        <h2 className="footer__heading">Let's build something that ships.</h2>
        <p className="footer__sub">
          Open to conversations about GenAI, applied ML, and production AI systems.
        </p>
        <div className="footer__links">
          <a href={`mailto:${profile.email}`} className="btn btn--primary">
            {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn--ghost">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn--ghost">
            LinkedIn
          </a>
        </div>
      </div>

      <div className="ticker">
        <div className="ticker__track">
          {doubled.map((s, i) => (
            <span key={i} className="ticker__item">
              {s}
              <span className="ticker__dot">•</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span>Built with React.</span>
      </div>
    </footer>
  );
}
