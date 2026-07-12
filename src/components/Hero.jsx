import { useEffect, useState } from "react";
import { profile } from "../data/content.js";
import "./Hero.css";

// Snippets echo the real structured outputs Sathya's production systems
// return — this is the signature visual element of the page.
const verdicts = [
  {
    system: "aml-investigation-assistant",
    payload: { patterns_found: ["STRUCTURING"], risk_score: "HIGH", confidence: 0.92 },
  },
  {
    system: "deltapack-fraud-analyst",
    payload: { is_fraud: true, risk_level: "MEDIUM", recommended_action: "REVIEW" },
  },
  {
    system: "credit-risk-agent",
    payload: { decision: "APPROVED", accuracy: 0.92, latency_ms: 480 },
  },
];

const riskClass = (payload) => {
  const level = payload.risk_score || payload.risk_level || "";
  if (level === "HIGH") return "risk-high";
  if (level === "MEDIUM") return "risk-medium";
  if (level === "LOW") return "risk-low";
  return "";
};

function JsonLine({ k, v }) {
  const isRisk = k === "risk_score" || k === "risk_level";
  const valClass = isRisk ? riskClass({ [k]: v }) : Array.isArray(v) ? "json-str" : typeof v === "number" ? "json-num" : typeof v === "boolean" ? "json-bool" : "json-str";
  const display = Array.isArray(v) ? `[${v.map((x) => `"${x}"`).join(", ")}]` : typeof v === "string" ? `"${v}"` : String(v);
  return (
    <div className="json-line">
      <span className="json-key">{k}</span>
      <span className="json-colon">:</span>
      <span className={`json-val ${valClass}`}>{display}</span>
    </div>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % verdicts.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const current = verdicts[index];

  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="hero__badge">
            <span className="hero__badge-dot" />
            {profile.eyebrow}
          </span>
          <h1 className="hero__title">
            I'm Sathya,
            <br />
            an AI/ML Engineer building
            <br />
            <span className="hero__accent">production GenAI systems</span>.
          </h1>
          <p className="hero__lede">
            3+ years shipping RAG pipelines, multi-agent LLM workflows, and predictive models
            across banking, healthcare, and e-commerce — on AWS, Azure, and GCP.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#about">
              Learn More ↓
            </a>
          </div>
          <div className="hero__socials">
            <a href={`mailto:${profile.email}`} aria-label="Email">
              Email
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero__terminal" aria-hidden="true">
          <div className="terminal__bar">
            <span className="terminal__dot" />
            <span className="terminal__dot" />
            <span className="terminal__dot" />
            <span className="terminal__label">verdict.json</span>
          </div>
          <div className="terminal__body">
            <div className="terminal__prompt">
              <span className="terminal__system">{current.system}</span>
              <span className="terminal__cursor" />
            </div>
            <div className="json-block">
              <span className="json-brace">{"{"}</span>
              {Object.entries(current.payload).map(([k, v]) => (
                <JsonLine key={k} k={k} v={v} />
              ))}
              <span className="json-brace">{"}"}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
