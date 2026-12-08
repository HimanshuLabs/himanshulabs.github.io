// The resume page's text. The wording is that of Himanshu_Chyelike_Data_Engineer.tex / .pdf;
// when the resume changes, change it here too.

export const resume = {
  roleLine: "Data Engineer | B.Tech, NITK Surathkal | Hyderabad, India | Open to Remote & Pan-India Relocation",

  summary:
    "Certified Data Engineer (Microsoft Fabric, Azure Databricks, Databricks, AWS) and Certified Kubernetes Administrator with 2+ years of engineering experience in regulated pharma at Novartis. Built and scaled an end-to-end data platform of four connected data pipelines (batch lakehouse, streaming, MLOps, RAG) with Python, SQL, Spark, Kafka, Airflow and dbt, processing data for 400K customers, with every stage reconciled against its source and backed by 3,600+ automated tests.",

  education: {
    school: "National Institute of Technology Karnataka (NITK), Surathkal",
    years: "2019 – 2023",
    degree: "Bachelor of Technology in Electrical and Electronics Engineering",
    place: "Mangaluru, Karnataka",
  },

  skills: [
    ["Languages, OS & Version Control", "Python (pandas, NumPy, OOP, pytest), SQL, Bash/Shell Scripting, Linux, Git"],
    ["Big Data & Streaming", "Apache Spark (PySpark, Spark SQL, Structured Streaming), Apache Kafka, Delta Lake, Batch Processing"],
    ["Data Engineering", "Data Pipelines, ETL/ELT Pipelines, Apache Airflow, dbt, Data Lakehouse, Medallion Architecture, Parquet"],
    ["Data Modeling", "Data Warehousing, Dimensional Modeling, Star Schema, Slowly Changing Dimensions (SCD Types 0/1/2)"],
    ["Databases & SQL", "PostgreSQL, SQL Server, DuckDB, Window Functions, Partitioning, Query Optimization, Performance Tuning"],
    ["Azure", "Azure Databricks (Unity Catalog, Delta Live Tables, Auto Loader), Azure Data Factory, Microsoft Fabric (OneLake)"],
    ["AWS, Infrastructure & CI/CD", "AWS (S3, Glue, Athena), Terraform, Docker, Kubernetes, GitHub Actions (CI/CD), Unit Testing"],
    ["Data Quality", "Data Contracts, Schema Validation, Deduplication, Reconciliation, DLQ Handling, Data Governance & Lineage"],
    ["ML & AI", "Machine Learning (scikit-learn), MLflow, Model Versioning, Drift Monitoring, RAG, LLM (Ollama), Hybrid Search"],
    ["APIs, Monitoring & Tools", "FastAPI, Pydantic, REST APIs, Prometheus, Grafana, Power BI, Agile/Scrum, Claude Code, Codex"],
  ],

  // "slug" ties each project to its page under /platform/ and to its repository.
  // Text between ** and ** is shown in bold, as in the resume.
  projects: [
    {
      slug: "batch-lakehouse-marketing-analytics",
      title: "Marketing Lakehouse & Customer Warehouse Reporting Platform",
      tech: "PySpark | Airflow | dbt | Terraform",
      points: [
        "Designed a PySpark lakehouse and PostgreSQL data warehouse for **400K customers**: 7.9M web events, 1.29M orders, a 53M-row daily snapshot through Bronze, Silver and Gold layers into SCD Type 2 dimensions; 29/29 reconciliation checks.",
        "Cut the warehouse build from **397 to 88 min (4.5x)** with fingerprint-identical output via set-based snapshots and deferred foreign keys; a coherence test caught an attribution bug that CI’s small dataset never reached; 82 dbt tests.",
      ],
    },
    {
      slug: "real-time-personalization-pipeline",
      title: "Real-Time Event Processing and Feature Serving Pipeline",
      tech: "Kafka | Spark | Airflow | FastAPI",
      points: [
        "Implemented a Kafka and Spark Structured Streaming pipeline that processed **3.97M clickstream events** for 384K users through medallion layers with zero loss across 31 reconciliation checks, serving per-user features via a paginated REST API.",
        "Published features to PostgreSQL through a validated atomic table swap with rollback (384K rows restored in under 0.5 s) and proved the dead-letter path catches **120/120 injected bad events** across 40 failure types; 338 tests in CI.",
      ],
    },
    {
      slug: "ml-pipeline-anomaly-detection",
      title: "MLOps Anomaly Detection and Model Lifecycle Platform",
      tech: "scikit-learn | MLflow | FastAPI | Kubernetes",
      points: [
        "Developed an Isolation Forest pipeline that extracts **1.19M rows** from the streaming and lakehouse pipelines, trains a model per entity segment and promotes it only through a 26-check gate with versioned rollback; 59K anomalies per run.",
        "Cut the drift job’s memory from **5.8 GB to 0.5 GB** with byte-identical output to fit a 512 MiB Kubernetes limit; added duplicate-run refusal by row fingerprint, crash-safe model publishing and fault-injection tests; 770+ tests.",
      ],
    },
    {
      slug: "ai-decision-intelligence-layer",
      title: "AI Decision Intelligence Layer",
      tech: "RAG | FastAPI | Airflow | Ollama",
      points: [
        "Built a retrieval-first Q&A service (FastAPI, hybrid BM25 + vector search, reranking, Ollama) over **4,700+ records** from three upstream pipelines, orchestrated with Airflow and deployed on Kubernetes (kind) with Prometheus/Grafana.",
        "Added a relevance gate and grounding validator that refuse off-topic and injected questions before any model call: 56/57 on-topic questions answered (MRR 0.99), **43/43 off-topic refused**, validated on a holdout set; 2,500+ tests in CI.",
      ],
    },
  ],

  experience: [
    {
      title: "Self-Directed Data Engineering & Professional Development",
      dates: "Nov 2025 – Present",
      points: [
        "Designed, built and scaled a four-pipeline data platform from 500 to 400K synthetic customers, reconciling every stage against its source with no data loss; earned five data engineering and Kubernetes certifications.",
      ],
    },
    {
      title: "Novartis Healthcare Pvt. Ltd. – Electrical & Instrumentation Engineer (Trainee)",
      dates: "Aug 2023 – Oct 2025",
      points: [
        "Automated bulk import and export of engineering master data between Excel and COMOS, replacing manual data entry and improving data consistency.",
        "Delivered 2,600+ layouts, loop diagrams and datasheets in COMOS and AutoCAD for pharmaceutical facility projects in Singapore, Italy and Switzerland.",
        "Owned review, verification and e-signature workflows for 1,500+ GMP/GDP-controlled documents, ensuring data integrity, traceability and audit readiness.",
      ],
    },
  ],

  // "match" is a part of the same certification's name in certifications.js; its Verify link is reused.
  certifications: [
    { name: "Databricks Certified Data Engineer Associate", match: "Databricks Certified Data Engineer Associate" },
    { name: "AWS Certified Data Engineer – Associate", match: "AWS Certified" },
    { name: "Microsoft Azure Databricks Data Engineer Associate (DP-750)", match: "DP-750" },
    { name: "Microsoft Fabric Data Engineer Associate (DP-700)", match: "DP-700" },
    { name: "Certified Kubernetes Administrator (CKA)", match: "(CKA)" },
    { name: "Winner, GAIN – Ultimate Gen AI Hackathon, Novartis", match: "" },
  ],
};
