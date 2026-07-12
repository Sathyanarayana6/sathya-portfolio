// ---------------------------------------------------------------------------
// All portfolio copy lives here. Edit this file to update the site content
// without touching any component code.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Sathya Balla",
  initials: "SB",
  tagline: "AI/ML Engineer building production GenAI & data systems.",
  eyebrow: "AI Engineer · Data Scientist · ML Engineer",
  email: "sathyaballa39@gmail.com",
  github: "https://github.com/Sathyanarayana6",
  // TODO: replace with your actual LinkedIn profile URL
  linkedin: "https://linkedin.com/in/your-handle",
  location: "United States",
};

export const about = {
  heading: "About Me",
  paragraphs: [
    "I'm an AI/ML Engineer with 3+ years of experience designing and shipping GenAI, machine learning, and data science systems across banking, healthcare, and e-commerce.",
    "My work centers on production RAG pipelines, multi-agent LLM orchestration, and predictive modeling — deployed on AWS, Azure, and GCP and measured in real accuracy, cost, and latency gains, not just notebook metrics.",
    "Currently building GenAI-driven banking intelligence systems at JPMorgan Chase, where multi-agent workflows now support credit risk, fraud, and document-automation decisions in production.",
  ],
  pillars: [
    {
      number: "01",
      title: "GenAI & LLM Systems",
      description:
        "RAG architectures, multi-agent orchestration with LangGraph / CrewAI / AutoGen, Model Context Protocol tool integration, and prompt evaluation with LangSmith and RAGAS.",
    },
    {
      number: "02",
      title: "Production ML & MLOps",
      description:
        "Ensemble models, time-series forecasting, and feature engineering shipped through MLflow, Airflow, Kubernetes, Terraform, and FastAPI — with experiment governance built in.",
    },
    {
      number: "03",
      title: "Cloud & Data Engineering",
      description:
        "AWS (Lambda, SageMaker, Glue, Kinesis, Redshift), Azure (Azure ML, AKS, Azure OpenAI), and GCP (BigQuery, Vertex AI) pipelines processing millions of records a day.",
    },
  ],
};

export const experience = [
  {
    company: "JPMorgan Chase",
    role: "Generative AI Engineer (Data Scientist)",
    project: "Generative AI-Driven Banking Intelligence Platform",
    domain: "Banking & Financial Services",
    start: "Jan 2025",
    end: "Present",
    bullets: [
      "Built a RAG pipeline using LangChain and LangGraph over 500K+ banking transactions, customer profiles, and loan records — cutting manual data retrieval time by 60%.",
      "Designed multi-agent LLM workflows in LangGraph for automated credit risk assessment, using LangSmith for prompt optimization — improving response accuracy from 73% to 92% across 1,200+ test cases.",
      "Deployed OpenAI text-embedding-3 vectors with Pinecone semantic search over unstructured financial documents, reducing hallucination rate by 40% in credit underwriting recommendations.",
      "Delivered 3 GenAI proofs of concept — document extraction, fraud detection alerts, customer service chatbot — using MCP and n8n automation, accelerating delivery cycles by 25%.",
      "Deployed inference APIs on AWS Lambda and API Gateway serving 10K+ daily requests at <500ms latency, cutting loan pre-approval decision time from 48 hours to 4 hours.",
    ],
  },
  {
    company: "Optum",
    role: "Machine Learning Engineer (Data Scientist)",
    project: "Predictive Analytics & Patient Risk Stratification System",
    domain: "Healthcare",
    start: "Mar 2022",
    end: "Jul 2023",
    bullets: [
      "Developed ensemble models (Logistic Regression, Random Forest, XGBoost) on 85K+ admission records, reaching 87% accuracy on 30-day readmission prediction with 20% fewer false negatives than legacy rules.",
      "Built end-to-end ML pipelines with scikit-learn and Apache Airflow — automated preprocessing, feature engineering, and hyperparameter tuning — cutting model development time from 6 weeks to 2.",
      "Containerized inference services with Docker on Azure AKS with auto-scaling, serving 5K+ daily predictions at 99.5% uptime and <200ms response time for clinical decision support.",
      "Provisioned reproducible infrastructure with Terraform and tracked 150+ model iterations in MLflow for HIPAA-compliant experiment governance.",
    ],
  },
  {
    company: "Amazon",
    role: "Data Scientist",
    project: "Customer Behavior Analytics & Demand Forecasting Platform",
    domain: "Retail & E-Commerce",
    start: "Jan 2021",
    end: "Feb 2022",
    bullets: [
      "Analyzed 3.2M+ transactions across 450K customers with Random Forest and XGBoost, improving demand forecast accuracy from 68% to 83% (MAPE 32% → 17%).",
      "Engineered 35+ predictive features — RFM scores, seasonal patterns, product co-occurrence, CLV — increasing precision by 22% for high-value customer identification.",
      "Built AWS Redshift / S3 / Kinesis pipelines processing 50GB+ daily transactions across 15+ sources at 99.7% reliability.",
      "Ran A/B tests across 12 campaigns with 40K+ users per variant, surfacing 3 campaigns with 18–25% conversion lift that shaped $2M in quarterly ad spend.",
    ],
  },
];

