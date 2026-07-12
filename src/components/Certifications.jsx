import { certifications } from "../data/content.js";
import "./Certifications.css";

export default function Certifications() {
  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <p className="eyebrow">Certifications</p>
        <div className="cert-grid">
          {certifications.map((c) => (
            <div className="cert-card" key={c.name}>
              <span className="cert-card__year">{c.year}</span>
              <h3 className="cert-card__name">{c.name}</h3>
              <p className="cert-card__issuer">{c.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