// Projects are shown as system "verdicts" — echoing the structured JSON
// output these systems actually produce in production.
export const projects = [
  {
    name: "AML Investigation Assistant",
    flagship: true,
    tagline: "Multi-agent AML investigation system on AWS Bedrock",
    description:
      "A multi-agent system (LangGraph orchestration) that investigates suspicious transactions for structuring, smurfing, layering, and circular-transfer patterns — cutting analyst triage time by automating context-gathering before human sign-off.",
    stack: ["AWS Lambda", "Bedrock", "LangGraph", "DynamoDB", "Streamlit", "Python"],
    verdict: { patterns_found: ["STRUCTURING"], risk_score: "HIGH", confidence: 0.92 },
    link: null,
  },
  {
    name: "DeltaPack Fraud Analyst",
    flagship: false,
    tagline: "QLoRA fine-tuned LLM fraud analyst on SageMaker",
    description:
      "Fine-tuned Qwen 2.5 3B Instruct via QLoRA on AWS SageMaker to act as a fraud analyst, producing structured JSON verdicts from card-transaction features. Trained on 6,000 instruction examples from the IEEE-CIS fraud dataset (590K transactions); merged and deployed via Bedrock Custom Model Import with a live Streamlit demo.",
    stack: ["PyTorch", "Hugging Face", "SageMaker", "Bedrock", "Streamlit"],
    verdict: { is_fraud: true, risk_level: "MEDIUM", recommended_action: "REVIEW" },
    link: "https://github.com/Sathyanarayana6/deltapack-fraud-analyst",
    metric: "+18 pts accuracy over base model (54% → 72%)",
  },
  {
    name: "AskBedrock",
    flagship: false,
    tagline: "Serverless Claude API on AWS Lambda + Bedrock",
    description:
      "Serverless LLM inference API for real-time Claude Haiku access via the Converse API with cross-region inference profiles. Least-privilege IAM roles scoped to a single foundation model ARN enforce zero-trust access across every invocation.",
    stack: ["AWS Lambda", "Bedrock", "IAM", "Python"],
    verdict: { status: "DEPLOYED", latency_ms: 480, access: "ZERO_TRUST" },
    link: "https://github.com/Sathyanarayana6/askbedrock",
  },
];

export const skillGroups = [
  {
    label: "Languages & ML/DL",
    skills: [
      "Python", "SQL", "Scikit-learn", "TensorFlow", "PyTorch",
      "XGBoost", "LightGBM", "CatBoost", "BERT", "GPT Models",
    ],
  },
  {
    label: "GenAI, LLMs & Agents",
    skills: [
      "LangChain", "LangGraph", "LangSmith", "CrewAI", "AutoGen",
      "RAG Architectures", "MCP", "Hugging Face Transformers", "OpenAI APIs",
    ],
  },
  {
    label: "Data & MLOps",
    skills: [
      "PySpark", "Kafka", "Snowflake", "Redshift", "Airflow", "MLflow",
      "Kubernetes", "Docker", "Terraform", "FastAPI", "GitHub Actions",
    ],
  },
  {
    label: "Cloud & Evaluation",
    skills: [
      "AWS", "Azure", "GCP", "FAISS", "Pinecone", "Chroma",
      "SHAP", "RAGAS", "ROC-AUC", "Tableau", "Power BI",
    ],
  },
];

export const certifications = [
  { name: "AWS Certified Machine Learning – Specialty", issuer: "Amazon Web Services", year: "2024" },
  { name: "Google Professional Machine Learning Engineer", issuer: "Google Cloud", year: "2023" },
  { name: "Microsoft Certified: Azure AI Engineer Associate", issuer: "Microsoft (AI-102)", year: "2025" },
];

export const education = {
  degree: "B.E. in Information Technology",
  school: "Chaitanya Bharathi Institute of Technology, Hyderabad",
  start: "Jul 2018",
  end: "May 2022",
  gpa: "3.5 / 4.0",
};

export const tickerSkills = [
  "Python", "PyTorch", "TensorFlow", "LangGraph", "LangChain", "AWS Bedrock",
  "SageMaker", "Azure OpenAI", "GCP Vertex AI", "Kubernetes", "Docker",
  "Kafka", "Snowflake", "Terraform", "FastAPI", "Pinecone", "RAGAS",
];
