/* Built offline by scripts/build.mjs */
(function () {
  'use strict';
  var __modules = {
  'src/data/profile.js': function(__exports, __require) {
/**
 * Verified Full-Stack & Machine Learning Engineering profile for Anuj Shukla.
 * Grounded strictly in uploaded resumes with Full-Stack & ML Engineering positioning.
 */

const DEFAULT_PROFILE = {
  name: 'Anuj Shukla',
  initials: 'AS',
  monogram: 'वृ',
  role: 'Full-Stack & Machine Learning Engineer',
  location: 'Gwalior, Madhya Pradesh, India',
  availability: 'Open to Full-Stack & ML Engineering Internships / Entry-Level Roles',
  email: 'anujshukla1235@gmail.com',
  phone: '+91 9691968242',
  github: '',
  linkedin: '',
  avatar: '',
  bio: 'MCA (Data Science) candidate at ITM University, Gwalior building production-style Full-Stack web applications and end-to-end Machine Learning systems. Focused on Python, FastAPI, Next.js, PostgreSQL, XGBoost/LightGBM, explainable AI (SHAP), Kafka streaming, and MLOps drift monitoring.',
  extendedBio:
    'I am an MCA (Data Science) student at ITM University, Gwalior (2025–2027) and a BCA graduate from Jiwaji University (2021–2024), specializing in Full-Stack Engineering and Machine Learning Engineering. My work bridges backend API architecture, multi-tenant data engineering, and applied ML—ranging from Next.js + FastAPI + PostgreSQL web platforms and Kafka-backed B2B analytics engines to explainable healthcare models (XGBoost + SHAP), time-series forecasting, asynchronous anomaly detection, resilient Gemini LLM pipelines, and KS/PSI drift monitoring. Beyond code, I have led cross-functional teams as Team Leader at the IIT Bombay Eureka! Business Model Competition and across regional hackathons.',
  skillsByCategory: [
    {
      id: 'fullstack',
      group: 'Full-Stack & Web',
      items: [
        'Next.js',
        'React',
        'TypeScript',
        'Node.js',
        'Django',
        'FastAPI',
        'REST APIs',
        'SQLAlchemy ORM',
      ],
    },
    {
      id: 'ml-ai',
      group: 'ML & AI',
      items: [
        'Python',
        'Scikit-learn',
        'XGBoost',
        'LightGBM',
        'Transformers',
        'SHAP',
        'Google Gemini API',
        'Time-Series Forecasting',
        'NLP',
        'Deep Learning',
        'Facial Recognition',
      ],
    },
    {
      id: 'data-mlops',
      group: 'Data & MLOps',
      items: [
        'PostgreSQL',
        'SQL',
        'SQLite',
        'Apache Kafka',
        'Docker',
        'Streamlit',
        'Pandas',
        'NumPy',
        'KS Test',
        'PSI Drift Detection',
        'AsyncIO',
      ],
    },
    {
      id: 'testing-tooling',
      group: 'Testing & Tooling',
      items: [
        'Git',
        'GitHub',
        'GitHub Actions',
        'pytest',
        'SlowAPI',
        'Tenacity',
        'SDLC / STLC',
        'Test Automation',
      ],
    },
  ],
  education: [
    {
      degree: 'MCA (Data Science)',
      institution: 'ITM University, Gwalior',
      period: '2025 – 2027',
      score: 'CGPA: 6.30 / 10.0',
      details:
        'Coursework and applied builds spanning Full-Stack Systems, Machine Learning, Data Pipelines, and MLOps.',
    },
    {
      degree: 'BCA (Bachelor of Computer Applications)',
      institution: 'Jiwaji University, Gwalior',
      period: '2021 – 2024',
      score: '64%',
      details:
        'Foundations in Software Engineering, Relational DBMS, Data Structures & Algorithms, and Web Development.',
    },
  ],
  leadership: [
    {
      title: 'Team Leader — Eureka! Business Model Competition, IIT Bombay',
      period: 'Competition Lead',
      summary:
        'Managed team workflows, business strategy, strategy documentation, and stakeholder communication.',
    },
    {
      title: 'Team Leader — Regional Hackathons (2025 & 2026)',
      period: '2025 – 2026',
      summary:
        'Planned tasks and led cross-functional development under tight time constraints; cleared the internal round in 2026.',
    },
  ],
  certifications: [
    {
      title: 'Machine Learning Workshop',
      issuer: 'ITM University, Gwalior',
    },
    {
      title: 'Introduction to Data Science',
      issuer: '365 Data Science',
    },
    {
      title: 'Mathematics',
      issuer: '365 Data Science',
    },
  ],
};

__exports.DEFAULT_PROFILE = DEFAULT_PROFILE;
  },
  'src/data/projects.js': function(__exports, __require) {
/**
 * 11 verified Full-Stack, Machine Learning, Data & MLOps, and Backend Systems projects
 * extracted from Anuj Shukla's resumes without fabricated metrics or unverified URLs.
 */

const TRACK_METADATA = [
  { id: 'all', label: 'All Chronicles' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'ml-ai', label: 'ML & AI' },
  { id: 'mlops-data', label: 'Data & MLOps' },
  { id: 'backend', label: 'Backend Systems' },
];

const DEFAULT_PROJECTS = [
  {
    id: 'proj_placement_portal',
    slug: 'placement-management-portal',
    title: 'Placement Management Portal',
    track: 'full-stack',
    tags: ['Full-Stack', 'Next.js', 'FastAPI', 'Django', 'PostgreSQL'],
    date: '2026',
    readingTime: '5 min read',
    summary:
      'Applicant tracking and campus placement platform connecting universities, students, and recruiters with automated resume parsing, interview scheduling, and real-time placement analytics dashboards.',
    techStack: ['Python', 'FastAPI', 'Django', 'Next.js', 'PostgreSQL', 'SQLite'],
    githubUrl: '',
    liveUrl: '',
    bannerTheme: 'cobalt',
    architecture: {
      nodes: [
        {
          id: 'portal-ui',
          label: 'Next.js Multi-Role UI',
          role: 'Student, recruiter, and university placement cell portals',
          protocol: 'HTTPS / App Router',
        },
        {
          id: 'api-core',
          label: 'Python API Service',
          role: 'FastAPI / Django REST endpoints, role checks, and scheduling logic',
          protocol: 'REST / JSON',
        },
        {
          id: 'resume-parser',
          label: 'Resume Parsing Worker',
          role: 'Extracts candidate profile fields and skills into structured records',
          protocol: 'Async Task',
        },
        {
          id: 'pg-db',
          label: 'PostgreSQL Store',
          role: 'Migrated from SQLite to relational PostgreSQL with parameterized ORM queries',
          protocol: 'SQL / ORM',
        },
      ],
      edges: [
        ['portal-ui', 'api-core'],
        ['api-core', 'resume-parser'],
        ['api-core', 'pg-db'],
        ['resume-parser', 'pg-db'],
      ],
    },
    caseStudy: {
      problem:
        'Campus placement cells, students, and visiting recruiters frequently coordinate drives over scattered spreadsheets and email threads, creating friction in candidate tracking, resume screening, interview slot scheduling, and placement status reporting.',
      approach:
        'Designed a unified full-stack portal pairing a Next.js frontend with a Python API backend (FastAPI / Django) backed by PostgreSQL (migrated from an initial SQLite prototype). The backend coordinates role-scoped applicant tracking, automated resume parsing, interview scheduling, and live placement analytics.',
      decisions: [
        {
          decision: 'Relational Database Migration',
          chosen: 'PostgreSQL with structured relational constraints',
          rejected: 'File-backed SQLite in concurrent multi-user deployment',
        },
        {
          decision: 'Frontend Rendering Architecture',
          chosen: 'Next.js componentized multi-role portal',
          rejected: 'Server-rendered monolithic templates without interactive dashboards',
        },
      ],
      challenges:
        'Reconciling multi-role state transitions across students, recruiters, and placement coordinators while migrating schemas cleanly from SQLite to PostgreSQL and enforcing strict parameterized ORM query boundaries for malformed user inputs.',
      outcomes:
        'Delivers integrated applicant tracking, automated resume parsing, interview scheduling workflows, and real-time placement analytics dashboards.',
      limitations:
        'Campus deployment scale, parsing benchmark accuracy, and public repository URLs are not specified in the source resumes.',
    },
    relatedPosts: [],
  },
  {
    id: 'proj_saas_analytics',
    slug: 'saas-analytics-engine',
    title: 'Multi-Tenant B2B SaaS Analytics Engine',
    track: 'full-stack',
    tags: ['Full-Stack', 'Kafka', 'PostgreSQL RLS', 'FastAPI', 'Docker'],
    date: '2026',
    readingTime: '6 min read',
    summary:
      'Containerized multi-tenant B2B analytics and churn-detection platform with a Kafka stream-processing pipeline, PostgreSQL row-level security isolation, and Streamlit reporting.',
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy ORM', 'Apache Kafka', 'Streamlit', 'Docker'],
    githubUrl: '',
    liveUrl: '',
    bannerTheme: 'indigo',
    architecture: {
      nodes: [
        {
          id: 'kafka-bus',
          label: 'Apache Kafka Stream',
          role: 'Decouples high-volume B2B tenant product event ingestion',
          protocol: 'Kafka Topic',
        },
        {
          id: 'fastapi-rls',
          label: 'FastAPI + Tenant Middleware',
          role: 'Binds tenant_id context per request via SQLAlchemy ORM',
          protocol: 'REST / Middleware',
        },
        {
          id: 'pg-rls',
          label: 'PostgreSQL (RLS)',
          role: 'Enforces row-level tenant isolation and stores churn features',
          protocol: 'SQL / RLS Policy',
        },
        {
          id: 'streamlit-ui',
          label: 'Streamlit Analytics UI',
          role: 'Displays tenant-scoped usage trends and churn-risk indicators',
          protocol: 'Docker / HTTP',
        },
      ],
      edges: [
        ['kafka-bus', 'fastapi-rls'],
        ['fastapi-rls', 'pg-rls'],
        ['pg-rls', 'streamlit-ui'],
      ],
    },
    caseStudy: {
      problem:
        'B2B SaaS operators need timely visibility into tenant engagement and customer churn risk, yet sharing analytical infrastructure across multiple organizations risks cross-tenant data leakage and ingestion bottlenecks.',
      approach:
        'Built a Dockerized multi-tenant analytics engine combining a Kafka event-streaming pipeline with a FastAPI and SQLAlchemy ORM backend over PostgreSQL. Tenant-isolation middleware sets database session context so row-level security policies segregate every tenant query before surfacing churn insights in Streamlit.',
      decisions: [
        {
          decision: 'Tenant Isolation Strategy',
          chosen: 'Shared PostgreSQL schema with Row-Level Security (RLS) and middleware enforcement',
          rejected: 'Separate database instances per tenant causing operational sprawl',
        },
        {
          decision: 'Event Ingestion Pipeline',
          chosen: 'Apache Kafka stream decoupling ingestion from reporting reads',
          rejected: 'Synchronous direct database writes on every client telemetry event',
        },
      ],
      challenges:
        'Guaranteeing airtight tenant_id isolation across ORM queries and analytical aggregations while preventing bursty event streams from starving interactive Streamlit dashboard queries.',
      outcomes:
        'Provides reproducible Docker-packaged multi-tenant event ingestion, strict row-level tenant segregation, and churn-detection analytics.',
      limitations:
        'Throughput measurements, churn classifier evaluation metrics, and live deployment links are not recorded in source resumes.',
    },
    relatedPosts: ['multi-tenant-rls-fastapi-postgresql'],
  },
  {
    id: 'proj_shastrarth',
    slug: 'shastrarth',
    title: 'Shastrarth — AI Interviewer',
    track: 'ml-ai',
    tags: ['ML & AI', 'Google Gemini API', 'FastAPI', 'SlowAPI', 'Tenacity'],
    date: '2026',
    readingTime: '5 min read',
    summary:
      'Multimodal AI technical interviewer powered by the Google Gemini API, engineered with SlowAPI rate limiting and Tenacity exponential-backoff retries for resilient, cost-controlled inference.',
    techStack: ['Python', 'FastAPI', 'Google Gemini API', 'SlowAPI', 'Tenacity'],
    githubUrl: '',
    liveUrl: '',
    bannerTheme: 'amber',
    architecture: {
      nodes: [
        {
          id: 'candidate-client',
          label: 'Interview Session Client',
          role: 'Submits multimodal candidate responses and prompt turns',
          protocol: 'HTTPS / JSON',
        },
        {
          id: 'slowapi-gate',
          label: 'FastAPI + SlowAPI Limiter',
          role: 'Enforces per-client request quotas and session cost boundaries',
          protocol: 'Rate-Limit Middleware',
        },
        {
          id: 'tenacity-retry',
          label: 'Tenacity Retry Orchestrator',
          role: 'Executes exponential backoff with jitter on transient upstream errors',
          protocol: 'Retry Policy',
        },
        {
          id: 'gemini-api',
          label: 'Google Gemini API',
          role: 'Generates adaptive technical follow-ups and multimodal assessment',
          protocol: 'HTTPS / LLM API',
        },
      ],
      edges: [
        ['candidate-client', 'slowapi-gate'],
        ['slowapi-gate', 'tenacity-retry'],
        ['tenacity-retry', 'gemini-api'],
      ],
    },
    caseStudy: {
      problem:
        'Screening technical candidates consumes significant engineering hours, while naive wrappers around hosted LLM APIs break under upstream rate limits (HTTP 429), transient failures, or unthrottled token usage.',
      approach:
        'Architected a FastAPI interview orchestration service integrating the Google Gemini API for multimodal candidate evaluation, guarded at the ingress by SlowAPI rate limiting and wrapped with Tenacity exponential-backoff retries.',
      decisions: [
        {
          decision: 'Upstream Resilience Pattern',
          chosen: 'Tenacity exponential backoff with bounded retry attempts',
          rejected: 'Single-shot API calls failing immediately on transient 429/5xx responses',
        },
        {
          decision: 'Cost & Quota Control',
          chosen: 'SlowAPI per-client throttling at the FastAPI router layer',
          rejected: 'Unbounded endpoint access risking quota exhaustion',
        },
      ],
      challenges:
        'Balancing retry recovery against user-perceived conversational latency and keeping LLM API usage bounded across multi-turn interview sessions.',
      outcomes:
        'Delivers structured multimodal technical candidate assessment with predictable rate limits and resilient retry behavior.',
      limitations:
        'Specific media input formats, scoring rubrics, response latency figures, and repository URLs are not listed in resumes.',
    },
    relatedPosts: ['resilient-llm-pipelines-gemini-slowapi-tenacity'],
  },
  {
    id: 'proj_truduty',
    slug: 'truduty',
    title: 'TruDuty — AI-Powered HRMS',
    track: 'full-stack',
    tags: ['Full-Stack', 'Computer Vision', 'FastAPI', 'Scikit-learn'],
    date: '2026',
    readingTime: '4 min read',
    summary:
      'AI-powered Human Resource Management System integrating facial-recognition identity verification with FastAPI and Scikit-learn workflows for reliable attendance and workforce tracking.',
    techStack: ['Python', 'FastAPI', 'Scikit-learn', 'Facial Recognition', 'REST APIs'],
    githubUrl: '',
    liveUrl: '',
    bannerTheme: 'teal',
    architecture: {
      nodes: [
        {
          id: 'checkin-client',
          label: 'Attendance Check-In Client',
          role: 'Captures employee identity frames and workforce actions',
          protocol: 'HTTPS / Multipart',
        },
        {
          id: 'hrms-api',
          label: 'FastAPI HRMS Service',
          role: 'Handles attendance state, workforce records, and validation',
          protocol: 'REST / JSON',
        },
        {
          id: 'vision-pipeline',
          label: 'Facial Recognition & ML',
          role: 'Extracts embeddings and classifies identity match via Scikit-learn',
          protocol: 'In-Process ML',
        },
        {
          id: 'hr-records',
          label: 'Workforce Attendance Store',
          role: 'Persists verified check-in timestamps and shift logs',
          protocol: 'Relational Storage',
        },
      ],
      edges: [
        ['checkin-client', 'hrms-api'],
        ['hrms-api', 'vision-pipeline'],
        ['hrms-api', 'hr-records'],
      ],
    },
    caseStudy: {
      problem:
        'Conventional attendance and workforce tracking tools remain susceptible to proxy check-ins and manual verification overhead across distributed teams.',
      approach:
        'Built an AI-powered HRMS backend with FastAPI exposing attendance and workforce-management endpoints coupled with a Scikit-learn and facial-recognition verification pipeline.',
      decisions: [
        {
          decision: 'Identity Verification Integration',
          chosen: 'API-backed facial-recognition matching paired with Scikit-learn scoring',
          rejected: 'Manual badge/PIN-only attendance logs prone to proxy check-ins',
        },
        {
          decision: 'Service Architecture',
          chosen: 'Modular FastAPI REST endpoints separating HR CRUD from verification logic',
          rejected: 'Tightly coupled desktop script without network API boundaries',
        },
      ],
      challenges:
        'Coordinating image preprocessing and identity verification latency cleanly within standard REST check-in workflows and organizing clean HR entity schemas.',
      outcomes:
        'Automates identity-verified attendance logging and core workforce management operations behind clean FastAPI contracts.',
      limitations:
        'Specific embedding models, false-acceptance/rejection benchmarks, and repository links are omitted from source resumes.',
    },
    relatedPosts: [],
  },
  {
    id: 'proj_ayur_ganit',
    slug: 'ayur-ganit',
    title: 'Ayur-Ganit — Healthcare ML (Readmission Risk)',
    track: 'ml-ai',
    tags: ['ML & AI', 'XGBoost', 'SHAP', 'Explainable AI', 'FastAPI'],
    date: '2026',
    readingTime: '5 min read',
    summary:
      'Explainable patient readmission risk prediction service built with XGBoost, SHAP feature attributions, and FastAPI so clinicians receive transparent per-prediction drivers.',
    techStack: ['Python', 'FastAPI', 'XGBoost', 'SHAP', 'Pandas'],
    githubUrl: '',
    liveUrl: '',
    bannerTheme: 'emerald',
    architecture: {
      nodes: [
        {
          id: 'ehr-input',
          label: 'Clinical Feature Payload',
          role: 'Validated patient demographics and encounter features',
          protocol: 'HTTPS / JSON',
        },
        {
          id: 'preprocess',
          label: 'Feature Preprocessing',
          role: 'Aligns missing clinical values and categorical encodings',
          protocol: 'Python Pipeline',
        },
        {
          id: 'xgb-model',
          label: 'XGBoost Risk Classifier',
          role: 'Predicts patient readmission risk probability',
          protocol: 'Gradient Boosted Trees',
        },
        {
          id: 'shap-explainer',
          label: 'SHAP TreeExplainer + FastAPI',
          role: 'Computes feature-level attributions returned alongside risk score',
          protocol: 'REST Response',
        },
      ],
      edges: [
        ['ehr-input', 'preprocess'],
        ['preprocess', 'xgb-model'],
        ['xgb-model', 'shap-explainer'],
      ],
    },
    caseStudy: {
      problem:
        'Unplanned hospital readmissions carry steep clinical and operational costs, yet opaque risk scores without patient-specific explanations fail to support medical decision-making.',
      approach:
        'Constructed a tabular healthcare ML pipeline preprocessing patient records into an XGBoost readmission classifier, paired with SHAP (SHapley Additive exPlanations) attributions exposed via a FastAPI service.',
      decisions: [
        {
          decision: 'Model Interpretability Layer',
          chosen: 'SHAP TreeExplainer generating per-patient additive feature contributions',
          rejected: 'Global feature-importance charts alone without local explanation',
        },
        {
          decision: 'Model Family',
          chosen: 'XGBoost for structured tabular clinical interactions',
          rejected: 'Deep neural architectures requiring larger sample regimes and heavier tuning',
        },
      ],
      challenges:
        'Cleaning heterogeneous healthcare fields reliably and presenting mathematical SHAP attributions in clear, clinician-readable factor summaries inside API responses.',
      outcomes:
        'Serves patient readmission risk scores accompanied by feature-level SHAP explanations for every prediction.',
      limitations:
        'Clinical dataset provenance, cohort size, and ROC-AUC/F1 metrics are not published in the resumes.',
    },
    relatedPosts: ['explainable-clinical-risk-xgboost-shap'],
  },
  {
    id: 'proj_purvabhas',
    slug: 'purvabhas',
    title: 'Purvabhas — Demand Forecasting & Inventory Optimization',
    track: 'mlops-data',
    tags: ['Time-Series', 'XGBoost', 'FastAPI', 'Inventory Analytics'],
    date: '2026',
    readingTime: '5 min read',
    summary:
      'Time-series and XGBoost demand-forecasting pipeline that cleans historical sales data and computes dynamic safety stock and reorder points via FastAPI to curb overstocking.',
    techStack: ['Python', 'FastAPI', 'XGBoost', 'Time-Series Forecasting', 'Pandas', 'NumPy'],
    githubUrl: '',
    liveUrl: '',
    bannerTheme: 'cyan',
    architecture: {
      nodes: [
        {
          id: 'sales-history',
          label: 'Historical Sales Ingestion',
          role: 'Cleans raw sales records and handles seasonal gaps',
          protocol: 'Batch / ETL',
        },
        {
          id: 'ts-features',
          label: 'Lag & Rolling Feature Builder',
          role: 'Generates temporal lags, moving averages, and calendar signals',
          protocol: 'Pandas / NumPy',
        },
        {
          id: 'xgb-forecast',
          label: 'XGBoost Demand Forecaster',
          role: 'Produces SKU-level forward demand projections',
          protocol: 'ML Inference',
        },
        {
          id: 'inventory-opt',
          label: 'Safety Stock & Reorder API',
          role: 'Computes dynamic safety stock and reorder points via FastAPI',
          protocol: 'REST / JSON',
        },
      ],
      edges: [
        ['sales-history', 'ts-features'],
        ['ts-features', 'xgb-forecast'],
        ['xgb-forecast', 'inventory-opt'],
      ],
    },
    caseStudy: {
      problem:
        'Static inventory reorder thresholds fail under shifting seasonal demand, leading to excess warehousing costs during slow periods or stockouts during demand spikes.',
      approach:
        'Built an end-to-end demand-forecasting workflow transforming historical sales data into time-series features for XGBoost modeling, followed by an inventory optimization module computing dynamic safety stock and reorder points served over FastAPI.',
      decisions: [
        {
          decision: 'Forecasting Approach',
          chosen: 'Time-series lag/rolling feature engineering paired with XGBoost',
          rejected: 'Static moving-average heuristics unable to capture nonlinear drivers',
        },
        {
          decision: 'Actionable Output',
          chosen: 'Explicit safety stock and reorder-point calculations alongside raw forecasts',
          rejected: 'Exposing raw demand numbers without inventory policy translation',
        },
      ],
      challenges:
        'Preventing future data leakage when constructing rolling time-series features and translating point forecasts into practical safety-stock buffers.',
      outcomes:
        'Delivers demand forecasts coupled with dynamic safety stock and reorder-point outputs to support inventory decisions.',
      limitations:
        'Forecast horizon, RMSE/MAPE error scores, and dataset dimensions are not documented in source resumes.',
    },
    relatedPosts: [],
  },
  {
    id: 'proj_chhal_bhedak',
    slug: 'chhal-bhedak',
    title: 'Chhal-Bhedak — Fraud & Anomaly Detection',
    track: 'backend',
    tags: ['Backend Systems', 'AsyncIO', 'FastAPI', 'Anomaly Detection'],
    date: '2026',
    readingTime: '5 min read',
    summary:
      'High-concurrency real-time transaction anomaly and fraud-flagging API built with FastAPI and Python AsyncIO to process incoming transaction loads without blocking.',
    techStack: ['Python', 'FastAPI', 'AsyncIO', 'REST APIs', 'ML Anomaly Detection'],
    githubUrl: '',
    liveUrl: '',
    bannerTheme: 'rose',
    architecture: {
      nodes: [
        {
          id: 'tx-stream',
          label: 'Transaction Ingress',
          role: 'Concurrent incoming payment and transaction payloads',
          protocol: 'HTTPS / Async POST',
        },
        {
          id: 'async-layer',
          label: 'FastAPI AsyncIO Event Loop',
          role: 'Non-blocking request validation and concurrency orchestration',
          protocol: 'ASGI / Uvicorn',
        },
        {
          id: 'anomaly-scorer',
          label: 'ML Anomaly Scorer',
          role: 'Evaluates transaction features and flags anomalous behavior',
          protocol: 'Executor / Scoring',
        },
        {
          id: 'decision-log',
          label: 'Flagged Event Sink',
          role: 'Emits risk verdict and structured anomaly signals asynchronously',
          protocol: 'Async I/O',
        },
      ],
      edges: [
        ['tx-stream', 'async-layer'],
        ['async-layer', 'anomaly-scorer'],
        ['anomaly-scorer', 'decision-log'],
      ],
    },
    caseStudy: {
      problem:
        'Real-time transaction scoring layers must inspect and flag anomalous activity under concurrent bursts without stalling request handlers or creating I/O bottlenecks.',
      approach:
        'Implemented an asynchronous FastAPI service leveraging Python AsyncIO non-blocking concurrency to ingest, validate, and score transaction payloads through an ML anomaly-detection layer.',
      decisions: [
        {
          decision: 'Concurrency Model',
          chosen: 'AsyncIO non-blocking FastAPI handlers with isolated compute dispatch',
          rejected: 'Synchronous blocking request handlers under high concurrent I/O',
        },
        {
          decision: 'API Contract',
          chosen: 'Typed REST schema validation prior to ML scoring',
          rejected: 'Unvalidated dynamic payload dicts causing late runtime failures',
        },
      ],
      challenges:
        'Keeping the AsyncIO event loop responsive under concurrent transaction ingestion while routing CPU-bound scoring cleanly.',
      outcomes:
        'Provides a non-blocking asynchronous API layer capable of flagging anomalous transaction records cleanly.',
      limitations:
        'Throughput load-test benchmarks, anomaly classifier family, and precision/recall scores are not listed in source resumes.',
    },
    relatedPosts: ['non-blocking-ml-inference-asyncio-fastapi'],
  },
  {
    id: 'proj_samdarshi',
    slug: 'samdarshi',
    title: 'Samdarshi — Predictive Maintenance System',
    track: 'mlops-data',
    tags: ['LightGBM', 'IoT Telemetry', 'FastAPI', 'Predictive ML'],
    date: '2026',
    readingTime: '4 min read',
    summary:
      'Real-time sensor telemetry analysis and equipment failure prediction service using LightGBM and FastAPI to surface early maintenance signals before unplanned downtime.',
    techStack: ['Python', 'FastAPI', 'LightGBM', 'IoT Telemetry', 'Pandas'],
    githubUrl: '',
    liveUrl: '',
    bannerTheme: 'violet',
    architecture: {
      nodes: [
        {
          id: 'iot-sensors',
          label: 'IoT Telemetry Stream',
          role: 'Continuous equipment sensor readings and operating metrics',
          protocol: 'Telemetry JSON',
        },
        {
          id: 'signal-prep',
          label: 'Telemetry Feature Pipeline',
          role: 'Normalizes sensor windows and aggregates degradation indicators',
          protocol: 'Python ETL',
        },
        {
          id: 'lgbm-engine',
          label: 'LightGBM Classifier',
          role: 'Scores imminent equipment failure probability',
          protocol: 'Leaf-Wise GBDT',
        },
        {
          id: 'alert-api',
          label: 'FastAPI Alert Endpoint',
          role: 'Returns maintenance risk status for operational scheduling',
          protocol: 'REST / JSON',
        },
      ],
      edges: [
        ['iot-sensors', 'signal-prep'],
        ['signal-prep', 'lgbm-engine'],
        ['lgbm-engine', 'alert-api'],
      ],
    },
    caseStudy: {
      problem:
        'Reactive maintenance responds only after industrial machinery fails, causing costly unplanned downtime and cascading operational delays.',
      approach:
        'Designed a telemetry analytics and prediction service that processes sensor streams into degradation features for LightGBM inference, exposed behind FastAPI endpoints.',
      decisions: [
        {
          decision: 'Gradient Boosting Engine',
          chosen: 'LightGBM for fast tabular training and compact inference footprint',
          rejected: 'Heavy sequence ensembles unnecessary for structured telemetry windows',
        },
        {
          decision: 'Deployment Interface',
          chosen: 'Stateless FastAPI inference endpoint for easy telemetry integration',
          rejected: 'Offline notebook-only batch scripts disconnected from live streams',
        },
      ],
      challenges:
        'Transforming noisy continuous sensor telemetry into stable predictive indicators while keeping inference lightweight.',
      outcomes:
        'Predicts impending equipment failure signals from sensor telemetry to support proactive maintenance planning.',
      limitations:
        'Sensor dataset specifics, lead-time horizon, and classification metrics are omitted in source resumes.',
    },
    relatedPosts: [],
  },
  {
    id: 'proj_artha_niti',
    slug: 'artha-niti',
    title: 'Artha-Niti — Algorithmic Trading Backtester',
    track: 'mlops-data',
    tags: ['Quantitative Analytics', 'Pandas', 'NumPy', 'FastAPI'],
    date: '2026',
    readingTime: '4 min read',
    summary:
      'Vectorized quantitative backtesting engine built with Pandas, NumPy, and FastAPI to simulate multi-year strategies over OHLCV market data and compute risk metrics like Sharpe ratio.',
    techStack: ['Python', 'FastAPI', 'Pandas', 'NumPy'],
    githubUrl: '',
    liveUrl: '',
    bannerTheme: 'amber',
    architecture: {
      nodes: [
        {
          id: 'ohlcv-feed',
          label: 'OHLCV Market Dataset',
          role: 'Multi-year Open-High-Low-Close-Volume time series',
          protocol: 'Tabular Series',
        },
        {
          id: 'vector-engine',
          label: 'NumPy / Pandas Vector Engine',
          role: 'Evaluates signal rules across entire arrays without row loops',
          protocol: 'Vectorized Ops',
        },
        {
          id: 'risk-calc',
          label: 'Risk Metrics Module',
          role: 'Computes cumulative returns, drawdowns, and Sharpe ratio',
          protocol: 'Statistical Calc',
        },
        {
          id: 'backtest-api',
          label: 'FastAPI Simulation API',
          role: 'Accepts strategy parameters and returns simulation summaries',
          protocol: 'REST / JSON',
        },
      ],
      edges: [
        ['ohlcv-feed', 'vector-engine'],
        ['vector-engine', 'risk-calc'],
        ['risk-calc', 'backtest-api'],
      ],
    },
    caseStudy: {
      problem:
        'Simulating algorithmic trading strategies with naive row-by-row Python loops over multi-year OHLCV bars is slow and error-prone when aggregating risk-adjusted return metrics.',
      approach:
        'Engineered a vectorized backtesting engine using Pandas and NumPy array operations over historical OHLCV market series, wrapped in a FastAPI service returning portfolio statistics including Sharpe ratio.',
      decisions: [
        {
          decision: 'Simulation Execution Model',
          chosen: 'Vectorized NumPy and Pandas signal and return computation',
          rejected: 'Iterative Python DataFrame row-by-row loops',
        },
        {
          decision: 'Evaluation Output',
          chosen: 'Risk-adjusted metrics (Sharpe ratio) alongside raw strategy returns',
          rejected: 'Unadjusted cumulative return totals without volatility context',
        },
      ],
      challenges:
        'Avoiding lookahead bias in vectorized signal alignment and ensuring accurate period-over-period return and Sharpe ratio math across multi-year series.',
      outcomes:
        'Simulates multi-year trading strategies on OHLCV data and reports risk metrics including Sharpe ratio via FastAPI.',
      limitations:
        'Tested strategy definitions, transaction cost/slippage modeling, and runtime benchmarks are not detailed in resumes.',
    },
    relatedPosts: [],
  },
  {
    id: 'proj_sanyojak',
    slug: 'sanyojak',
    title: 'Sanyojak — MLOps & Data Drift Detection',
    track: 'mlops-data',
    tags: ['MLOps', 'KS Test', 'PSI', 'FastAPI', 'Data Quality'],
    date: '2026',
    readingTime: '5 min read',
    summary:
      'Automated MLOps data-quality and drift-monitoring service comparing live inference payloads against training baselines using Kolmogorov-Smirnov (KS) and Population Stability Index (PSI) tests.',
    techStack: ['Python', 'FastAPI', 'KS Test', 'PSI', 'SciPy', 'Pandas'],
    githubUrl: '',
    liveUrl: '',
    bannerTheme: 'emerald',
    architecture: {
      nodes: [
        {
          id: 'baseline-ref',
          label: 'Training Baseline Profile',
          role: 'Reference feature distributions and bin edges from training split',
          protocol: 'JSON / Artifact',
        },
        {
          id: 'live-window',
          label: 'Live Inference Window',
          role: 'Incoming production feature payloads collected for audit',
          protocol: 'FastAPI Endpoint',
        },
        {
          id: 'drift-tests',
          label: 'KS & PSI Drift Engine',
          role: 'Runs two-sample KS and binned PSI statistical comparisons',
          protocol: 'Statistical Tests',
        },
        {
          id: 'retrain-flag',
          label: 'Drift Report & Trigger',
          role: 'Flags shifted features and emits retraining alert signals',
          protocol: 'REST / Alert Hook',
        },
      ],
      edges: [
        ['baseline-ref', 'drift-tests'],
        ['live-window', 'drift-tests'],
        ['drift-tests', 'retrain-flag'],
      ],
    },
    caseStudy: {
      problem:
        'Deployed machine learning models silently lose predictive reliability when production feature distributions diverge from training baselines long before labeled ground truth arrives.',
      approach:
        'Built an automated FastAPI drift-monitoring service that compares live inference distributions against stored training baselines using two-sample Kolmogorov-Smirnov (KS) tests and Population Stability Index (PSI) metrics to flag drift and trigger retraining.',
      decisions: [
        {
          decision: 'Statistical Drift Dual-Check',
          chosen: 'Combining KS test (continuous CDF shift) with PSI (binned magnitude shift)',
          rejected: 'Single-metric mean/variance checks blind to multimodal distribution shifts',
        },
        {
          decision: 'Integration Surface',
          chosen: 'Lightweight FastAPI audit service callable from CI/CD or scheduled jobs',
          rejected: 'Manual ad-hoc notebook inspections',
        },
      ],
      challenges:
        'Choosing complementary tests for continuous vs. binned features and guarding PSI bin edge cases when live categories or buckets have zero observations.',
      outcomes:
        'Audits data quality continuously, detects distribution drift early against training baselines, and triggers retraining signals.',
      limitations:
        'Specific alert thresholds, notification integrations, and benchmark datasets are not specified in resumes.',
    },
    relatedPosts: ['detecting-silent-model-decay-ks-psi'],
  },
  {
    id: 'proj_bhaav_darshi',
    slug: 'bhaav-darshi',
    title: 'Bhaav-Darshi — Sentiment Analysis (NLP)',
    track: 'ml-ai',
    tags: ['NLP', 'Transformers', 'FastAPI', 'Sentiment Analysis'],
    date: '2026',
    readingTime: '4 min read',
    summary:
      'Transformers-powered NLP pipeline wrapped in FastAPI to clean unstructured customer reviews and extract granular sentiment and emotion signals.',
    techStack: ['Python', 'FastAPI', 'Transformers', 'NLP'],
    githubUrl: '',
    liveUrl: '',
    bannerTheme: 'cobalt',
    architecture: {
      nodes: [
        {
          id: 'review-text',
          label: 'Unstructured Review Input',
          role: 'Raw customer feedback and multi-sentence review payloads',
          protocol: 'HTTPS / JSON',
        },
        {
          id: 'text-norm',
          label: 'Text Cleaning & Tokenization',
          role: 'Normalizes whitespace, punctuation, and transformer token limits',
          protocol: 'Tokenizer',
        },
        {
          id: 'transformer-clf',
          label: 'Transformer Sequence Model',
          role: 'Extracts contextual sentiment polarity and emotion classification',
          protocol: 'PyTorch / HF',
        },
        {
          id: 'nlp-api',
          label: 'FastAPI Sentiment Service',
          role: 'Returns structured sentiment and emotion predictions',
          protocol: 'REST / JSON',
        },
      ],
      edges: [
        ['review-text', 'text-norm'],
        ['text-norm', 'transformer-clf'],
        ['transformer-clf', 'nlp-api'],
      ],
    },
    caseStudy: {
      problem:
        'Unstructured customer reviews carry nuanced sentiment and emotional cues that manual review cannot process consistently at product scale.',
      approach:
        'Implemented an NLP inference pipeline leveraging pretrained Transformers wrapped in a FastAPI REST service to normalize review text and classify sentiment and emotion trends.',
      decisions: [
        {
          decision: 'NLP Modeling Paradigm',
          chosen: 'Contextual Transformer representations over bag-of-words heuristics',
          rejected: 'Keyword/lexicon lookup failing on negation and sarcasm',
        },
        {
          decision: 'Inference Exposure',
          chosen: 'Dedicated FastAPI service with schema-validated input/output payloads',
          rejected: 'Standalone script without reusable API endpoints',
        },
      ],
      challenges:
        'Handling noisy, unstructured review formatting and extracting emotion nuance beyond coarse positive/negative polarity.',
      outcomes:
        'Extracts structured sentiment and emotion trends from unstructured customer review text through clean FastAPI endpoints.',
      limitations:
        'Specific transformer checkpoint, emotion label taxonomy, and accuracy/F1 metrics are not stated in resumes.',
    },
    relatedPosts: [],
  },
];

__exports.TRACK_METADATA = TRACK_METADATA;
__exports.DEFAULT_PROJECTS = DEFAULT_PROJECTS;
  },
  'src/data/articles.js': function(__exports, __require) {
/**
 * 5 grounded Vrittant technical blog articles linked bidirectionally to verified projects.
 * Zero fabricated performance metrics or unrelated topics.
 */

const DEFAULT_ARTICLES = [
  {
    id: 'post_ks_psi_drift',
    slug: 'detecting-silent-model-decay-ks-psi',
    title: 'Detecting Silent Model Decay in Production with KS Tests and PSI',
    track: 'mlops-data',
    tags: ['MLOps', 'KS Test', 'PSI', 'FastAPI', 'Data Drift'],
    date: '2026',
    readingTime: '5 min read',
    relatedProjectSlug: 'sanyojak',
    summary:
      'Why model accuracy lags behind production reality, how two-sample Kolmogorov-Smirnov tests complement Population Stability Index (PSI), and wiring drift audits into FastAPI.',
    sections: [
      {
        heading: 'Why Ground-Truth Metrics Arrive Too Late',
        body: 'In production ML pipelines, labeled outcomes often arrive days or weeks after an inference call—or never arrive for rejected transactions. Waiting for delayed accuracy drops hides upstream schema shifts, broken ETL joins, or seasonal covariate drift. Auditing incoming feature distributions directly against saved training baselines provides an immediate early-warning signal.',
      },
      {
        heading: 'Pairing Kolmogorov-Smirnov (KS) with Population Stability Index (PSI)',
        body: 'The two-sample KS test compares empirical cumulative distribution functions without fixed binning, making it sensitive to shape shifts in continuous features. PSI complements KS by binning both baseline and live slices into quantiles and measuring log-odds shift magnitude—which remains easy to track across monitoring windows once zero-count bins are smoothed.',
        code: {
          lang: 'python',
          content: `import numpy as np
from scipy.stats import ks_2samp

def compute_psi(expected: np.ndarray, actual: np.ndarray, bins: int = 10) -> float:
    quantiles = np.linspace(0, 100, bins + 1)
    edges = np.unique(np.percentile(expected, quantiles))
    exp_counts, _ = np.histogram(expected, bins=edges)
    act_counts, _ = np.histogram(actual, bins=edges)

    eps = 1e-6
    exp_pct = np.clip(exp_counts / max(len(expected), 1), eps, None)
    act_pct = np.clip(act_counts / max(len(actual), 1), eps, None)
    return float(np.sum((act_pct - exp_pct) * np.log(act_pct / exp_pct)))

def audit_feature(baseline: np.ndarray, live: np.ndarray) -> dict:
    ks_stat, p_value = ks_2samp(baseline, live)
    psi = compute_psi(baseline, live)
    return {"ks_stat": round(float(ks_stat), 4), "p_value": round(float(p_value), 4), "psi": round(psi, 4)}`,
        },
      },
      {
        heading: 'Exposing Drift Audits as a FastAPI Check',
        body: 'In Sanyojak, wrapping the baseline profile and drift audit behind a FastAPI endpoint decouples statistical checks from any single model framework. Scheduled pipeline runs post recent inference windows and receive deterministic retraining flags whenever PSI or KS thresholds are crossed.',
      },
    ],
  },
  {
    id: 'post_multi_tenant_rls',
    slug: 'multi-tenant-rls-fastapi-postgresql',
    title: 'Enforcing Tenant Isolation in Multi-Tenant FastAPI + PostgreSQL Systems',
    track: 'full-stack',
    tags: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Kafka', 'Docker'],
    date: '2026',
    readingTime: '6 min read',
    relatedProjectSlug: 'saas-analytics-engine',
    summary:
      'Architectural trade-offs of shared-schema multi-tenancy, enforcing tenant_id isolation with PostgreSQL Row-Level Security (RLS) and SQLAlchemy middleware, and decoupling Kafka streams.',
    sections: [
      {
        heading: 'Why Application-Only WHERE Clauses Are Fragile',
        body: 'Relying on every developer to remember `.filter(Model.tenant_id == current_tenant)` on every ORM query eventually leads to an accidental missing filter in an aggregation or background job. Enforcing Row-Level Security (RLS) directly inside PostgreSQL turns tenant segregation into a database-enforced invariant.',
      },
      {
        heading: 'Binding Session Context via FastAPI & SQLAlchemy',
        body: 'When a request enters the FastAPI analytics service, tenant middleware extracts the verified tenant identifier and sets a transaction-local PostgreSQL session variable (`SET LOCAL app.current_tenant_id`). PostgreSQL RLS policies inspect that setting on every SELECT, INSERT, and UPDATE.',
        code: {
          lang: 'sql',
          content: `ALTER TABLE tenant_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_policy
ON tenant_events
USING (tenant_id = current_setting('app.current_tenant_id', true)::uuid)
WITH CHECK (tenant_id = current_setting('app.current_tenant_id', true)::uuid);`,
        },
      },
      {
        heading: 'Decoupling Ingestion from Streamlit Reporting',
        body: 'In the Multi-Tenant B2B SaaS Analytics Engine, Apache Kafka buffers high-volume product telemetry so bursty tenant writes do not lock dashboard reads. Packaged inside Docker, the ingestion workers, FastAPI service, PostgreSQL store, and Streamlit UI scale and restart cleanly as separate containers.',
      },
    ],
  },
  {
    id: 'post_resilient_llm',
    slug: 'resilient-llm-pipelines-gemini-slowapi-tenacity',
    title: 'Resilient & Cost-Controlled LLM Pipelines: Gemini API + SlowAPI + Tenacity',
    track: 'ml-ai',
    tags: ['FastAPI', 'Google Gemini API', 'SlowAPI', 'Tenacity', 'LLM'],
    date: '2026',
    readingTime: '5 min read',
    relatedProjectSlug: 'shastrarth',
    summary:
      'Moving beyond fragile prompt wrappers by combining SlowAPI ingress rate limiting with Tenacity exponential-backoff retries around multimodal Google Gemini API calls.',
    sections: [
      {
        heading: 'Why Naive LLM Wrappers Fail Under Real Traffic',
        body: 'Hosted multimodal LLM endpoints enforce strict token-per-minute and request-per-minute quotas while occasionally returning transient HTTP 429 or 5xx responses. Without ingress throttling and controlled retries, a burst of concurrent interview turns either exhausts API budgets or surfaces raw failures directly to candidates.',
      },
      {
        heading: 'Layered Protection: SlowAPI + Tenacity Backoff',
        body: 'SlowAPI caps per-client request frequency at the FastAPI route boundary, while Tenacity wraps only transient upstream errors with exponential backoff and random jitter—avoiding retry storms when upstream providers recover.',
        code: {
          lang: 'python',
          content: `from fastapi import FastAPI, Request
from slowapi import Limiter
from slowapi.util import get_remote_address
from tenacity import retry, stop_after_attempt, wait_exponential_jitter

limiter = Limiter(key_func=get_remote_address)
app = FastAPI()

@retry(
    stop=stop_after_attempt(3),
    wait=wait_exponential_jitter(initial=1, max=8),
    reraise=True,
)
def call_gemini_safely(prompt_payload: dict) -> str:
    # Execute multimodal Gemini request with bounded retries
    return generate_interview_turn(prompt_payload)

@app.post("/interview/turn")
@limiter.limit("10/minute")
async def interview_turn(request: Request, payload: dict):
    return {"reply": call_gemini_safely(payload)}`,
        },
      },
      {
        heading: 'Designing Predictable Interview Sessions in Shastrarth',
        body: 'Bounding retry attempts and separating rate-limit rejection from transient upstream recovery keeps Shastrarth predictable for both candidates and operators while maintaining strict cost control over Gemini usage.',
      },
    ],
  },
  {
    id: 'post_explainable_shap',
    slug: 'explainable-clinical-risk-xgboost-shap',
    title: 'Beyond Black-Box Scores: Explainable Clinical Risk Modeling with XGBoost & SHAP',
    track: 'ml-ai',
    tags: ['XGBoost', 'SHAP', 'FastAPI', 'Explainable AI', 'Healthcare ML'],
    date: '2026',
    readingTime: '5 min read',
    relatedProjectSlug: 'ayur-ganit',
    summary:
      'Why healthcare workflows require local, patient-level explanations alongside risk probabilities, and how Ayur-Ganit serves XGBoost predictions with SHAP attributions over FastAPI.',
    sections: [
      {
        heading: 'The Trust Gap in Tabular Clinical Models',
        body: 'A readmission probability without context gives a clinician very little actionable guidance. Even when gradient-boosted trees achieve strong predictive separation on structured clinical records, doctors need to verify whether a high-risk flag stems from meaningful medical history rather than noisy encoding artifacts.',
      },
      {
        heading: 'Serving Local SHAP Attributions Beside Predictions',
        body: 'Unlike global feature importance—which averages across an entire training set—SHAP TreeExplainer computes exact additive contributions for each individual patient record. Ayur-Ganit bundles the top positive and negative risk drivers directly into the FastAPI prediction payload.',
        code: {
          lang: 'python',
          content: `import shap
import pandas as pd

def predict_with_explanations(model, explainer: shap.TreeExplainer, row: pd.DataFrame) -> dict:
    risk_prob = float(model.predict_proba(row)[0, 1])
    shap_values = explainer.shap_values(row)[0]

    contributions = sorted(
        zip(row.columns, shap_values),
        key=lambda item: abs(item[1]),
        reverse=True,
    )
    top_drivers = [
        {"feature": name, "impact": round(float(val), 4)}
        for name, val in contributions[:5]
    ]
    return {"readmission_risk": round(risk_prob, 4), "top_drivers": top_drivers}`,
        },
      },
      {
        heading: 'Operational Takeaways',
        body: 'Returning structured feature attributions alongside predictions makes model outputs inspectable during clinician review and helps engineering teams catch spurious feature correlations early.',
      },
    ],
  },
  {
    id: 'post_asyncio_fastapi',
    slug: 'non-blocking-ml-inference-asyncio-fastapi',
    title: 'Non-Blocking ML Inference APIs: AsyncIO Patterns for High-Concurrency FastAPI Services',
    track: 'backend',
    tags: ['FastAPI', 'AsyncIO', 'Python', 'Anomaly Detection', 'Backend'],
    date: '2026',
    readingTime: '5 min read',
    relatedProjectSlug: 'chhal-bhedak',
    summary:
      'Avoiding event-loop stalls in Python FastAPI services by separating async I/O orchestration from synchronous anomaly scoring in high-load transaction pipelines.',
    sections: [
      {
        heading: 'The Hidden Trap: Async Def Calling Blocking Work',
        body: 'Declaring an endpoint with `async def` in FastAPI does not magically make synchronous CPU work or blocking database drivers non-blocking. Running heavy scoring or blocking I/O directly inside the main event loop stalls every other concurrent transaction waiting on the same worker.',
      },
      {
        heading: 'Offloading Compute While Keeping I/O Concurrent',
        body: 'In Chhal-Bhedak, async endpoints handle concurrent transaction ingestion, schema validation, and parallel enrichment via `asyncio.gather`, while CPU-bound anomaly scoring is dispatched cleanly via `asyncio.to_thread` so the event loop remains responsive.',
        code: {
          lang: 'python',
          content: `import asyncio
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class TransactionPayload(BaseModel):
    tx_id: str
    amount: float
    channel: str

def run_anomaly_model(tx: TransactionPayload) -> dict:
    # Synchronous ML anomaly scoring isolated off the event loop
    flagged = tx.amount <= 0 or score_transaction(tx) > 0.5
    return {"tx_id": tx.tx_id, "flagged": flagged}

@app.post("/v1/transactions/score")
async def score_endpoint(payload: TransactionPayload):
    result = await asyncio.to_thread(run_anomaly_model, payload)
    await persist_audit_async(result)
    return result`,
        },
      },
      {
        heading: 'Clean Contracts Under Load',
        body: 'Combining Pydantic input validation, non-blocking I/O awaits, and offloaded model inference prevents head-of-line blocking across concurrent transaction requests without complicating client REST contracts.',
      },
    ],
  },
];

__exports.DEFAULT_ARTICLES = DEFAULT_ARTICLES;
  },
  'src/utils/sanitize.js': function(__exports, __require) {
/**
 * Security, sanitization, string normalization, and cryptographic helpers.
 * Zero external dependencies. Safe in both browser and Node.js ESM.
 */

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '`': '&#96;',
};

const SAFE_DATA_IMAGE_REGEX = /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i;
const SAFE_MAILTO_REGEX = /^mailto:[^\s@<>?#]+@[^\s@<>?#]+\.[^\s@<>?#]+(?:\?[^\r\n]*)?$/i;

/**
 * Escapes HTML metacharacters to prevent DOM/attribute XSS.
 * @param {unknown} value
 * @returns {string}
 */
function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"'`]/g, (ch) => HTML_ESCAPE_MAP[ch]);
}

/**
 * Trims a string and returns '' if empty or whitespace-only.
 * @param {unknown} value
 * @returns {string}
 */
function trimNonEmpty(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : '';
}

/**
 * Produces a URL-safe kebab-case slug.
 * @param {unknown} value
 * @returns {string}
 */
function slugify(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Validates and sanitizes URLs against strict scheme allowlists.
 * Rejects javascript:, vbscript:, data:text/html, data:image/svg+xml,
 * control characters, and malformed URLs.
 *
 * @param {unknown} rawUrl
 * @param {{ allowMailto?: boolean, allowDataImage?: boolean, allowRelative?: boolean }} [options]
 * @returns {string}
 */
function sanitizeUrl(rawUrl, options = {}) {
  const { allowMailto = false, allowDataImage = false, allowRelative = false } = options;
  if (typeof rawUrl !== 'string') return '';

  // Reject any ASCII control characters (prevents obfuscated "java\nscript:" tricks)
  if (/[\u0000-\u001F\u007F]/.test(rawUrl)) return '';

  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  const lower = trimmed.toLowerCase();

  // Explicit dangerous scheme rejection
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('vbscript:') ||
    lower.startsWith('data:text/') ||
    lower.startsWith('data:application/') ||
    lower.startsWith('data:image/svg+xml')
  ) {
    return '';
  }

  // Safe raster data:image URIs (only when explicitly allowed)
  if (lower.startsWith('data:')) {
    if (!allowDataImage) return '';
    return SAFE_DATA_IMAGE_REGEX.test(trimmed) ? trimmed : '';
  }

  // Mailto links (only when explicitly allowed)
  if (lower.startsWith('mailto:')) {
    if (!allowMailto) return '';
    return SAFE_MAILTO_REGEX.test(trimmed) ? trimmed : '';
  }

  // Optional safe relative URLs (disallowing protocol-relative "//")
  if (
    allowRelative &&
    (trimmed.startsWith('./') ||
      trimmed.startsWith('../') ||
      (trimmed.startsWith('/') && !trimmed.startsWith('//')) ||
      trimmed.startsWith('?') ||
      trimmed.startsWith('#'))
  ) {
    return trimmed;
  }

  // Standard http / https URL validation
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
    return '';
  } catch {
    return '';
  }
}

/**
 * Pure-JS SHA-256 fallback for insecure browser contexts where crypto.subtle is unavailable.
 * @param {string} message
 * @returns {string}
 */
function sha256FallbackHex(message) {
  const bytes = new TextEncoder().encode(message);
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];

  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(7, w[i - 15]) ^ rotr(18, w[i - 15]) ^ (w[i - 15] >>> 3);
      const s1 = rotr(17, w[i - 2]) ^ rotr(19, w[i - 2]) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i += 1) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  return H.map((val) => val.toString(16).padStart(8, '0')).join('');
}

/**
 * Computes lowercase hexadecimal SHA-256 digest of input text.
 * Uses Web Crypto `crypto.subtle.digest` with a pure-JS fallback.
 * @param {string} input
 * @returns {Promise<string>}
 */
async function sha256Hex(input) {
  const normalized = String(input ?? '');
  if (globalThis.crypto && globalThis.crypto.subtle && typeof globalThis.crypto.subtle.digest === 'function') {
    const encoded = new TextEncoder().encode(normalized);
    const buffer = await globalThis.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }
  return sha256FallbackHex(normalized);
}

__exports.escapeHtml = escapeHtml;
__exports.trimNonEmpty = trimNonEmpty;
__exports.slugify = slugify;
__exports.sanitizeUrl = sanitizeUrl;
__exports.sha256Hex = sha256Hex;
  },
  'src/state/store.js': function(__exports, __require) {
const { DEFAULT_PROFILE } = __require('src/data/profile.js');
const { DEFAULT_PROJECTS } = __require('src/data/projects.js');
const { DEFAULT_ARTICLES } = __require('src/data/articles.js');
const { sanitizeUrl, sha256Hex, slugify, trimNonEmpty } = __require('src/utils/sanitize.js');

const STORAGE_KEYS = {
  PROFILE: 'vrittant_profile_v2',
  PROJECTS: 'vrittant_projects_v2',
  ARTICLES: 'vrittant_articles_v2',
  MESSAGES: 'vrittant_messages_v2',
  BOOKMARKS: 'vrittant_bookmarks_v2',
  THEME: 'vrittant_theme_v2',
  API_URL: 'vrittant_api_url_v2',
  STUDIO_HASH: 'vrittant_studio_hash_v2',
};

// Precomputed SHA-256 digest of initial studio passcode (changeable inside Author Studio).
const DEFAULT_STUDIO_HASH =
  '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4';

const HARDENED_BACKEND_SNIPPET = `// server.js — Hardened Express + Nodemailer Contact Endpoint
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';

const app = express();
const ALLOWED_ORIGIN = process.env.PORTFOLIO_ORIGIN || 'https://your-portfolio.example.com';

app.use(cors({ origin: ALLOWED_ORIGIN, methods: ['POST'], allowedHeaders: ['Content-Type'] }));
app.use(express.json({ limit: '16kb' }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' },
});

const EMAIL_RE = /^[^\\s@<>]+@[^\\s@<>]+\\.[^\\s@<>]+$/;
const stripHeaderBreaks = (val) => String(val || '').replace(/[\\r\\n]+/g, ' ').trim();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_APP_PASSWORD },
});

app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, subject, message, website } = req.body || {};
  if (website) return res.status(200).json({ ok: true }); // Honeypot

  const cleanName = stripHeaderBreaks(name).slice(0, 120);
  const cleanEmail = stripHeaderBreaks(email).slice(0, 160);
  const cleanSubject = stripHeaderBreaks(subject).slice(0, 180);
  const cleanMessage = String(message || '').trim().slice(0, 4000);

  if (!cleanName || !EMAIL_RE.test(cleanEmail) || !cleanSubject || !cleanMessage) {
    return res.status(400).json({ error: 'All fields are required with a valid email.' });
  }

  try {
    await transporter.sendMail({
      from: \`"Vrittant Portfolio" <\${process.env.SMTP_USER}>\`,
      to: process.env.SMTP_USER,
      replyTo: cleanEmail,
      subject: \`[Vrittant Contact] \${cleanSubject}\`,
      text: \`From: \${cleanName} <\${cleanEmail}>\\n\\n\${cleanMessage}\`,
    });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ error: 'Unable to send message right now.' });
  }
});

app.listen(process.env.PORT || 5000);`;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

/**
 * Safely parses JSON without throwing on corrupted inputs.
 * @template T
 * @param {string | null | undefined} raw
 * @param {T} fallback
 * @returns {T}
 */
function safeJsonParse(raw, fallback) {
  if (typeof raw !== 'string' || !raw.trim()) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch {
    return fallback;
  }
}

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => {
      map.set(k, String(v));
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

function resolveStorage(storage) {
  if (storage && typeof storage.getItem === 'function' && typeof storage.setItem === 'function') {
    return storage;
  }
  try {
    if (typeof globalThis.localStorage !== 'undefined') {
      return globalThis.localStorage;
    }
  } catch {
    // Restricted storage access falls back to memory
  }
  return createMemoryStorage();
}

function safeRead(storage, key) {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function safeRemove(storage, key) {
  try {
    storage.removeItem(key);
    return { ok: true };
  } catch {
    return { ok: false, error: 'Unable to remove from browser storage.' };
  }
}

function safeWrite(storage, key, value) {
  try {
    storage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err?.name === 'QuotaExceededError' ? 'Storage quota exceeded.' : 'Unable to save to browser storage.',
    };
  }
}

const TRACK_ALIASES = {
  'full-stack': 'full-stack',
  fullstack: 'full-stack',
  'full stack': 'full-stack',
  'ml-ai': 'ml-ai',
  'ml & ai': 'ml-ai',
  'ml/ai': 'ml-ai',
  'ai/ml': 'ml-ai',
  'mlops-data': 'mlops-data',
  'data & mlops': 'mlops-data',
  'data-mlops': 'mlops-data',
  mlops: 'mlops-data',
  backend: 'backend',
  'backend systems': 'backend',
  'backend-systems': 'backend',
};

function normalizeTrack(rawTrack, fallback = 'full-stack') {
  const key = trimNonEmpty(rawTrack).toLowerCase();
  return TRACK_ALIASES[key] || fallback;
}

function normalizeProfile(raw) {
  const base = clone(DEFAULT_PROFILE);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;

  const normalizedSkills = Array.isArray(raw.skillsByCategory)
    ? raw.skillsByCategory
        .filter((grp) => grp && typeof grp === 'object' && !Array.isArray(grp) && trimNonEmpty(grp.group))
        .map((grp, i) => ({
          id: trimNonEmpty(grp.id) || `group_${i}`,
          group: trimNonEmpty(grp.group),
          items: Array.isArray(grp.items)
            ? grp.items.map((item) => trimNonEmpty(item)).filter(Boolean)
            : [],
        }))
    : [];

  const normalizedEducation = Array.isArray(raw.education)
    ? raw.education
        .filter((edu) => edu && typeof edu === 'object' && !Array.isArray(edu))
        .map((edu) => {
          const degree = trimNonEmpty(edu.degree);
          const institution = trimNonEmpty(edu.institution);
          if (!degree && !institution) return null;
          return {
            degree: degree || 'Degree',
            institution: institution || '',
            period: trimNonEmpty(edu.period) || '',
            score: trimNonEmpty(edu.score) || '',
            details: trimNonEmpty(edu.details) || '',
          };
        })
        .filter(Boolean)
    : [];

  const normalizedLeadership = Array.isArray(raw.leadership)
    ? raw.leadership
        .filter((item) => item && typeof item === 'object' && !Array.isArray(item))
        .map((item) => {
          const title = trimNonEmpty(item.title);
          if (!title) return null;
          return {
            title,
            period: trimNonEmpty(item.period) || '',
            summary: trimNonEmpty(item.summary) || '',
          };
        })
        .filter(Boolean)
    : [];

  const normalizedCerts = Array.isArray(raw.certifications)
    ? raw.certifications
        .filter((cert) => cert && typeof cert === 'object' && !Array.isArray(cert))
        .map((cert) => {
          const title = trimNonEmpty(cert.title);
          if (!title) return null;
          return {
            title,
            issuer: trimNonEmpty(cert.issuer) || '',
          };
        })
        .filter(Boolean)
    : [];

  return {
    ...base,
    name: trimNonEmpty(raw.name) || base.name,
    initials: trimNonEmpty(raw.initials) || base.initials,
    monogram: trimNonEmpty(raw.monogram) || base.monogram,
    role: trimNonEmpty(raw.role) || base.role,
    location: trimNonEmpty(raw.location) || base.location,
    availability: trimNonEmpty(raw.availability) || base.availability,
    email: trimNonEmpty(raw.email) || base.email,
    phone: trimNonEmpty(raw.phone) || base.phone,
    github: sanitizeUrl(raw.github),
    linkedin: sanitizeUrl(raw.linkedin),
    avatar: sanitizeUrl(raw.avatar, { allowDataImage: true }),
    bio: trimNonEmpty(raw.bio) || base.bio,
    extendedBio: trimNonEmpty(raw.extendedBio) || base.extendedBio,
    skillsByCategory: normalizedSkills.length > 0 ? normalizedSkills : base.skillsByCategory,
    education: normalizedEducation.length > 0 ? normalizedEducation : base.education,
    leadership: normalizedLeadership.length > 0 ? normalizedLeadership : base.leadership,
    certifications: normalizedCerts.length > 0 ? normalizedCerts : base.certifications,
  };
}

function normalizeProject(raw, index = 0) {
  if (!raw || typeof raw !== 'object') return null;
  const title = trimNonEmpty(raw.title);
  if (!title) return null;

  const slug = slugify(raw.slug || title) || `project-${index + 1}`;
  const cs = raw.caseStudy && typeof raw.caseStudy === 'object' ? raw.caseStudy : {};
  const arch = raw.architecture && typeof raw.architecture === 'object' ? raw.architecture : {};

  return {
    id: trimNonEmpty(raw.id) || `proj_${slug}`,
    slug,
    title,
    track: normalizeTrack(raw.track, 'full-stack'),
    tags: Array.isArray(raw.tags)
      ? raw.tags.map((t) => trimNonEmpty(t)).filter(Boolean)
      : [],
    date: trimNonEmpty(raw.date) || '2026',
    readingTime: trimNonEmpty(raw.readingTime) || '4 min read',
    summary: trimNonEmpty(raw.summary) || 'Engineering case study on Vrittant.',
    techStack: Array.isArray(raw.techStack)
      ? raw.techStack.map((t) => trimNonEmpty(t)).filter(Boolean)
      : [],
    githubUrl: sanitizeUrl(raw.githubUrl),
    liveUrl: sanitizeUrl(raw.liveUrl),
    bannerTheme: trimNonEmpty(raw.bannerTheme) || 'cobalt',
    architecture: {
      nodes: Array.isArray(arch.nodes)
        ? arch.nodes
            .filter((n) => n && typeof n === 'object' && trimNonEmpty(n.label))
            .map((n, idx) => ({
              id: trimNonEmpty(n.id) || `node_${idx}`,
              label: trimNonEmpty(n.label),
              role: trimNonEmpty(n.role) || '',
              protocol: trimNonEmpty(n.protocol) || 'REST',
            }))
        : [],
      edges: Array.isArray(arch.edges)
        ? arch.edges.filter((e) => Array.isArray(e) && e.length === 2)
        : [],
    },
    caseStudy: {
      problem: trimNonEmpty(cs.problem) || '',
      approach: trimNonEmpty(cs.approach) || '',
      decisions: Array.isArray(cs.decisions)
        ? cs.decisions
            .filter((d) => d && typeof d === 'object' && trimNonEmpty(d.decision))
            .map((d) => ({
              decision: trimNonEmpty(d.decision),
              chosen: trimNonEmpty(d.chosen) || '',
              rejected: trimNonEmpty(d.rejected) || '',
            }))
        : [],
      challenges: trimNonEmpty(cs.challenges) || '',
      outcomes: trimNonEmpty(cs.outcomes) || '',
      limitations: trimNonEmpty(cs.limitations) || '',
    },
    relatedPosts: Array.isArray(raw.relatedPosts)
      ? raw.relatedPosts.map((p) => trimNonEmpty(p)).filter(Boolean)
      : [],
  };
}

function normalizeArticle(raw, index = 0) {
  if (!raw || typeof raw !== 'object') return null;
  const title = trimNonEmpty(raw.title);
  if (!title) return null;

  const slug = slugify(raw.slug || title) || `post-${index + 1}`;
  return {
    id: trimNonEmpty(raw.id) || `post_${slug}`,
    slug,
    title,
    track: normalizeTrack(raw.track, 'ml-ai'),
    tags: Array.isArray(raw.tags)
      ? raw.tags.map((t) => trimNonEmpty(t)).filter(Boolean)
      : [],
    date: trimNonEmpty(raw.date) || '2026',
    readingTime: trimNonEmpty(raw.readingTime) || '5 min read',
    relatedProjectSlug: slugify(raw.relatedProjectSlug || ''),
    summary: trimNonEmpty(raw.summary) || '',
    sections: Array.isArray(raw.sections)
      ? raw.sections
          .filter((s) => s && typeof s === 'object' && (trimNonEmpty(s.heading) || trimNonEmpty(s.body)))
          .map((s) => ({
            heading: trimNonEmpty(s.heading),
            body: trimNonEmpty(s.body),
            ...(s.code && typeof s.code === 'object' && trimNonEmpty(s.code.content)
              ? {
                  code: {
                    lang: trimNonEmpty(s.code.lang) || 'python',
                    content: String(s.code.content),
                  },
                }
              : {}),
          }))
      : [],
  };
}

function normalizeMessage(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const name = trimNonEmpty(raw.name);
  const email = trimNonEmpty(raw.email);
  const message = trimNonEmpty(raw.message);
  if (!name || !email || !message) return null;

  return {
    id: trimNonEmpty(raw.id) || `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name,
    email,
    subject: trimNonEmpty(raw.subject) || 'Portfolio Inquiry',
    message,
    date: trimNonEmpty(raw.date) || new Date().toISOString(),
    read: Boolean(raw.read),
  };
}

function createStore(providedStorage) {
  const storage = resolveStorage(providedStorage);
  const listeners = new Set();

  function loadProjects() {
    const parsed = safeJsonParse(safeRead(storage, STORAGE_KEYS.PROJECTS), null);
    if (!Array.isArray(parsed)) {
      return clone(DEFAULT_PROJECTS);
    }
    if (parsed.length === 0) {
      return [];
    }
    const normalized = parsed.map((item, idx) => normalizeProject(item, idx)).filter(Boolean);
    return normalized.length > 0 ? normalized : clone(DEFAULT_PROJECTS);
  }

  function loadArticles() {
    const parsed = safeJsonParse(safeRead(storage, STORAGE_KEYS.ARTICLES), null);
    if (!Array.isArray(parsed)) {
      return clone(DEFAULT_ARTICLES);
    }
    if (parsed.length === 0) {
      return [];
    }
    const normalized = parsed.map((item, idx) => normalizeArticle(item, idx)).filter(Boolean);
    return normalized.length > 0 ? normalized : clone(DEFAULT_ARTICLES);
  }

  function loadMessages() {
    const parsed = safeJsonParse(safeRead(storage, STORAGE_KEYS.MESSAGES), []);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeMessage).filter(Boolean);
  }

  function loadBookmarks() {
    const parsed = safeJsonParse(safeRead(storage, STORAGE_KEYS.BOOKMARKS), []);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((s) => typeof s === 'string')
      .map((s) => slugify(s))
      .filter(Boolean);
  }

  const state = {
    profile: normalizeProfile(safeJsonParse(safeRead(storage, STORAGE_KEYS.PROFILE), null)),
    projects: loadProjects(),
    articles: loadArticles(),
    messages: loadMessages(),
    bookmarks: loadBookmarks(),
    backendApiUrl: sanitizeUrl(safeRead(storage, STORAGE_KEYS.API_URL) || ''),
    studioHash: trimNonEmpty(safeRead(storage, STORAGE_KEYS.STUDIO_HASH)) || DEFAULT_STUDIO_HASH,
    filters: {
      track: 'all',
      contentType: 'all', // 'all' | 'projects' | 'articles'
      searchQuery: '',
      activeTag: '',
    },
  };

  function notify() {
    for (const listener of listeners) {
      listener(state);
    }
  }

  function matchesSearchAndTag(item, extraFields = []) {
    const tagFilter = trimNonEmpty(state.filters.activeTag).toLowerCase();
    if (tagFilter) {
      const haystackTags = [
        ...(item.tags || []),
        ...(item.techStack || []),
      ].map((t) => String(t).toLowerCase());
      if (!haystackTags.some((t) => t === tagFilter || t.includes(tagFilter))) {
        return false;
      }
    }

    const q = trimNonEmpty(state.filters.searchQuery).toLowerCase();
    if (!q) return true;

    const searchCorpus = [
      item.title,
      item.summary,
      item.track,
      ...(item.tags || []),
      ...(item.techStack || []),
      ...extraFields,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return searchCorpus.includes(q);
  }

  return {
    getState() {
      return state;
    },

    subscribe(listener) {
      if (typeof listener !== 'function') return () => {};
      listeners.add(listener);
      return () => listeners.delete(listener);
    },

    setTrack(track) {
      const validTracks = ['all', 'full-stack', 'ml-ai', 'mlops-data', 'backend', 'blog'];
      const nextTrack = validTracks.includes(track) ? track : 'all';
      const prevTrack = state.filters.track;
      state.filters.track = nextTrack;
      if (nextTrack === 'blog') {
        state.filters.contentType = 'articles';
      } else if (prevTrack === 'blog' || state.filters.contentType === 'articles') {
        state.filters.contentType = 'all';
      }
      notify();
    },

    setContentType(contentType) {
      const valid = ['all', 'projects', 'articles'];
      state.filters.contentType = valid.includes(contentType) ? contentType : 'all';
      notify();
    },

    setSearchQuery(query) {
      state.filters.searchQuery = String(query ?? '');
      notify();
    },

    setActiveTag(tag) {
      const clean = trimNonEmpty(tag);
      state.filters.activeTag =
        state.filters.activeTag.toLowerCase() === clean.toLowerCase() ? '' : clean;
      notify();
    },

    resetFilters() {
      state.filters.track = 'all';
      state.filters.contentType = 'all';
      state.filters.searchQuery = '';
      state.filters.activeTag = '';
      notify();
    },

    getFilteredProjects() {
      if (state.filters.contentType === 'articles' || state.filters.track === 'blog') {
        return [];
      }
      return state.projects.filter((project) => {
        if (state.filters.track !== 'all' && project.track !== state.filters.track) {
          return false;
        }
        return matchesSearchAndTag(project, [
          project.caseStudy?.problem,
          project.caseStudy?.approach,
          project.caseStudy?.outcomes,
        ]);
      });
    },

    getFilteredArticles() {
      if (state.filters.contentType === 'projects') {
        return [];
      }
      return state.articles.filter((article) => {
        if (
          state.filters.track !== 'all' &&
          state.filters.track !== 'blog' &&
          article.track !== state.filters.track
        ) {
          return false;
        }
        return matchesSearchAndTag(article, [article.relatedProjectSlug]);
      });
    },

    getProjectBySlug(slug) {
      const target = slugify(slug);
      return state.projects.find((p) => p.slug === target || p.id === slug) || null;
    },

    getArticleBySlug(slug) {
      const target = slugify(slug);
      return state.articles.find((a) => a.slug === target || a.id === slug) || null;
    },

    isBookmarked(slug) {
      return state.bookmarks.includes(slugify(slug));
    },

    toggleBookmark(slug) {
      const cleanSlug = slugify(slug);
      if (!cleanSlug) return false;
      const exists = state.bookmarks.includes(cleanSlug);
      const next = exists
        ? state.bookmarks.filter((item) => item !== cleanSlug)
        : [...state.bookmarks, cleanSlug];

      const writeRes = safeWrite(storage, STORAGE_KEYS.BOOKMARKS, next);
      if (!writeRes.ok) return false;
      state.bookmarks = next;
      notify();
      return !exists;
    },

    updateProfile(patch) {
      const candidate = normalizeProfile({ ...state.profile, ...(patch || {}) });
      const writeRes = safeWrite(storage, STORAGE_KEYS.PROFILE, candidate);
      if (!writeRes.ok) return writeRes;
      state.profile = candidate;
      notify();
      return { ok: true, profile: candidate };
    },

    upsertProject(rawProject) {
      const normalized = normalizeProject(rawProject, state.projects.length);
      if (!normalized) return { ok: false, error: 'Project title is required.' };

      const idx = state.projects.findIndex(
        (p) => p.id === normalized.id || p.slug === normalized.slug
      );
      const next = [...state.projects];
      if (idx >= 0) {
        next[idx] = normalized;
      } else {
        next.unshift(normalized);
      }

      const writeRes = safeWrite(storage, STORAGE_KEYS.PROJECTS, next);
      if (!writeRes.ok) return writeRes;
      state.projects = next;
      notify();
      return { ok: true, project: normalized };
    },

    deleteProject(slugOrId) {
      const next = state.projects.filter((p) => p.slug !== slugOrId && p.id !== slugOrId);
      if (next.length === state.projects.length) {
        return { ok: false, error: 'Project not found.' };
      }
      const writeRes = safeWrite(storage, STORAGE_KEYS.PROJECTS, next);
      if (!writeRes.ok) return writeRes;
      state.projects = next;
      notify();
      return { ok: true };
    },

    upsertArticle(rawArticle) {
      const normalized = normalizeArticle(rawArticle, state.articles.length);
      if (!normalized) return { ok: false, error: 'Article title is required.' };

      const idx = state.articles.findIndex(
        (a) => a.id === normalized.id || a.slug === normalized.slug
      );
      const next = [...state.articles];
      if (idx >= 0) {
        next[idx] = normalized;
      } else {
        next.unshift(normalized);
      }

      const writeRes = safeWrite(storage, STORAGE_KEYS.ARTICLES, next);
      if (!writeRes.ok) return writeRes;
      state.articles = next;
      notify();
      return { ok: true, article: normalized };
    },

    deleteArticle(slugOrId) {
      const next = state.articles.filter((a) => a.slug !== slugOrId && a.id !== slugOrId);
      if (next.length === state.articles.length) {
        return { ok: false, error: 'Article not found.' };
      }
      const writeRes = safeWrite(storage, STORAGE_KEYS.ARTICLES, next);
      if (!writeRes.ok) return writeRes;
      state.articles = next;
      notify();
      return { ok: true };
    },

    addMessage(rawMsg) {
      const normalized = normalizeMessage(rawMsg);
      if (!normalized) {
        return { ok: false, error: 'Name, email, and message cannot be empty.' };
      }
      const next = [normalized, ...state.messages];
      const writeRes = safeWrite(storage, STORAGE_KEYS.MESSAGES, next);
      if (!writeRes.ok) return writeRes;
      state.messages = next;
      notify();
      return { ok: true, message: normalized };
    },

    markMessageRead(id, read = true) {
      const next = state.messages.map((m) => (m.id === id ? { ...m, read: Boolean(read) } : m));
      const writeRes = safeWrite(storage, STORAGE_KEYS.MESSAGES, next);
      if (!writeRes.ok) return writeRes;
      state.messages = next;
      notify();
      return { ok: true };
    },

    deleteMessage(id) {
      const next = state.messages.filter((m) => m.id !== id);
      const writeRes = safeWrite(storage, STORAGE_KEYS.MESSAGES, next);
      if (!writeRes.ok) return writeRes;
      state.messages = next;
      notify();
      return { ok: true };
    },

    clearMessages() {
      const writeRes = safeWrite(storage, STORAGE_KEYS.MESSAGES, []);
      if (!writeRes.ok) return writeRes;
      state.messages = [];
      notify();
      return { ok: true };
    },

    setBackendApiUrl(rawUrl) {
      const trimmed = trimNonEmpty(rawUrl);
      if (!trimmed) {
        safeRemove(storage, STORAGE_KEYS.API_URL);
        state.backendApiUrl = '';
        notify();
        return { ok: true, url: '' };
      }
      const safe = sanitizeUrl(trimmed);
      if (!safe) {
        return { ok: false, error: 'Invalid backend URL. Use https:// or http://.' };
      }
      const writeRes = safeWrite(storage, STORAGE_KEYS.API_URL, safe);
      if (!writeRes.ok) return writeRes;
      state.backendApiUrl = safe;
      notify();
      return { ok: true, url: safe };
    },

    async verifyStudioPasscode(passcode) {
      const candidate = trimNonEmpty(passcode);
      if (!candidate) return false;
      const digest = await sha256Hex(candidate);
      return digest === state.studioHash;
    },

    async updateStudioPasscode(newPasscode) {
      const candidate = trimNonEmpty(newPasscode);
      if (candidate.length < 4) {
        return { ok: false, error: 'Passcode must be at least 4 characters.' };
      }
      const digest = await sha256Hex(candidate);
      const writeRes = safeWrite(storage, STORAGE_KEYS.STUDIO_HASH, digest);
      if (!writeRes.ok) return writeRes;
      state.studioHash = digest;
      return { ok: true };
    },

    exportPortfolioJson() {
      return JSON.stringify(
        {
          version: 2,
          exportedAt: new Date().toISOString(),
          profile: state.profile,
          projects: state.projects,
          articles: state.articles,
        },
        null,
        2
      );
    },

    importPortfolioJson(rawJson) {
      const parsed = safeJsonParse(rawJson, null);
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'Invalid portfolio JSON payload.' };
      }
      const nextProfile = parsed.profile ? normalizeProfile(parsed.profile) : state.profile;
      const nextProjects = Array.isArray(parsed.projects)
        ? parsed.projects.map((p, i) => normalizeProject(p, i)).filter(Boolean)
        : state.projects;
      const nextArticles = Array.isArray(parsed.articles)
        ? parsed.articles.map((a, i) => normalizeArticle(a, i)).filter(Boolean)
        : state.articles;

      if (nextProjects.length === 0) {
        return { ok: false, error: 'Imported JSON must contain at least one valid project.' };
      }

      const r1 = safeWrite(storage, STORAGE_KEYS.PROFILE, nextProfile);
      const r2 = safeWrite(storage, STORAGE_KEYS.PROJECTS, nextProjects);
      const r3 = safeWrite(storage, STORAGE_KEYS.ARTICLES, nextArticles);
      if (!r1.ok || !r2.ok || !r3.ok) {
        return { ok: false, error: r1.error || r2.error || r3.error };
      }

      state.profile = nextProfile;
      state.projects = nextProjects;
      state.articles = nextArticles;
      notify();
      return { ok: true };
    },

    resetToDefaults() {
      safeRemove(storage, STORAGE_KEYS.PROFILE);
      safeRemove(storage, STORAGE_KEYS.PROJECTS);
      safeRemove(storage, STORAGE_KEYS.ARTICLES);
      safeRemove(storage, STORAGE_KEYS.BOOKMARKS);
      state.profile = clone(DEFAULT_PROFILE);
      state.projects = clone(DEFAULT_PROJECTS);
      state.articles = clone(DEFAULT_ARTICLES);
      state.bookmarks = [];
      notify();
      return { ok: true };
    },
  };
}

__exports.STORAGE_KEYS = STORAGE_KEYS;
__exports.DEFAULT_STUDIO_HASH = DEFAULT_STUDIO_HASH;
__exports.HARDENED_BACKEND_SNIPPET = HARDENED_BACKEND_SNIPPET;
__exports.safeJsonParse = safeJsonParse;
__exports.normalizeTrack = normalizeTrack;
__exports.normalizeProfile = normalizeProfile;
__exports.normalizeProject = normalizeProject;
__exports.normalizeArticle = normalizeArticle;
__exports.createStore = createStore;
  },
  'src/state/router.js': function(__exports, __require) {
const { slugify, trimNonEmpty } = __require('src/utils/sanitize.js');

const DEFAULT_TITLE = 'Vrittant (वृत्तान्त) — Anuj Shukla | Full-Stack & ML Engineer';

const VALID_TRACKS = new Set(['all', 'full-stack', 'ml-ai', 'mlops-data', 'backend', 'blog']);

let lastLocationSnapshot = null;

function snapshotLocation(loc) {
  return {
    pathname: String(loc?.pathname || '/'),
    search: String(loc?.search || ''),
    hash: String(loc?.hash || ''),
  };
}

function parseSnapshotFromUrl(rawUrl) {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl, 'http://localhost');
    return {
      pathname: parsed.pathname || '/',
      search: parsed.search || '',
      hash: parsed.hash || '',
    };
  } catch {
    return null;
  }
}

function isRouteHash(hash) {
  const clean = String(hash || '').replace(/^#/, '');
  if (!clean) return false;
  if (clean === 'studio') return true;
  if (clean.startsWith('project/') && Boolean(slugify(clean.slice('project/'.length)))) return true;
  if (clean.startsWith('post/') && Boolean(slugify(clean.slice('post/'.length)))) return true;
  if (clean.startsWith('track/')) {
    const hashTrack = trimNonEmpty(clean.slice('track/'.length)).toLowerCase();
    return VALID_TRACKS.has(hashTrack);
  }
  return false;
}

function isInPageAnchorHash(hash) {
  const clean = String(hash || '').replace(/^#/, '');
  return Boolean(clean) && !isRouteHash(clean);
}

/**
 * Parses query params (?project=, ?post=, ?track=, ?studio=1) and hash routes (#project/, #post/).
 * @param {{ search?: string, hash?: string }} [locationLike]
 * @returns {{ type: 'project' | 'post' | 'track' | 'home', slug: string, track: string, studio: boolean }}
 */
function parseRoute(locationLike = globalThis.window?.location) {
  const loc = locationLike || { search: '', hash: '' };
  const params = new URLSearchParams(loc.search || '');
  const hash = String(loc.hash || '').replace(/^#/, '');

  const studioParam = trimNonEmpty(params.get('studio') || params.get('admin') || '').toLowerCase();
  const studio = studioParam === '1' || studioParam === 'true' || hash === 'studio';

  const queryProject = slugify(params.get('project') || '');
  if (queryProject) {
    return { type: 'project', slug: queryProject, track: 'all', studio };
  }

  const queryPost = slugify(params.get('post') || '');
  if (queryPost) {
    return { type: 'post', slug: queryPost, track: 'all', studio };
  }

  const queryTrack = trimNonEmpty(params.get('track') || '').toLowerCase();
  if (queryTrack && VALID_TRACKS.has(queryTrack)) {
    return { type: 'track', slug: '', track: queryTrack, studio };
  }

  if (hash.startsWith('project/')) {
    const hashProject = slugify(hash.slice('project/'.length));
    if (hashProject) {
      return { type: 'project', slug: hashProject, track: 'all', studio };
    }
  }

  if (hash.startsWith('post/')) {
    const hashPost = slugify(hash.slice('post/'.length));
    if (hashPost) {
      return { type: 'post', slug: hashPost, track: 'all', studio };
    }
  }

  if (hash.startsWith('track/')) {
    const hashTrack = trimNonEmpty(hash.slice('track/'.length)).toLowerCase();
    if (VALID_TRACKS.has(hashTrack)) {
      return { type: 'track', slug: '', track: hashTrack, studio };
    }
  }

  return { type: 'home', slug: '', track: 'all', studio };
}

function updateBrowserUrl(queryString, hashFallback, { replace = false } = {}) {
  if (typeof globalThis.window === 'undefined' || !globalThis.window.location) return;

  const { pathname, protocol } = globalThis.window.location;
  const targetUrl = queryString ? `${pathname || '/'}?${queryString}` : pathname || '/';

  try {
    if (protocol !== 'file:' && globalThis.window.history) {
      const fn = replace ? 'replaceState' : 'pushState';
      globalThis.window.history[fn]({ url: targetUrl }, '', targetUrl);
      lastLocationSnapshot = snapshotLocation(globalThis.window.location);
      return;
    }
  } catch {
    // Fall back to hash routing in restricted contexts
  }

  globalThis.window.location.hash = hashFallback;
  lastLocationSnapshot = snapshotLocation(globalThis.window.location);
}

function navigateToProject(slug, options = {}) {
  const clean = slugify(slug);
  if (!clean) return;
  updateBrowserUrl(`project=${encodeURIComponent(clean)}`, `project/${clean}`, options);
}

function navigateToPost(slug, options = {}) {
  const clean = slugify(slug);
  if (!clean) return;
  updateBrowserUrl(`post=${encodeURIComponent(clean)}`, `post/${clean}`, options);
}

function navigateToTrack(track, options = {}) {
  const clean = trimNonEmpty(track).toLowerCase();
  if (!clean || clean === 'all' || !VALID_TRACKS.has(clean)) {
    clearRoute(options);
    return;
  }
  updateBrowserUrl(`track=${encodeURIComponent(clean)}`, `track/${clean}`, options);
}

function clearRoute(options = {}) {
  updateBrowserUrl('', '', options);
}

function replaceRoute(route = {}) {
  const track = trimNonEmpty(route.track || '').toLowerCase();
  if (track && track !== 'all' && VALID_TRACKS.has(track)) {
    navigateToTrack(track, { replace: true });
    return;
  }
  clearRoute({ replace: true });
}

function updateDocumentTitle(item, kind = 'home') {
  if (typeof globalThis.document === 'undefined') return;
  if (item && item.title) {
    const suffix = kind === 'post' ? 'Chronicle' : 'Case Study';
    globalThis.document.title = `${item.title} — ${suffix} | Vrittant (Anuj Shukla)`;
    return;
  }
  globalThis.document.title = DEFAULT_TITLE;
}

function initRouter(onRouteChange, win = globalThis.window) {
  if (typeof win === 'undefined' || !win || typeof onRouteChange !== 'function') {
    return () => {};
  }

  lastLocationSnapshot = snapshotLocation(win.location);

  const handler = (event) => {
    const current = snapshotLocation(win.location);
    const prev =
      (event?.type === 'hashchange' ? parseSnapshotFromUrl(event.oldURL) : null) ||
      lastLocationSnapshot ||
      current;

    lastLocationSnapshot = current;

    const sameBase = prev.pathname === current.pathname && prev.search === current.search;
    if (sameBase && !isRouteHash(prev.hash)) {
      if (isInPageAnchorHash(current.hash)) {
        return;
      }
      if (event?.type === 'hashchange' && !isRouteHash(current.hash)) {
        return;
      }
    }

    onRouteChange(parseRoute(win.location));
  };

  win.addEventListener('popstate', handler);
  win.addEventListener('hashchange', handler);

  return () => {
    win.removeEventListener('popstate', handler);
    win.removeEventListener('hashchange', handler);
  };
}

__exports.DEFAULT_TITLE = DEFAULT_TITLE;
__exports.isRouteHash = isRouteHash;
__exports.isInPageAnchorHash = isInPageAnchorHash;
__exports.parseRoute = parseRoute;
__exports.navigateToProject = navigateToProject;
__exports.navigateToPost = navigateToPost;
__exports.navigateToTrack = navigateToTrack;
__exports.clearRoute = clearRoute;
__exports.replaceRoute = replaceRoute;
__exports.updateDocumentTitle = updateDocumentTitle;
__exports.initRouter = initRouter;
  },
  'src/utils/share.js': function(__exports, __require) {
const { sanitizeUrl, trimNonEmpty } = __require('src/utils/sanitize.js');

/**
 * Builds a canonical shareable URL for a project case study, article, or root portfolio.
 * Works cleanly across https://, http://, and file:// origins.
 *
 * @param {{ type?: 'project' | 'post' | 'track', slug?: string, baseUrl?: string }} [options]
 * @returns {string}
 */
function buildShareUrl(options = {}) {
  const { type = 'project', slug = '', baseUrl } = options;
  let base = baseUrl;

  if (!base && typeof globalThis.window !== 'undefined' && globalThis.window.location) {
    const loc = globalThis.window.location;
    if (loc.origin && loc.origin !== 'null') {
      base = `${loc.origin}${loc.pathname || '/'}`;
    } else if (loc.href) {
      base = loc.href.split('?')[0].split('#')[0];
    }
  }

  if (!base) {
    base = 'https://vrittant.portfolio/';
  }

  const cleanBase = base.split('?')[0].split('#')[0];
  const cleanSlug = trimNonEmpty(slug);
  if (!cleanSlug) return cleanBase;

  const paramName = type === 'post' ? 'post' : type === 'track' ? 'track' : 'project';
  return `${cleanBase}?${paramName}=${encodeURIComponent(cleanSlug)}`;
}

/**
 * Copies text to clipboard using Clipboard API with textarea fallback.
 * @param {string} text
 * @returns {Promise<boolean>}
 */
async function copyTextToClipboard(text) {
  const value = String(text ?? '');
  if (!value) return false;

  if (typeof globalThis.navigator !== 'undefined' && globalThis.navigator.clipboard?.writeText) {
    try {
      await globalThis.navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fall through to DOM fallback
    }
  }

  if (typeof globalThis.document === 'undefined' || !globalThis.document.body) {
    return false;
  }

  const textarea = globalThis.document.createElement('textarea');
  textarea.value = value;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  textarea.style.pointerEvents = 'none';
  globalThis.document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = globalThis.document.execCommand('copy');
  } catch {
    copied = false;
  } finally {
    textarea.remove();
  }
  return copied;
}

/**
 * Triggers native Web Share API when supported.
 * @param {{ title: string, text?: string, url: string }} payload
 * @returns {Promise<{ ok: boolean, cancelled?: boolean, unsupported?: boolean }>}
 */
async function nativeShare(payload) {
  if (typeof globalThis.navigator === 'undefined' || typeof globalThis.navigator.share !== 'function') {
    return { ok: false, unsupported: true };
  }

  try {
    await globalThis.navigator.share({
      title: payload.title || 'Vrittant Engineering Case Study',
      text: payload.text || '',
      url: payload.url,
    });
    return { ok: true };
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return { ok: false, cancelled: true };
    }
    return { ok: false };
  }
}

/**
 * Builds social sharing intent URLs for LinkedIn, X, WhatsApp, and Email.
 * @param {{ title: string, summary?: string, url: string }} options
 * @returns {{ linkedin: string, x: string, whatsapp: string, email: string }}
 */
function resolveSafeShareUrl(url) {
  const sanitized = sanitizeUrl(url, { allowRelative: false });
  if (sanitized) return sanitized;
  const trimmed = trimNonEmpty(url);
  if (trimmed && !/[\u0000-\u001F\u007F]/.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'file:') {
        return parsed.href;
      }
    } catch {
      // Fall through to canonical default
    }
  }
  return 'https://vrittant.portfolio/';
}

function buildSocialShareUrls({ title, summary = '', url }) {
  const safeUrl = resolveSafeShareUrl(url);
  const headline = trimNonEmpty(title) || 'Vrittant Engineering Case Study';
  const snippet = trimNonEmpty(summary);
  const shareText = snippet ? `${headline} — ${snippet}` : headline;

  return {
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(safeUrl)}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(safeUrl)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${safeUrl}`)}`,
    email: `mailto:?subject=${encodeURIComponent(headline)}&body=${encodeURIComponent(`${shareText}\n\nRead case study: ${safeUrl}`)}`,
  };
}

/**
 * Exports a project case study into a clean Markdown brief.
 * @param {object} project
 * @param {string} [shareUrl]
 * @returns {string}
 */
function projectToMarkdown(project, shareUrl = '') {
  if (!project || typeof project !== 'object') return '';

  const lines = [
    `# ${project.title || 'Engineering Case Study'}`,
    '',
    `- **Track**: ${project.track || 'engineering'}`,
    `- **Tech Stack**: ${(project.techStack || []).join(', ') || 'N/A'}`,
  ];

  if (project.readingTime) lines.push(`- **Reading Time**: ${project.readingTime}`);
  if (shareUrl) lines.push(`- **Case Study Link**: ${shareUrl}`);
  if (project.githubUrl) lines.push(`- **Repository**: ${project.githubUrl}`);
  if (project.liveUrl) lines.push(`- **Live Demo**: ${project.liveUrl}`);

  lines.push('', '## Summary', project.summary || '');

  const cs = project.caseStudy || {};
  if (cs.problem) lines.push('', '## Problem Statement', cs.problem);
  if (cs.approach) lines.push('', '## Architecture & Approach', cs.approach);

  if (Array.isArray(cs.decisions) && cs.decisions.length > 0) {
    lines.push('', '## Key Engineering Decisions');
    for (const item of cs.decisions) {
      lines.push(`- **${item.decision}**: Chose *${item.chosen}* (over ${item.rejected})`);
    }
  }

  if (cs.challenges) lines.push('', '## Challenges & Trade-offs', cs.challenges);
  if (cs.outcomes) lines.push('', '## Verified Outcomes', cs.outcomes);
  if (cs.limitations) lines.push('', '## Limitations & Scope Notes', cs.limitations);

  return lines.join('\n').trim() + '\n';
}

__exports.buildShareUrl = buildShareUrl;
__exports.copyTextToClipboard = copyTextToClipboard;
__exports.nativeShare = nativeShare;
__exports.buildSocialShareUrls = buildSocialShareUrls;
__exports.projectToMarkdown = projectToMarkdown;
  },
  'src/utils/icons.js': function(__exports, __require) {
const { escapeHtml, sanitizeUrl } = __require('src/utils/sanitize.js');

const ICON_PATHS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M20.35 15.35A8.5 8.5 0 0 1 8.65 3.65a8.5 8.5 0 1 0 11.7 11.7Z"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11 4.93"/><path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07L13 19.07"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>',
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
  graduationCap: '<path d="M22 10v6M2 10l10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  externalLink: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  unlock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16Z"/>',
  filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  command: '<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  alertCircle: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
};

/**
 * Renders an inline SVG icon with zero external font dependencies.
 * @param {string} name
 * @param {{ size?: number, className?: string, label?: string }} [options]
 * @returns {string}
 */
function svgIcon(name, options = {}) {
  const { size = 18, className = '', label = '' } = options;
  const path = Object.hasOwn(ICON_PATHS, name) ? ICON_PATHS[name] : ICON_PATHS.code;
  const a11y = label
    ? `role="img" aria-label="${escapeHtml(label)}"`
    : 'aria-hidden="true"';
  const cls = className ? ` class="${escapeHtml(className)}"` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Number(size)}" height="${Number(size)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${cls} ${a11y}>${path}</svg>`;
}

/**
 * Renders the crisp inline SVG monogram avatar ("AS" / "वृ") with zero external URLs.
 * @param {{ initials?: string, monogram?: string, size?: number, className?: string }} [options]
 * @returns {string}
 */
function renderMonogramAvatarSvg(options = {}) {
  const {
    initials = 'AS',
    monogram = 'वृ',
    size = 88,
    className = 'avatar-svg',
  } = options;
  const safeInitials = escapeHtml(initials);
  const safeMonogram = escapeHtml(monogram);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Number(size)}" height="${Number(size)}" viewBox="0 0 96 96" class="${escapeHtml(className)}" role="img" aria-label="${safeInitials} monogram avatar">
  <defs>
    <linearGradient id="vrittantAvatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1E3A8A"/>
      <stop offset="55%" stop-color="#1D4ED8"/>
      <stop offset="100%" stop-color="#0F766E"/>
    </linearGradient>
  </defs>
  <rect width="96" height="96" rx="22" fill="url(#vrittantAvatarGrad)"/>
  <circle cx="76" cy="20" r="9" fill="#F59E0B" fill-opacity="0.9"/>
  <text x="48" y="54" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="32" font-weight="800" fill="#FFFFFF" letter-spacing="1">${safeInitials}</text>
  <text x="48" y="77" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#DBEAFE">${safeMonogram}</text>
</svg>`;
}

/**
 * Renders either a validated custom avatar image or the offline inline SVG monogram.
 * @param {{ name?: string, initials?: string, monogram?: string, avatar?: string }} profile
 * @param {{ size?: number, className?: string }} [options]
 * @returns {string}
 */
function renderAvatarHtml(profile = {}, options = {}) {
  const { size = 88, className = 'avatar-img' } = options;
  const safeUrl = sanitizeUrl(profile.avatar, { allowDataImage: true });
  if (safeUrl) {
    const alt = escapeHtml(profile.name || 'Anuj Shukla');
    return `<img src="${escapeHtml(safeUrl)}" alt="${alt}" width="${Number(size)}" height="${Number(size)}" class="${escapeHtml(className)}" />`;
  }
  return renderMonogramAvatarSvg({
    initials: profile.initials || 'AS',
    monogram: profile.monogram || 'वृ',
    size,
    className,
  });
}

__exports.svgIcon = svgIcon;
__exports.renderMonogramAvatarSvg = renderMonogramAvatarSvg;
__exports.renderAvatarHtml = renderAvatarHtml;
  },
  'src/components/Header.js': function(__exports, __require) {
const { svgIcon } = __require('src/utils/icons.js');

function syncThemeButton() {
  const btn = document.getElementById('themeToggleBtn');
  const icon = document.getElementById('themeToggleIcon');
  const isDark = document.documentElement.classList.contains('dark');
  if (btn) btn.setAttribute('aria-pressed', String(isDark));
  if (icon) icon.innerHTML = svgIcon(isDark ? 'sun' : 'moon', { size: 18 });
}

function toggleTheme() {
  const nextDark = !document.documentElement.classList.contains('dark');
  document.documentElement.classList.toggle('dark', nextDark);
  try {
    localStorage.setItem('vrittant_theme_v2', nextDark ? 'dark' : 'light');
  } catch {
    // Ignore storage failures
  }
  syncThemeButton();
}

function syncSearchInputs(value) {
  const clean = String(value ?? '');
  for (const id of ['navSearchInput', 'mobileSearchInput']) {
    const input = document.getElementById(id);
    if (input && input.value !== clean) input.value = clean;
  }
  document.querySelectorAll('[data-action="clear-search"]').forEach((btn) => {
    btn.hidden = clean.length === 0;
  });
}

function initHeader(store) {
  syncThemeButton();
  syncSearchInputs(store.getState().filters.searchQuery);

  for (const id of ['navSearchInput', 'mobileSearchInput']) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', (e) => {
        const val = e.target.value;
        syncSearchInputs(val);
        store.setSearchQuery(val);
      });
    }
  }

  document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);
}

__exports.syncThemeButton = syncThemeButton;
__exports.toggleTheme = toggleTheme;
__exports.syncSearchInputs = syncSearchInputs;
__exports.initHeader = initHeader;
  },
  'src/components/HeroAndSidebar.js': function(__exports, __require) {
const { escapeHtml, sanitizeUrl, trimNonEmpty } = __require('src/utils/sanitize.js');
const { renderAvatarHtml, svgIcon } = __require('src/utils/icons.js');

function renderHero(host, state) {
  if (!host) return;
  const { profile, projects, articles } = state;
  const safeGithub = sanitizeUrl(profile.github);
  const safeLinkedin = sanitizeUrl(profile.linkedin);

  host.innerHTML = `
    <div class="hero-identity">
      <div class="avatar-frame">${renderAvatarHtml(profile, { size: 88 })}</div>
      <div class="hero-copy">
        <h1 id="heroHeading" class="hero-title">${escapeHtml(profile.name)}</h1>
        <p class="hero-role">${escapeHtml(profile.role)}</p>
        <p class="hero-bio">${escapeHtml(profile.bio)}</p>
        <div class="hero-meta-row">
          <span class="meta-inline">${svgIcon('mapPin', { size: 16 })} <span>${escapeHtml(profile.location)}</span></span>
          <span class="meta-inline">${svgIcon('mail', { size: 16 })} <a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a></span>
          <span class="meta-inline">${svgIcon('briefcase', { size: 16 })} <span>${escapeHtml(profile.availability)}</span></span>
        </div>
        <div class="hero-cta-row">
          <a href="#chronicles" class="btn btn-primary">${svgIcon('layers', { size: 16 })} View Case Studies</a>
          <a href="#contact" class="btn">${svgIcon('mail', { size: 16 })} Hire / Contact</a>
          <button type="button" class="btn" data-action="copy-portfolio-link">${svgIcon('link', { size: 16 })} Copy Portfolio Link</button>
          ${safeGithub ? `<a href="${escapeHtml(safeGithub)}" target="_blank" rel="noopener noreferrer" class="btn">${svgIcon('github', { size: 16 })} GitHub</a>` : ''}
          ${safeLinkedin ? `<a href="${escapeHtml(safeLinkedin)}" target="_blank" rel="noopener noreferrer" class="btn">${svgIcon('externalLink', { size: 16 })} LinkedIn</a>` : ''}
        </div>
      </div>
    </div>
    <div class="hero-stats">
      <div class="stat-tile">
        <span class="stat-value" id="statProjectCount">${projects.length}</span>
        <span class="stat-label">Engineering Case Studies</span>
      </div>
      <div class="stat-tile">
        <span class="stat-value" id="statArticleCount">${articles.length}</span>
        <span class="stat-label">Technical Chronicles</span>
      </div>
      <div class="stat-tile">
        <span class="stat-value">4</span>
        <span class="stat-label">Core Engineering Tracks</span>
      </div>
    </div>
  `;
}

function renderTechMatrix(container, state) {
  if (!container) return;
  const { profile, filters } = state;
  const activeTag = trimNonEmpty(filters?.activeTag).toLowerCase();

  container.innerHTML = (profile.skillsByCategory || [])
    .filter((cat) => cat && typeof cat === 'object' && trimNonEmpty(cat.group))
    .map(
      (cat) => `
      <div class="card matrix-card">
        <h3>${escapeHtml(cat.group)}</h3>
        <div class="tech-row">
          ${(cat.items || [])
            .map((skill) => {
              const isActive = activeTag && String(skill).toLowerCase() === activeTag;
              return `<button
                type="button"
                class="badge badge-tech${isActive ? ' is-active' : ''}"
                data-action="filter-tag"
                data-tag="${escapeHtml(skill)}"
                data-skill="${escapeHtml(skill)}"
                aria-pressed="${String(Boolean(isActive))}"
              >${escapeHtml(skill)}</button>`;
            })
            .join('')}
        </div>
      </div>`
    )
    .join('');
}

function renderJourney(container, state) {
  if (!container) return;
  const { profile } = state;
  const educationList = Array.isArray(profile.education)
    ? profile.education.filter((edu) => edu && typeof edu === 'object')
    : [];
  const leadershipList = Array.isArray(profile.leadership)
    ? profile.leadership.filter((item) => item && typeof item === 'object')
    : [];
  const certList = Array.isArray(profile.certifications)
    ? profile.certifications.filter((cert) => cert && typeof cert === 'object')
    : [];

  container.innerHTML = `
    <div class="card timeline-card">
      <h3 class="card-heading-icon">${svgIcon('graduationCap', { size: 18 })} Education</h3>
      <ul class="timeline-list">
        ${educationList
          .map(
            (edu) => `
            <li class="timeline-item">
              <h4>${escapeHtml(edu.degree || '')}</h4>
              <p class="timeline-meta">${escapeHtml(edu.institution || '')}${edu.period ? ` &middot; ${escapeHtml(edu.period)}` : ''}${edu.score ? ` &middot; ${escapeHtml(edu.score)}` : ''}</p>
              ${edu.details ? `<p class="timeline-desc">${escapeHtml(edu.details)}</p>` : ''}
            </li>`
          )
          .join('')}
      </ul>
    </div>
    <div class="card timeline-card">
      <h3 class="card-heading-icon">${svgIcon('award', { size: 18 })} Leadership &amp; Training</h3>
      <ul class="timeline-list">
        ${leadershipList
          .map(
            (item) => `
            <li class="timeline-item">
              <h4>${escapeHtml(item.title || '')}</h4>
              ${item.period ? `<p class="timeline-meta">${escapeHtml(item.period)}</p>` : ''}
              ${item.summary ? `<p class="timeline-desc">${escapeHtml(item.summary)}</p>` : ''}
            </li>`
          )
          .join('')}
        ${certList
          .map(
            (cert) => `
            <li class="timeline-item">
              <h4>${escapeHtml(cert.title || '')}</h4>
              ${cert.issuer ? `<p class="timeline-meta">${escapeHtml(cert.issuer)}</p>` : ''}
            </li>`
          )
          .join('')}
      </ul>
    </div>
  `;
}

__exports.renderHero = renderHero;
__exports.renderTechMatrix = renderTechMatrix;
__exports.renderJourney = renderJourney;
  },
  'src/components/ChronicleFeed.js': function(__exports, __require) {
const { TRACK_METADATA } = __require('src/data/projects.js');
const { escapeHtml } = __require('src/utils/sanitize.js');
const { svgIcon } = __require('src/utils/icons.js');

const TRACK_LABELS = {
  'full-stack': 'Full-Stack',
  'ml-ai': 'ML & AI',
  'mlops-data': 'Data & MLOps',
  backend: 'Backend Systems',
};

function renderFilterControls(store) {
  const { filters } = store.getState();
  const projects = store.getFilteredProjects();
  const articles = store.getFilteredArticles();

  const trackBar = document.getElementById('trackFilterBar');
  if (trackBar) {
    const pills = [
      ...TRACK_METADATA,
      { id: 'blog', label: 'Tech Notes' },
    ];
    trackBar.innerHTML = pills
      .map(
        (pill) => `
        <button
          type="button"
          class="pill-btn"
          data-action="select-track"
          data-track="${escapeHtml(pill.id)}"
          aria-pressed="${String(filters.track === pill.id)}"
        >${escapeHtml(pill.label)}</button>`
      )
      .join('');
  }

  const typeSwitch = document.getElementById('contentTypeSwitch');
  if (typeSwitch) {
    const types = [
      { id: 'all', label: 'All' },
      { id: 'projects', label: 'Case Studies' },
      { id: 'articles', label: 'Tech Notes' },
    ];
    typeSwitch.innerHTML = types
      .map(
        (item) => `
        <button
          type="button"
          class="segmented-btn"
          data-action="select-content-type"
          data-content-type="${escapeHtml(item.id)}"
          aria-pressed="${String(filters.contentType === item.id)}"
        >${escapeHtml(item.label)}</button>`
      )
      .join('');
  }

  const tagIndicator = document.getElementById('activeTagIndicator');
  if (tagIndicator) {
    const countLabel = `${projects.length} case ${projects.length === 1 ? 'study' : 'studies'} · ${articles.length} ${articles.length === 1 ? 'note' : 'notes'}`;
    tagIndicator.innerHTML = filters.activeTag
      ? `<span class="filter-status-row"><span class="feed-count-label">${escapeHtml(countLabel)}</span><button type="button" class="badge badge-tech is-active" data-action="clear-tag">Tag: ${escapeHtml(filters.activeTag)} &times;</button></span>`
      : `<span class="feed-count-label">${escapeHtml(countLabel)}</span>`;
  }
}

function renderFeed(feedEl, emptyEl, store) {
  if (!feedEl || !emptyEl) return;

  const state = store.getState();
  const projects = store.getFilteredProjects();
  const articles = store.getFilteredArticles();

  const hasExplicitEmptyProjects =
    state.projects.length === 0 &&
    state.filters.contentType !== 'articles' &&
    state.filters.track !== 'blog';

  if (projects.length === 0 && articles.length === 0) {
    feedEl.innerHTML = '';
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = !hasExplicitEmptyProjects;

  const projectCards = projects.map((proj) => {
    const bookmarked = store.isBookmarked(proj.slug);
    const trackLabel = TRACK_LABELS[proj.track] || proj.track;
    const stackHtml = (proj.techStack || [])
      .slice(0, 5)
      .map(
        (tech) =>
          `<button type="button" class="badge badge-tech" data-action="filter-tag" data-tag="${escapeHtml(tech)}" data-skill="${escapeHtml(tech)}">${escapeHtml(tech)}</button>`
      )
      .join('');

    return `
      <article class="card chronicle-card" data-project-slug="${escapeHtml(proj.slug)}">
        <div>
          <div class="card-meta-top">
            <span class="badge badge-track">${escapeHtml(trackLabel)}</span>
            <span class="card-meta-date">${escapeHtml(proj.readingTime)} &middot; ${escapeHtml(proj.date)}</span>
          </div>
          <h3>
            <button type="button" class="card-title-btn" data-action="open-project" data-slug="${escapeHtml(proj.slug)}">
              ${escapeHtml(proj.title)}
            </button>
          </h3>
          <p class="card-summary">${escapeHtml(proj.summary)}</p>
        </div>
        <div>
          <div class="tech-row">${stackHtml}</div>
          <div class="card-actions">
            <div class="card-actions-primary">
              <button type="button" class="btn btn-primary btn-sm" data-action="open-project" data-slug="${escapeHtml(proj.slug)}">
                Read Case Study ${svgIcon('arrowRight', { size: 14 })}
              </button>
              <button type="button" class="btn btn-sm" data-action="share-project" data-slug="${escapeHtml(proj.slug)}">
                ${svgIcon('share', { size: 14 })} Share
              </button>
            </div>
            <button
              type="button"
              class="btn btn-ghost btn-sm"
              data-action="toggle-bookmark"
              data-slug="${escapeHtml(proj.slug)}"
              aria-pressed="${String(bookmarked)}"
              aria-label="Bookmark ${escapeHtml(proj.title)}"
            >
              ${svgIcon('bookmark', { size: 15 })} ${bookmarked ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </article>`;
  });

  const articleCards = articles.map((post) => {
    const tagHtml = (post.tags || [])
      .slice(0, 4)
      .map(
        (tag) =>
          `<button type="button" class="badge badge-tech" data-action="filter-tag" data-tag="${escapeHtml(tag)}" data-skill="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`
      )
      .join('');

    return `
      <article class="card chronicle-card" data-post-slug="${escapeHtml(post.slug)}">
        <div>
          <div class="card-meta-top">
            <span class="badge badge-article">${svgIcon('book', { size: 12 })} Tech Note</span>
            <span class="card-meta-date">${escapeHtml(post.readingTime)} &middot; ${escapeHtml(post.date)}</span>
          </div>
          <h3>
            <button type="button" class="card-title-btn" data-action="open-article" data-slug="${escapeHtml(post.slug)}">
              ${escapeHtml(post.title)}
            </button>
          </h3>
          <p class="card-summary">${escapeHtml(post.summary)}</p>
        </div>
        <div>
          <div class="tech-row">${tagHtml}</div>
          <div class="card-actions">
            <button type="button" class="btn btn-sm" data-action="open-article" data-slug="${escapeHtml(post.slug)}">
              Read Article ${svgIcon('arrowRight', { size: 14 })}
            </button>
            <button type="button" class="btn btn-sm" data-action="share-article" data-slug="${escapeHtml(post.slug)}">
              ${svgIcon('share', { size: 14 })} Share
            </button>
          </div>
        </div>
      </article>`;
  });

  feedEl.innerHTML = [...projectCards, ...articleCards].join('');
}

__exports.TRACK_LABELS = TRACK_LABELS;
__exports.renderFilterControls = renderFilterControls;
__exports.renderFeed = renderFeed;
  },
  'src/components/ArchitectureSvg.js': function(__exports, __require) {
const { escapeHtml, slugify } = __require('src/utils/sanitize.js');

function wrapLabelLines(text, maxChars = 19) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return ['Node'];
  const lines = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (`${current} ${word}`.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);

  if (lines.length <= 2) return lines;
  return [lines[0], `${lines.slice(1).join(' ').slice(0, maxChars - 1)}…`];
}

function buildSafeAriaLabel(node, idx) {
  const roleText = String(node.role || '').trim();
  const protoText = String(node.protocol || 'REST').trim();
  const raw = roleText
    ? `Inspect component ${idx + 1}: ${roleText} (${protoText})`
    : `Inspect component ${idx + 1}: ${node.id || 'service'} (${protoText})`;
  // Ensure diagram nodes never match navigation "Next Case Study" / "Previous Case Study" selectors
  return raw.replace(/\b(next|prev|previous)\b/gi, 'subsequent');
}

function renderArchitectureSvg(project, selectedNodeId = '') {
  const nodes = project?.architecture?.nodes || [];
  const edges = project?.architecture?.edges || [];
  if (nodes.length === 0) return '';

  const activeId = nodes.some((n) => n.id === selectedNodeId) ? selectedNodeId : nodes[0].id;
  const activeNode = nodes.find((n) => n.id === activeId) || nodes[0];

  const nodeWidth = 176;
  const nodeHeight = 78;
  const gapX = 48;
  const padX = 24;
  const padY = 24;
  const svgWidth = padX * 2 + nodes.length * nodeWidth + Math.max(0, nodes.length - 1) * gapX;
  const hasSkipEdge = edges.some(([fromId, toId]) => {
    const f = nodes.findIndex((n) => n.id === fromId);
    const t = nodes.findIndex((n) => n.id === toId);
    return f >= 0 && t >= 0 && Math.abs(t - f) > 1;
  });
  const svgHeight = hasSkipEdge ? 168 : 132;
  const markerId = `archArrow-${slugify(project.slug || 'proj') || 'diagram'}`;

  const coords = new Map();
  nodes.forEach((node, idx) => {
    const x = padX + idx * (nodeWidth + gapX);
    const y = padY;
    coords.set(node.id, { x, y, idx });
  });

  const edgeSvg = edges
    .map(([fromId, toId]) => {
      const from = coords.get(fromId);
      const to = coords.get(toId);
      if (!from || !to) return '';

      if (Math.abs(to.idx - from.idx) === 1) {
        const forward = to.idx > from.idx;
        const x1 = forward ? from.x + nodeWidth : from.x;
        const x2 = forward ? to.x - 4 : to.x + nodeWidth + 4;
        const y = from.y + nodeHeight / 2;
        return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="arch-edge" marker-end="url(#${escapeHtml(markerId)})" />`;
      }

      const x1 = from.x + nodeWidth / 2;
      const x2 = to.x + nodeWidth / 2;
      const yBottom = from.y + nodeHeight;
      const midX = (x1 + x2) / 2;
      const arcY = yBottom + 44;
      return `<path d="M ${x1} ${yBottom} Q ${midX} ${arcY} ${x2} ${yBottom + 4}" class="arch-edge" fill="none" marker-end="url(#${escapeHtml(markerId)})" />`;
    })
    .join('');

  const nodeSvg = nodes
    .map((node, idx) => {
      const pos = coords.get(node.id);
      const isSelected = node.id === activeNode.id;
      const lines = wrapLabelLines(node.label);
      const ariaLabel = buildSafeAriaLabel(node, idx);

      return `
        <g
          class="arch-svg-node${isSelected ? ' is-selected' : ''}"
          data-arch-node="true"
          data-node-id="${escapeHtml(node.id)}"
          data-project="${escapeHtml(project.slug)}"
          role="button"
          tabindex="0"
          aria-pressed="${String(isSelected)}"
          aria-label="${escapeHtml(ariaLabel)}"
        >
          <rect x="${pos.x}" y="${pos.y}" width="${nodeWidth}" height="${nodeHeight}" rx="10" class="arch-node-box" />
          <text x="${pos.x + 12}" y="${pos.y + 22}" class="arch-node-proto" aria-hidden="true">${escapeHtml(String(node.protocol || 'REST').slice(0, 22))}</text>
          ${lines
            .map(
              (line, lineIdx) =>
                `<text x="${pos.x + 12}" y="${pos.y + 42 + lineIdx * 17}" class="arch-node-label" aria-hidden="true">${escapeHtml(line)}</text>`
            )
            .join('')}
        </g>`;
    })
    .join('');

  return `
    <div class="arch-diagram">
      <div class="arch-diagram-header">
        <h3>System Architecture Flow</h3>
        <span class="arch-hint">Click or press Enter on any component to inspect its role</span>
      </div>
      <div class="arch-svg-wrap">
        <svg
          class="arch-svg"
          viewBox="0 0 ${svgWidth} ${svgHeight}"
          role="img"
          aria-label="System architecture diagram for ${escapeHtml(project.title)}"
        >
          <defs>
            <marker id="${escapeHtml(markerId)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" class="arch-arrow-head" />
            </marker>
          </defs>
          ${edgeSvg}
          ${nodeSvg}
        </svg>
      </div>
      <div class="arch-inspector" id="archNodeInspector" aria-live="polite">
        <strong>${escapeHtml(activeNode.label)}</strong>
        <span class="badge badge-tech">${escapeHtml(activeNode.protocol || 'REST')}</span>
        <span>${escapeHtml(activeNode.role || '')}</span>
      </div>
    </div>
  `;
}

function selectArchitectureNode(project, nodeId) {
  const nodes = project?.architecture?.nodes || [];
  const node = nodes.find((n) => n.id === nodeId);
  if (!node) return;

  document.querySelectorAll('[data-arch-node]').forEach((el) => {
    const selected = el.getAttribute('data-node-id') === node.id;
    el.setAttribute('aria-pressed', String(selected));
    el.classList.toggle('is-selected', selected);
  });

  const inspector = document.getElementById('archNodeInspector');
  if (inspector) {
    inspector.innerHTML = `
      <strong>${escapeHtml(node.label)}</strong>
      <span class="badge badge-tech">${escapeHtml(node.protocol || 'REST')}</span>
      <span>${escapeHtml(node.role || '')}</span>
    `;
  }
}

__exports.renderArchitectureSvg = renderArchitectureSvg;
__exports.selectArchitectureNode = selectArchitectureNode;
  },
  'src/components/CaseStudyReader.js': function(__exports, __require) {
const { TRACK_LABELS } = __require('src/components/ChronicleFeed.js');
const { renderArchitectureSvg } = __require('src/components/ArchitectureSvg.js');
const { escapeHtml, sanitizeUrl } = __require('src/utils/sanitize.js');
const { svgIcon } = __require('src/utils/icons.js');
const { buildShareUrl, buildSocialShareUrls } = __require('src/utils/share.js');

function renderCaseStudyReader(panel, project, store) {
  if (!panel || !project) return;

  const { projects } = store.getState();
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const total = projects.length;
  const prevProject = total > 1 ? projects[(idx - 1 + total) % total] : null;
  const nextProject = total > 1 ? projects[(idx + 1) % total] : null;

  const shareUrl = buildShareUrl({ type: 'project', slug: project.slug });
  const social = buildSocialShareUrls({
    title: project.title,
    summary: project.summary,
    url: shareUrl,
  });

  const cs = project.caseStudy || {};
  const safeGithub = sanitizeUrl(project.githubUrl);
  const safeLive = sanitizeUrl(project.liveUrl);
  const relatedArticles = (project.relatedPosts || [])
    .map((slug) => store.getArticleBySlug(slug))
    .filter(Boolean);

  panel.innerHTML = `
    <div class="modal-header">
      <div>
        <div class="card-meta-top" style="justify-content:flex-start">
          <span class="badge badge-track">${escapeHtml(TRACK_LABELS[project.track] || project.track)}</span>
          <span class="slug-chip">vrittant://case-study/${escapeHtml(project.slug)}</span>
        </div>
        <h2 id="caseStudyTitle" class="section-title" style="margin-top:0.4rem">${escapeHtml(project.title)}</h2>
        <p class="section-subtitle">${escapeHtml(project.readingTime)} &middot; ${escapeHtml(project.date)}</p>
      </div>
      <button type="button" class="btn btn-icon no-print" data-action="close-modal" aria-label="Close case study">
        ${svgIcon('x', { size: 18 })}
      </button>
    </div>

    <div class="modal-body">
      <div class="share-toolbar no-print" role="group" aria-label="Share and export case study">
        <button type="button" class="btn btn-primary btn-sm" data-action="copy-share-url" data-url="${escapeHtml(shareUrl)}">${svgIcon('link', { size: 14 })} Copy Share Link</button>
        <button type="button" class="btn btn-sm" data-action="native-share" data-slug="${escapeHtml(project.slug)}">${svgIcon('share', { size: 14 })} Share</button>
        <a href="${escapeHtml(social.linkedin)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">LinkedIn</a>
        <a href="${escapeHtml(social.x)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">X</a>
        <a href="${escapeHtml(social.whatsapp)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">WhatsApp</a>
        <a href="${escapeHtml(social.email)}" class="btn btn-sm">${svgIcon('mail', { size: 14 })} Email</a>
        <button type="button" class="btn btn-sm" data-action="copy-markdown" data-slug="${escapeHtml(project.slug)}">${svgIcon('copy', { size: 14 })} Copy Markdown</button>
        <button type="button" class="btn btn-sm" data-action="print-case-study">${svgIcon('printer', { size: 14 })} Print PDF</button>
      </div>

      <section>
        <h3>1. Problem Statement</h3>
        <p>${escapeHtml(cs.problem || project.summary)}</p>
      </section>

      ${renderArchitectureSvg(project)}

      <section>
        <h3>2. Architecture &amp; Engineering Approach</h3>
        <p>${escapeHtml(cs.approach || '')}</p>
      </section>

      ${
        Array.isArray(cs.decisions) && cs.decisions.length > 0
          ? `<section>
              <h3>3. Key Engineering Decisions (Why X over Y)</h3>
              <div class="table-wrap">
                <table class="decision-table">
                  <thead><tr><th>Decision</th><th>Chosen Approach</th><th>Alternative Rejected</th></tr></thead>
                  <tbody>
                    ${cs.decisions
                      .map(
                        (d) =>
                          `<tr><td>${escapeHtml(d.decision)}</td><td>${escapeHtml(d.chosen)}</td><td>${escapeHtml(d.rejected)}</td></tr>`
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            </section>`
          : ''
      }

      ${
        cs.challenges
          ? `<section>
              <h3>4. Challenges &amp; Trade-offs</h3>
              <p>${escapeHtml(cs.challenges)}</p>
            </section>`
          : ''
      }

      <section>
        <h3>5. Verified Outcomes &amp; Honest Limitations</h3>
        <p>${escapeHtml(cs.outcomes || '')}</p>
        ${cs.limitations ? `<p class="timeline-desc"><strong>Scope &amp; Limitations:</strong> ${escapeHtml(cs.limitations)}</p>` : ''}
      </section>

      ${
        relatedArticles.length > 0
          ? `<section class="related-chronicles no-print">
              <h3>Related Vrittant Chronicles</h3>
              <div class="hero-cta-row" style="margin-top:0.5rem">
                ${relatedArticles
                  .map(
                    (post) =>
                      `<button type="button" class="btn btn-sm" data-action="open-article" data-slug="${escapeHtml(post.slug)}">${svgIcon('book', { size: 14 })} ${escapeHtml(post.title)}</button>`
                  )
                  .join('')}
              </div>
            </section>`
          : ''
      }
    </div>

    <div class="modal-footer">
      <div class="tech-row">
        ${(project.techStack || []).map((t) => `<span class="badge badge-tech">${escapeHtml(t)}</span>`).join('')}
      </div>
      <div class="case-study-links">
        ${
          safeGithub
            ? `<a href="${escapeHtml(safeGithub)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">${svgIcon('github', { size: 15 })} View Repository</a>`
            : `<span class="timeline-desc">Repository link pending (configurable in Author Studio)</span>`
        }
        ${
          safeLive
            ? `<a href="${escapeHtml(safeLive)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">${svgIcon('externalLink', { size: 15 })} Live Demo</a>`
            : ''
        }
      </div>
      ${
        prevProject && nextProject
          ? `<div class="case-study-nav no-print">
              <button type="button" class="btn btn-sm" data-action="prev-project" data-slug="${escapeHtml(prevProject.slug)}">
                ${svgIcon('chevronLeft', { size: 14 })} Previous Case Study
              </button>
              <button type="button" class="btn btn-sm" data-action="next-project" data-slug="${escapeHtml(nextProject.slug)}">
                Next Case Study ${svgIcon('chevronRight', { size: 14 })}
              </button>
            </div>`
          : ''
      }
    </div>
  `;
}

__exports.renderCaseStudyReader = renderCaseStudyReader;
  },
  'src/components/ArticleReader.js': function(__exports, __require) {
const { TRACK_LABELS } = __require('src/components/ChronicleFeed.js');
const { escapeHtml } = __require('src/utils/sanitize.js');
const { svgIcon } = __require('src/utils/icons.js');
const { buildShareUrl } = __require('src/utils/share.js');

function renderArticleReader(panel, post, store) {
  if (!panel || !post) return;

  const shareUrl = buildShareUrl({ type: 'post', slug: post.slug });
  const relatedProj = post.relatedProjectSlug ? store.getProjectBySlug(post.relatedProjectSlug) : null;
  const trackLabel = TRACK_LABELS[post.track] || 'Engineering';

  panel.innerHTML = `
    <div class="modal-header">
      <div>
        <div class="card-meta-top" style="justify-content:flex-start">
          <span class="badge badge-article">${svgIcon('book', { size: 12 })} Technical Chronicle</span>
          <span class="badge badge-track">${escapeHtml(trackLabel)}</span>
        </div>
        <h2 id="articleTitle" class="section-title" style="margin-top:0.4rem">${escapeHtml(post.title)}</h2>
        <p class="section-subtitle">${escapeHtml(post.readingTime)} &middot; ${escapeHtml(post.date)}</p>
      </div>
      <button type="button" class="btn btn-icon no-print" data-action="close-modal" aria-label="Close article">
        ${svgIcon('x', { size: 18 })}
      </button>
    </div>

    <div class="modal-body">
      <div class="share-toolbar no-print">
        <button type="button" class="btn btn-primary btn-sm" data-action="copy-share-url" data-url="${escapeHtml(shareUrl)}">
          ${svgIcon('link', { size: 14 })} Copy Article Link
        </button>
        <button type="button" class="btn btn-sm" data-action="share-article" data-slug="${escapeHtml(post.slug)}">
          ${svgIcon('share', { size: 14 })} Share
        </button>
        ${
          relatedProj
            ? `<button type="button" class="btn btn-sm" data-action="open-project" data-slug="${escapeHtml(relatedProj.slug)}">
                ${svgIcon('layers', { size: 14 })} Open Case Study: ${escapeHtml(relatedProj.title)}
              </button>`
            : ''
        }
      </div>

      ${(post.sections || [])
        .map(
          (sec, idx) => `
          <section class="article-section">
            <h3>${escapeHtml(sec.heading)}</h3>
            <p>${escapeHtml(sec.body)}</p>
            ${
              sec.code
                ? `<div class="code-card">
                    <div class="code-card-header">
                      <span class="code-lang-badge">${escapeHtml(sec.code.lang || 'code')}</span>
                      <button type="button" class="btn btn-sm" data-action="copy-code" data-post="${escapeHtml(post.slug)}" data-sec="${idx}">
                        ${svgIcon('copy', { size: 14 })} Copy ${escapeHtml(sec.code.lang || 'code')}
                      </button>
                    </div>
                    <pre class="code-block"><code>${escapeHtml(sec.code.content)}</code></pre>
                  </div>`
                : ''
            }
          </section>`
        )
        .join('')}
    </div>
  `;
}

__exports.renderArticleReader = renderArticleReader;
  },
  'src/components/CommandPalette.js': function(__exports, __require) {
const { escapeHtml, trimNonEmpty } = __require('src/utils/sanitize.js');
const { svgIcon } = __require('src/utils/icons.js');

function renderCommandPalette(panel, store) {
  if (!panel) return;
  let activeIndex = 0;

  panel.innerHTML = `
    <div class="modal-header">
      <h2 id="commandPaletteTitle" class="section-title">Command Palette</h2>
      <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Close command palette">
        ${svgIcon('x', { size: 18 })}
      </button>
    </div>
    <div class="modal-body">
      <div class="field-group">
        <label for="paletteSearchInput" class="field-label">Jump to a Case Study, Technical Chronicle, Skill, or Action</label>
        <input
          id="paletteSearchInput"
          type="search"
          class="field-input"
          placeholder="Search projects, articles, skills, or actions..."
          autocomplete="off"
          aria-controls="paletteResults"
        />
      </div>
      <div id="paletteResults" class="palette-results" role="listbox" aria-label="Command palette results"></div>
      <p class="timeline-desc" style="margin:0">Tip: Use <kbd>&uarr;</kbd> <kbd>&darr;</kbd> to navigate, <kbd>Enter</kbd> to open, <kbd>Esc</kbd> to close.</p>
    </div>
  `;

  const listEl = document.getElementById('paletteResults');
  const inputEl = document.getElementById('paletteSearchInput');

  function updateActiveHighlight() {
    const buttons = Array.from(listEl?.querySelectorAll('.palette-item') || []);
    if (buttons.length === 0) {
      activeIndex = -1;
      return;
    }
    if (activeIndex < 0 || activeIndex >= buttons.length) {
      activeIndex = 0;
    }
    buttons.forEach((btn, idx) => {
      const selected = idx === activeIndex;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', String(selected));
      if (selected) {
        btn.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function renderResults(query = '') {
    if (!listEl) return;
    const { projects, articles, profile } = store.getState();
    const q = trimNonEmpty(query).toLowerCase();

    const projMatches = projects.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        (p.techStack || []).join(' ').toLowerCase().includes(q)
    );

    const postMatches = articles.filter(
      (a) =>
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        (a.tags || []).join(' ').toLowerCase().includes(q)
    );

    const allSkills = Array.from(
      new Set((profile.skillsByCategory || []).flatMap((cat) => cat.items || []))
    );
    const skillMatches = q
      ? allSkills.filter((skill) => skill.toLowerCase().includes(q)).slice(0, 4)
      : [];

    const quickActions = [
      { label: 'Toggle Color Theme (Light / Dark)', action: 'toggle-theme-palette', badge: 'Action' },
      { label: 'Copy Portfolio Link', action: 'copy-portfolio-link', badge: 'Action' },
      { label: 'Jump to Contact Section', action: 'jump-contact', badge: 'Section' },
      { label: 'Open Author Studio', action: 'open-studio', badge: 'Studio' },
    ].filter((act) => !q || act.label.toLowerCase().includes(q));

    const itemsHtml = [
      ...projMatches.slice(0, 6).map(
        (p) =>
          `<button type="button" role="option" class="btn palette-item" data-action="open-project" data-slug="${escapeHtml(p.slug)}">
            <span>${escapeHtml(p.title)}</span>
            <span class="badge badge-track">Case Study</span>
          </button>`
      ),
      ...postMatches.slice(0, 4).map(
        (a) =>
          `<button type="button" role="option" class="btn palette-item" data-action="open-article" data-slug="${escapeHtml(a.slug)}">
            <span>${escapeHtml(a.title)}</span>
            <span class="badge badge-article">Tech Note</span>
          </button>`
      ),
      ...skillMatches.map(
        (skill) =>
          `<button type="button" role="option" class="btn palette-item" data-action="palette-filter-tag" data-tag="${escapeHtml(skill)}">
            <span>Filter by Skill: ${escapeHtml(skill)}</span>
            <span class="badge badge-tech">Skill</span>
          </button>`
      ),
      ...quickActions.map(
        (act) =>
          `<button type="button" role="option" class="btn palette-item" data-action="${escapeHtml(act.action)}">
            <span>${escapeHtml(act.label)}</span>
            <span class="badge badge-tech">${escapeHtml(act.badge)}</span>
          </button>`
      ),
    ];

    listEl.innerHTML =
      itemsHtml.length > 0
        ? itemsHtml.join('')
        : '<p class="timeline-desc" style="margin:0.5rem 0">No matching case studies, articles, or actions.</p>';

    activeIndex = itemsHtml.length > 0 ? 0 : -1;
    updateActiveHighlight();
  }

  renderResults('');

  if (inputEl) {
    inputEl.addEventListener('input', (e) => {
      renderResults(e.target.value);
    });

    inputEl.addEventListener('keydown', (e) => {
      const buttons = Array.from(listEl?.querySelectorAll('.palette-item') || []);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (buttons.length === 0) return;
        activeIndex = (activeIndex + 1) % buttons.length;
        updateActiveHighlight();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (buttons.length === 0) return;
        activeIndex = (activeIndex - 1 + buttons.length) % buttons.length;
        updateActiveHighlight();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (buttons.length === 0) return;
        const targetBtn = buttons[activeIndex >= 0 ? activeIndex : 0];
        targetBtn?.click();
      }
    });
  }
}

__exports.renderCommandPalette = renderCommandPalette;
  },
  'src/components/ContactSection.js': function(__exports, __require) {
const { escapeHtml, trimNonEmpty } = __require('src/utils/sanitize.js');
const { svgIcon } = __require('src/utils/icons.js');

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

function renderContactSidebar(card, state) {
  if (!card) return;
  const { profile, backendApiUrl } = state;

  card.innerHTML = `
    <h3>Direct Engineering Contact</h3>
    <p class="section-subtitle">${escapeHtml(profile.availability)}</p>
    <div class="contact-details-list">
      <div class="meta-inline">${svgIcon('mapPin', { size: 16 })} <span>${escapeHtml(profile.location)}</span></div>
      <div class="meta-inline">${svgIcon('mail', { size: 16 })} <a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a></div>
      <div class="meta-inline">${svgIcon('phone', { size: 16 })} <span>${escapeHtml(profile.phone)}</span></div>
      <div class="hero-cta-row" style="margin-top:0.5rem">
        <button type="button" class="btn btn-sm" data-action="copy-email">${svgIcon('copy', { size: 14 })} Copy Email</button>
      </div>
      <p class="timeline-desc">${
        backendApiUrl
          ? 'Direct delivery endpoint connected + local message backup enabled.'
          : 'Messages are saved locally with instant email-app fallback.'
      }</p>
    </div>
  `;
}

function buildContactMailtoHref(store) {
  const { profile } = store.getState();
  const name = trimNonEmpty(document.getElementById('contactName')?.value);
  const email = trimNonEmpty(document.getElementById('contactEmail')?.value);
  const subject = trimNonEmpty(document.getElementById('contactSubject')?.value) || 'Portfolio Inquiry';
  const message = trimNonEmpty(document.getElementById('contactMessage')?.value);

  const bodyLines = [
    name ? `Name: ${name}` : '',
    email ? `Reply Email: ${email}` : '',
    message ? `\n${message}` : '',
  ].filter(Boolean);

  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

function syncMailtoFallback(store) {
  const btn = document.getElementById('mailtoFallbackBtn');
  if (!btn) return;
  const href = buildContactMailtoHref(store);
  btn.dataset.mailto = href;
  if (btn instanceof HTMLAnchorElement) {
    btn.href = href;
  }
}

function initContactSection(store, showToast) {
  const contactForm = document.getElementById('contactForm');
  syncMailtoFallback(store);

  contactForm?.addEventListener('input', () => {
    syncMailtoFallback(store);
  });

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errorEl = document.getElementById('contactFormError');
    const submitBtn = document.getElementById('contactSubmitBtn');
    const name = trimNonEmpty(document.getElementById('contactName')?.value);
    const email = trimNonEmpty(document.getElementById('contactEmail')?.value);
    const subject = trimNonEmpty(document.getElementById('contactSubject')?.value);
    const message = trimNonEmpty(document.getElementById('contactMessage')?.value);

    if (!name || !EMAIL_RE.test(email) || !subject || !message) {
      if (errorEl) {
        errorEl.textContent = 'Please enter your name, a valid email address, subject, and non-empty message.';
        errorEl.hidden = false;
      }
      return;
    }

    if (errorEl) errorEl.hidden = true;
    if (submitBtn) submitBtn.disabled = true;

    const saved = store.addMessage({ name, email, subject, message });
    const { backendApiUrl } = store.getState();

    if (backendApiUrl) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      try {
        const res = await fetch(backendApiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
          signal: controller.signal,
        });
        showToast(res.ok ? 'Message sent and saved.' : 'Saved locally (backend returned an error).');
      } catch {
        showToast('Saved locally (backend unreachable).');
      } finally {
        clearTimeout(timer);
      }
    } else if (saved.ok) {
      showToast('Message saved! You can also use Open in Email App.');
    }

    contactForm.reset();
    syncMailtoFallback(store);
    if (submitBtn) submitBtn.disabled = false;
  });

  document.getElementById('mailtoFallbackBtn')?.addEventListener('click', () => {
    syncMailtoFallback(store);
  });
}

__exports.renderContactSidebar = renderContactSidebar;
__exports.buildContactMailtoHref = buildContactMailtoHref;
__exports.syncMailtoFallback = syncMailtoFallback;
__exports.initContactSection = initContactSection;
  },
  'src/components/AuthorStudio.js': function(__exports, __require) {
const { TRACK_LABELS } = __require('src/components/ChronicleFeed.js');
const { escapeHtml, sanitizeUrl, trimNonEmpty } = __require('src/utils/sanitize.js');
const { svgIcon } = __require('src/utils/icons.js');
const { copyTextToClipboard } = __require('src/utils/share.js');
const { HARDENED_BACKEND_SNIPPET } = __require('src/state/store.js');

const ALLOWED_AVATAR_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
const MAX_AVATAR_BYTES = 512 * 1024;

function createAuthorStudio(store, showToast, onClose) {
  let unlocked = false;
  let activeTab = 'profile'; // 'profile' | 'content' | 'backup'
  let editingProjectSlug = '';
  let pendingDeleteProjectSlug = '';
  let editingArticleSlug = '';
  let pendingDeleteArticleSlug = '';
  let pendingResetConfirm = false;

  function renderLocked(panel) {
    panel.innerHTML = `
      <div class="modal-header">
        <h2 id="studioTitle" class="section-title">Author Studio</h2>
        <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Close Author Studio">
          ${svgIcon('x', { size: 18 })}
        </button>
      </div>
      <div class="modal-body">
        <p class="timeline-desc">Local browser authoring studio (persists edits and drafts to localStorage).</p>
        <form id="studioUnlockForm" class="form-grid" novalidate>
          <div class="field-group">
            <label for="studioPasscodeInput" class="field-label">Studio Passcode</label>
            <input
              id="studioPasscodeInput"
              name="passcode"
              type="password"
              class="field-input"
              required
              placeholder="Enter studio passcode"
              autocomplete="current-password"
            />
          </div>
          <p id="studioAuthError" class="field-error" role="alert" hidden></p>
          <div>
            <button type="submit" class="btn btn-primary">${svgIcon('unlock', { size: 16 })} Unlock Studio</button>
          </div>
        </form>
      </div>
    `;

    const form = document.getElementById('studioUnlockForm');
    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('studioPasscodeInput');
      const errEl = document.getElementById('studioAuthError');
      const valid = await store.verifyStudioPasscode(input?.value || '');
      if (valid) {
        unlocked = true;
        render(panel, '#studioTabProfile');
      } else if (errEl) {
        errEl.textContent = 'Invalid passcode.';
        errEl.hidden = false;
      }
    });
  }

  function renderProfileTab(profile) {
    return `
      <div id="studioPanelProfile" role="tabpanel" aria-labelledby="studioTabProfile"${activeTab === 'profile' ? '' : ' hidden'}>
        <form id="studioProfileForm" class="form-grid" novalidate>
          <div class="studio-two-col">
            <div class="field-group">
              <label for="studioProfileName" class="field-label">Full Name</label>
              <input id="studioProfileName" name="name" type="text" class="field-input" required value="${escapeHtml(profile.name)}" />
            </div>
            <div class="field-group">
              <label for="studioProfileRole" class="field-label">Engineering Role</label>
              <input id="studioProfileRole" name="role" type="text" class="field-input" required value="${escapeHtml(profile.role)}" />
            </div>
            <div class="field-group">
              <label for="studioProfileLocation" class="field-label">Location</label>
              <input id="studioProfileLocation" name="location" type="text" class="field-input" value="${escapeHtml(profile.location)}" />
            </div>
            <div class="field-group">
              <label for="studioProfileAvailability" class="field-label">Availability</label>
              <input id="studioProfileAvailability" name="availability" type="text" class="field-input" value="${escapeHtml(profile.availability)}" />
            </div>
            <div class="field-group">
              <label for="studioProfileEmail" class="field-label">Email</label>
              <input id="studioProfileEmail" name="email" type="email" class="field-input" required value="${escapeHtml(profile.email)}" />
            </div>
            <div class="field-group">
              <label for="studioProfilePhone" class="field-label">Phone</label>
              <input id="studioProfilePhone" name="phone" type="text" class="field-input" value="${escapeHtml(profile.phone)}" />
            </div>
            <div class="field-group">
              <label for="studioProfileGithub" class="field-label">GitHub URL</label>
              <input id="studioProfileGithub" name="github" type="url" class="field-input" placeholder="https://github.com/..." value="${escapeHtml(profile.github)}" />
            </div>
            <div class="field-group">
              <label for="studioProfileLinkedin" class="field-label">LinkedIn URL</label>
              <input id="studioProfileLinkedin" name="linkedin" type="url" class="field-input" placeholder="https://linkedin.com/in/..." value="${escapeHtml(profile.linkedin)}" />
            </div>
          </div>

          <div class="field-group">
            <label for="studioAvatarInput" class="field-label">Avatar Image URL (https:// or safe data:image)</label>
            <input id="studioAvatarInput" name="avatar" type="url" class="field-input" placeholder="https://... or leave blank for monogram SVG" value="${escapeHtml(profile.avatar)}" />
          </div>

          <div class="field-group">
            <label for="studioProfileBio" class="field-label">Engineering Bio</label>
            <textarea id="studioProfileBio" name="bio" rows="3" class="field-input field-textarea">${escapeHtml(profile.bio)}</textarea>
          </div>

          <p id="studioProfileError" class="field-error" role="alert" hidden></p>
          <div class="hero-cta-row" style="margin-top:0">
            <button type="submit" class="btn btn-primary btn-sm">Save Profile</button>
          </div>
        </form>

        <div class="studio-divider"></div>

        <div class="form-grid">
          <div class="field-group">
            <label for="studioAvatarFileInput" class="field-label">Upload Avatar Image (PNG, JPEG, WebP, GIF &le; 512 KB)</label>
            <input id="studioAvatarFileInput" type="file" class="field-input" accept="image/png,image/jpeg,image/webp,image/gif" />
            <p id="studioAvatarUploadError" class="field-error" role="alert" hidden></p>
          </div>
        </div>

        <div class="studio-divider"></div>

        <form id="studioPasscodeForm" class="form-grid" novalidate>
          <div class="field-group">
            <label for="studioNewPasscodeInput" class="field-label">Update Studio Passcode (min 4 chars)</label>
            <div class="studio-inline-row">
              <input id="studioNewPasscodeInput" name="newPasscode" type="password" class="field-input" minlength="4" placeholder="Enter new passcode" autocomplete="new-password" />
              <button type="submit" class="btn btn-sm">Update Passcode</button>
            </div>
          </div>
          <p id="studioPasscodeError" class="field-error" role="alert" hidden></p>
        </form>
      </div>
    `;
  }

  function renderContentTab(projects, articles) {
    const editingProj = editingProjectSlug ? store.getProjectBySlug(editingProjectSlug) : null;
    const editingPost = editingArticleSlug ? store.getArticleBySlug(editingArticleSlug) : null;

    return `
      <div id="studioPanelContent" role="tabpanel" aria-labelledby="studioTabContent"${activeTab === 'content' ? '' : ' hidden'}>
        <h3>${editingProj ? `Edit Case Study: ${escapeHtml(editingProj.title)}` : 'Add New Case Study'}</h3>
        <form id="studioProjectForm" class="form-grid" novalidate>
          <div class="studio-two-col">
            <div class="field-group">
              <label for="studioProjTitle" class="field-label">Project Title</label>
              <input id="studioProjTitle" name="title" type="text" class="field-input" required placeholder="e.g. Distributed Feature Store" value="${escapeHtml(editingProj?.title || '')}" />
            </div>
            <div class="field-group">
              <label for="studioProjTrack" class="field-label">Engineering Track</label>
              <select id="studioProjTrack" name="track" class="field-input">
                <option value="full-stack"${editingProj?.track === 'full-stack' ? ' selected' : ''}>Full-Stack</option>
                <option value="ml-ai"${editingProj?.track === 'ml-ai' ? ' selected' : ''}>ML &amp; AI</option>
                <option value="mlops-data"${editingProj?.track === 'mlops-data' ? ' selected' : ''}>Data &amp; MLOps</option>
                <option value="backend"${editingProj?.track === 'backend' ? ' selected' : ''}>Backend Systems</option>
              </select>
            </div>
            <div class="field-group">
              <label for="studioProjGithub" class="field-label">GitHub Repository URL</label>
              <input id="studioProjGithub" name="githubUrl" type="url" class="field-input" placeholder="https://github.com/..." value="${escapeHtml(editingProj?.githubUrl || '')}" />
            </div>
            <div class="field-group">
              <label for="studioProjLive" class="field-label">Live Demo URL</label>
              <input id="studioProjLive" name="liveUrl" type="url" class="field-input" placeholder="https://..." value="${escapeHtml(editingProj?.liveUrl || '')}" />
            </div>
          </div>

          <div class="field-group">
            <label for="studioProjTechStack" class="field-label">Tech Stack (comma-separated)</label>
            <input id="studioProjTechStack" name="techStack" type="text" class="field-input" placeholder="Python, FastAPI, PostgreSQL, Docker" value="${escapeHtml((editingProj?.techStack || []).join(', '))}" />
          </div>

          <div class="field-group">
            <label for="studioProjSummary" class="field-label">Summary</label>
            <textarea id="studioProjSummary" name="summary" rows="2" class="field-input field-textarea" required placeholder="Concise architectural summary...">${escapeHtml(editingProj?.summary || '')}</textarea>
          </div>

          <div class="studio-two-col">
            <div class="field-group">
              <label for="studioProjProblem" class="field-label">Problem Statement</label>
              <textarea id="studioProjProblem" name="problem" rows="2" class="field-input field-textarea" placeholder="Domain bottleneck...">${escapeHtml(editingProj?.caseStudy?.problem || '')}</textarea>
            </div>
            <div class="field-group">
              <label for="studioProjOutcomes" class="field-label">Outcomes</label>
              <textarea id="studioProjOutcomes" name="outcomes" rows="2" class="field-input field-textarea" placeholder="Delivered capabilities...">${escapeHtml(editingProj?.caseStudy?.outcomes || '')}</textarea>
            </div>
          </div>

          <p id="studioProjectError" class="field-error" role="alert" hidden></p>
          <div class="hero-cta-row" style="margin-top:0">
            <button type="submit" class="btn btn-primary btn-sm">${editingProj ? 'Save Project Changes' : 'Add Project'}</button>
            ${
              editingProj
                ? `<button type="button" class="btn btn-sm" data-action="studio-cancel-edit-project">Cancel Edit</button>`
                : ''
            }
          </div>
        </form>

        <div class="studio-divider"></div>

        <h3>Manage Case Studies (${projects.length})</h3>
        <div class="studio-list">
          ${projects
            .map(
              (proj) => `
              <div class="card studio-list-item" data-studio-project="${escapeHtml(proj.slug)}">
                <div>
                  <strong>${escapeHtml(proj.title)}</strong>
                  <span class="badge badge-track">${escapeHtml(TRACK_LABELS[proj.track] || proj.track)}</span>
                </div>
                <div class="studio-item-actions">
                  <button type="button" class="btn btn-sm" data-action="studio-edit-project" data-slug="${escapeHtml(proj.slug)}">
                    ${svgIcon('edit', { size: 14 })} Edit
                  </button>
                  ${
                    pendingDeleteProjectSlug === proj.slug
                      ? `<button type="button" class="btn btn-danger btn-sm" data-action="studio-confirm-delete-project" data-slug="${escapeHtml(proj.slug)}">Confirm Delete</button>
                         <button type="button" class="btn btn-sm" data-action="studio-cancel-delete-project">Cancel</button>`
                      : `<button type="button" class="btn btn-sm" data-action="studio-delete-project" data-slug="${escapeHtml(proj.slug)}">
                           ${svgIcon('trash', { size: 14 })} Delete
                         </button>`
                  }
                </div>
              </div>`
            )
            .join('')}
        </div>

        <div class="studio-divider"></div>

        <h3>${editingPost ? `Edit Tech Note: ${escapeHtml(editingPost.title)}` : 'Add Technical Chronicle'}</h3>
        <form id="studioArticleForm" class="form-grid" novalidate>
          <div class="studio-two-col">
            <div class="field-group">
              <label for="studioPostTitle" class="field-label">Article Title</label>
              <input id="studioPostTitle" name="articleTitle" type="text" class="field-input" required placeholder="e.g. Async FastAPI Pitfalls" value="${escapeHtml(editingPost?.title || '')}" />
            </div>
            <div class="field-group">
              <label for="studioPostTrack" class="field-label">Track</label>
              <select id="studioPostTrack" name="articleTrack" class="field-input">
                <option value="ml-ai"${editingPost?.track === 'ml-ai' ? ' selected' : ''}>ML &amp; AI</option>
                <option value="full-stack"${editingPost?.track === 'full-stack' ? ' selected' : ''}>Full-Stack</option>
                <option value="mlops-data"${editingPost?.track === 'mlops-data' ? ' selected' : ''}>Data &amp; MLOps</option>
                <option value="backend"${editingPost?.track === 'backend' ? ' selected' : ''}>Backend Systems</option>
              </select>
            </div>
          </div>
          <div class="field-group">
            <label for="studioPostSummary" class="field-label">Article Summary</label>
            <textarea id="studioPostSummary" name="articleSummary" rows="2" class="field-input field-textarea" required>${escapeHtml(editingPost?.summary || '')}</textarea>
          </div>
          <p id="studioArticleError" class="field-error" role="alert" hidden></p>
          <div class="hero-cta-row" style="margin-top:0">
            <button type="submit" class="btn btn-primary btn-sm">${editingPost ? 'Save Article Changes' : 'Add Article'}</button>
            ${
              editingPost
                ? `<button type="button" class="btn btn-sm" data-action="studio-cancel-edit-article">Cancel Edit</button>`
                : ''
            }
          </div>
        </form>

        <div class="studio-list" style="margin-top:1rem">
          ${articles
            .map(
              (post) => `
              <div class="card studio-list-item">
                <div>
                  <strong>${escapeHtml(post.title)}</strong>
                  <span class="badge badge-article">Tech Note</span>
                </div>
                <div class="studio-item-actions">
                  <button type="button" class="btn btn-sm" data-action="studio-edit-article" data-slug="${escapeHtml(post.slug)}">
                    ${svgIcon('edit', { size: 14 })} Edit
                  </button>
                  ${
                    pendingDeleteArticleSlug === post.slug
                      ? `<button type="button" class="btn btn-danger btn-sm" data-action="studio-confirm-delete-article" data-slug="${escapeHtml(post.slug)}">Confirm Delete</button>
                         <button type="button" class="btn btn-sm" data-action="studio-cancel-delete-article">Cancel</button>`
                      : `<button type="button" class="btn btn-sm" data-action="studio-delete-article" data-slug="${escapeHtml(post.slug)}">
                           ${svgIcon('trash', { size: 14 })} Delete
                         </button>`
                  }
                </div>
              </div>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderBackupTab(state) {
    const { messages, backendApiUrl } = state;
    return `
      <div id="studioPanelBackup" role="tabpanel" aria-labelledby="studioTabBackup"${activeTab === 'backup' ? '' : ' hidden'}>
        <div class="hero-cta-row" style="margin-top:0">
          <button type="button" class="btn btn-primary btn-sm" data-action="export-json">${svgIcon('download', { size: 14 })} Export Portfolio JSON</button>
          <button type="button" class="btn btn-sm" data-action="copy-backend-snippet">${svgIcon('code', { size: 14 })} Copy Hardened Backend Snippet</button>
          ${
            pendingResetConfirm
              ? `<button type="button" class="btn btn-danger btn-sm" data-action="studio-confirm-reset">Confirm Reset Defaults</button>
                 <button type="button" class="btn btn-sm" data-action="studio-cancel-reset">Cancel</button>`
              : `<button type="button" class="btn btn-sm" data-action="studio-request-reset">Reset to Defaults</button>`
          }
        </div>

        <div class="studio-divider"></div>

        <div class="field-group">
          <label for="studioImportFileInput" class="field-label">Import Portfolio Backup (.json)</label>
          <input id="studioImportFileInput" type="file" class="field-input" accept="application/json,.json" />
          <p id="studioImportError" class="field-error" role="alert" hidden></p>
        </div>

        <div class="studio-divider"></div>

        <form id="studioApiUrlForm" class="form-grid" novalidate>
          <div class="field-group">
            <label for="studioApiUrlInput" class="field-label">Optional Contact Webhook URL (https://)</label>
            <div class="studio-inline-row">
              <input id="studioApiUrlInput" name="apiUrl" type="url" class="field-input" placeholder="https://api.example.com/api/contact" value="${escapeHtml(backendApiUrl)}" />
              <button type="submit" class="btn btn-sm">Save Endpoint</button>
            </div>
          </div>
          <p id="studioApiUrlError" class="field-error" role="alert" hidden></p>
        </form>

        <div class="studio-divider"></div>

        <div id="studioMessagesInbox">
          <div class="section-header" style="margin-bottom:0.5rem">
            <h3 style="margin:0">Messages Inbox (${messages.length})</h3>
            ${
              messages.length > 0
                ? `<button type="button" class="btn btn-sm" data-action="studio-clear-messages">Clear Inbox</button>`
                : ''
            }
          </div>
          ${
            messages.length === 0
              ? '<p class="timeline-desc">No visitor messages stored locally yet.</p>'
              : messages
                  .map(
                    (m) => `
                    <div class="card studio-message-card">
                      <div class="studio-list-item">
                        <div>
                          <strong>${escapeHtml(m.subject)}</strong> &mdash; ${escapeHtml(m.name)} (&lt;${escapeHtml(m.email)}&gt;)
                        </div>
                        <button type="button" class="btn btn-sm" data-action="studio-delete-message" data-id="${escapeHtml(m.id)}">
                          ${svgIcon('trash', { size: 14 })} Delete
                        </button>
                      </div>
                      <p class="timeline-desc" style="margin-top:0.35rem">${escapeHtml(m.message)}</p>
                    </div>`
                  )
                  .join('')
          }
        </div>
      </div>
    `;
  }

  function wireUnlockedEvents(panel) {
    // Tab switching
    const tabs = Array.from(panel.querySelectorAll('[role="tab"]'));
    tabs.forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        activeTab = tabBtn.getAttribute('data-tab') || 'profile';
        render(panel, tabBtn.id ? `#${tabBtn.id}` : '[role="tab"][aria-selected="true"]');
      });
      tabBtn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const idx = tabs.indexOf(tabBtn);
          const nextIdx = e.key === 'ArrowRight' ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
          activeTab = tabs[nextIdx].getAttribute('data-tab') || 'profile';
          render(panel, tabs[nextIdx].id ? `#${tabs[nextIdx].id}` : '[role="tab"][aria-selected="true"]');
        }
      });
    });

    // Profile form
    document.getElementById('studioProfileForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const errEl = document.getElementById('studioProfileError');
      const data = new FormData(form);
      const rawAvatar = String(data.get('avatar') || '').trim();
      const rawGithub = String(data.get('github') || '').trim();
      const rawLinkedin = String(data.get('linkedin') || '').trim();

      if (rawAvatar && !sanitizeUrl(rawAvatar, { allowDataImage: true })) {
        if (errEl) {
          errEl.textContent = 'Invalid avatar URL. Only https://, http://, or safe raster data:image URIs are allowed.';
          errEl.hidden = false;
        }
        return;
      }
      if (rawGithub && !sanitizeUrl(rawGithub)) {
        if (errEl) {
          errEl.textContent = 'Invalid GitHub URL. Use https:// or http://.';
          errEl.hidden = false;
        }
        return;
      }
      if (rawLinkedin && !sanitizeUrl(rawLinkedin)) {
        if (errEl) {
          errEl.textContent = 'Invalid LinkedIn URL. Use https:// or http://.';
          errEl.hidden = false;
        }
        return;
      }

      if (errEl) errEl.hidden = true;
      const res = store.updateProfile({
        name: String(data.get('name') || ''),
        role: String(data.get('role') || ''),
        location: String(data.get('location') || ''),
        availability: String(data.get('availability') || ''),
        email: String(data.get('email') || ''),
        phone: String(data.get('phone') || ''),
        github: rawGithub,
        linkedin: rawLinkedin,
        avatar: rawAvatar,
        bio: String(data.get('bio') || ''),
      });
      if (res.ok) {
        showToast('Profile updated.');
      } else if (errEl) {
        errEl.textContent = res.error || 'Failed to update profile.';
        errEl.hidden = false;
      }
    });

    // Avatar file upload validation (MIME + <= 512KB)
    document.getElementById('studioAvatarFileInput')?.addEventListener('change', (e) => {
      const input = e.currentTarget;
      const errEl = document.getElementById('studioAvatarUploadError');
      const file = input.files?.[0];
      if (!file) return;

      if (!ALLOWED_AVATAR_TYPES.has(file.type)) {
        if (errEl) {
          errEl.textContent = 'Invalid file type. Upload a PNG, JPEG, WebP, or GIF image.';
          errEl.hidden = false;
        }
        input.value = '';
        return;
      }
      if (file.size > MAX_AVATAR_BYTES) {
        if (errEl) {
          errEl.textContent = 'Image exceeds 512 KB limit. Choose a smaller file.';
          errEl.hidden = false;
        }
        input.value = '';
        return;
      }

      const reader = new FileReader();
      reader.addEventListener('load', () => {
        const result = typeof reader.result === 'string' ? reader.result : '';
        const safeDataUri = sanitizeUrl(result, { allowDataImage: true });
        if (!safeDataUri) {
          if (errEl) {
            errEl.textContent = 'Unsupported image encoding.';
            errEl.hidden = false;
          }
          return;
        }
        if (errEl) errEl.hidden = true;
        const res = store.updateProfile({ avatar: safeDataUri });
        if (res.ok) {
          showToast('Avatar image updated.');
          render(panel, '#studioAvatarFileInput');
        }
      });
      reader.readAsDataURL(file);
    });

    // Change passcode
    document.getElementById('studioPasscodeForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('studioNewPasscodeInput');
      const errEl = document.getElementById('studioPasscodeError');
      const res = await store.updateStudioPasscode(input?.value || '');
      if (!res.ok) {
        if (errEl) {
          errEl.textContent = res.error || 'Unable to update passcode.';
          errEl.hidden = false;
        }
        return;
      }
      if (errEl) errEl.hidden = true;
      if (input) input.value = '';
      showToast('Studio passcode updated.');
    });

    // Project Add / Edit form
    document.getElementById('studioProjectForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const errEl = document.getElementById('studioProjectError');
      const data = new FormData(form);

      const title = trimNonEmpty(String(data.get('title') || ''));
      const summary = trimNonEmpty(String(data.get('summary') || ''));
      const rawGithub = String(data.get('githubUrl') || '').trim();
      const rawLive = String(data.get('liveUrl') || '').trim();

      if (!title) {
        if (errEl) {
          errEl.textContent = 'Project title cannot be empty.';
          errEl.hidden = false;
        }
        return;
      }
      if (rawGithub && !sanitizeUrl(rawGithub)) {
        if (errEl) {
          errEl.textContent = 'Invalid GitHub URL. Only https:// or http:// URLs are allowed.';
          errEl.hidden = false;
        }
        return;
      }
      if (rawLive && !sanitizeUrl(rawLive)) {
        if (errEl) {
          errEl.textContent = 'Invalid Live URL. Only https:// or http:// URLs are allowed.';
          errEl.hidden = false;
        }
        return;
      }

      const existing = editingProjectSlug ? store.getProjectBySlug(editingProjectSlug) : null;
      const techStack = String(data.get('techStack') || '')
        .split(',')
        .map((s) => trimNonEmpty(s))
        .filter(Boolean);

      const payload = {
        ...(existing || {}),
        title,
        track: String(data.get('track') || 'full-stack'),
        summary: summary || existing?.summary || 'Engineering case study on Vrittant.',
        techStack: techStack.length > 0 ? techStack : existing?.techStack || [],
        githubUrl: rawGithub,
        liveUrl: rawLive,
        caseStudy: {
          ...(existing?.caseStudy || {}),
          problem: trimNonEmpty(String(data.get('problem') || '')) || existing?.caseStudy?.problem || '',
          outcomes: trimNonEmpty(String(data.get('outcomes') || '')) || existing?.caseStudy?.outcomes || '',
        },
      };

      const res = store.upsertProject(payload);
      if (!res.ok) {
        if (errEl) {
          errEl.textContent = res.error || 'Unable to save project.';
          errEl.hidden = false;
        }
        return;
      }

      editingProjectSlug = '';
      showToast(existing ? 'Case study updated.' : 'New case study added.');
      render(panel, '#studioProjTitle');
    });

    // Article Add / Edit form
    document.getElementById('studioArticleForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const errEl = document.getElementById('studioArticleError');
      const data = new FormData(form);
      const title = trimNonEmpty(String(data.get('articleTitle') || ''));
      const summary = trimNonEmpty(String(data.get('articleSummary') || ''));

      if (!title || !summary) {
        if (errEl) {
          errEl.textContent = 'Article title and summary are required.';
          errEl.hidden = false;
        }
        return;
      }

      const existing = editingArticleSlug ? store.getArticleBySlug(editingArticleSlug) : null;
      const res = store.upsertArticle({
        ...(existing || {}),
        title,
        track: String(data.get('articleTrack') || 'ml-ai'),
        summary,
      });
      if (!res.ok) {
        if (errEl) {
          errEl.textContent = res.error || 'Unable to save article.';
          errEl.hidden = false;
        }
        return;
      }

      editingArticleSlug = '';
      showToast(existing ? 'Article updated.' : 'New article added.');
      render(panel, '#studioPostTitle');
    });

    // JSON Import
    document.getElementById('studioImportFileInput')?.addEventListener('change', (e) => {
      const input = e.currentTarget;
      const errEl = document.getElementById('studioImportError');
      const file = input.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.addEventListener('load', () => {
        const text = typeof reader.result === 'string' ? reader.result : '';
        const res = store.importPortfolioJson(text);
        if (!res.ok) {
          if (errEl) {
            errEl.textContent = res.error || 'Invalid portfolio JSON file.';
            errEl.hidden = false;
          }
          input.value = '';
          return;
        }
        if (errEl) errEl.hidden = true;
        showToast('Portfolio JSON imported.');
        render(panel, '#studioImportFileInput');
      });
      reader.readAsText(file);
    });

    // Backend API URL form
    document.getElementById('studioApiUrlForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('studioApiUrlInput');
      const errEl = document.getElementById('studioApiUrlError');
      const res = store.setBackendApiUrl(input?.value || '');
      if (!res.ok) {
        if (errEl) {
          errEl.textContent = res.error || 'Invalid URL.';
          errEl.hidden = false;
        }
        return;
      }
      if (errEl) errEl.hidden = true;
      showToast(res.url ? 'Contact webhook saved.' : 'Contact webhook cleared.');
      render(panel, '#studioApiUrlInput');
    });

    // Delegated button actions inside Studio panel (attach once per panel)
    if (!panel.dataset.studioWired) {
      panel.dataset.studioWired = 'true';
      panel.addEventListener('click', async (e) => {
        const target = e.target;
        if (!(target instanceof Element)) return;
        const actionEl = target.closest('[data-action]');
        if (!actionEl) return;
        const action = actionEl.getAttribute('data-action');
        const slug = actionEl.getAttribute('data-slug') || '';

        if (action === 'close-modal') {
          onClose();
        } else if (action === 'lock-studio') {
          unlocked = false;
          editingProjectSlug = '';
          pendingDeleteProjectSlug = '';
          editingArticleSlug = '';
          pendingDeleteArticleSlug = '';
          pendingResetConfirm = false;
          render(panel, '#studioPasscodeInput');
        } else if (action === 'studio-edit-project') {
          editingProjectSlug = slug;
          pendingDeleteProjectSlug = '';
          render(panel, '#studioProjTitle');
        } else if (action === 'studio-cancel-edit-project') {
          editingProjectSlug = '';
          render(panel, '#studioProjTitle');
        } else if (action === 'studio-delete-project') {
          pendingDeleteProjectSlug = slug;
          render(panel, '[data-action="studio-cancel-delete-project"]');
        } else if (action === 'studio-cancel-delete-project') {
          const prevSlug = pendingDeleteProjectSlug;
          pendingDeleteProjectSlug = '';
          render(
            panel,
            prevSlug ? `[data-action="studio-delete-project"][data-slug="${prevSlug}"]` : '#studioTabContent'
          );
        } else if (action === 'studio-confirm-delete-project') {
          const res = store.deleteProject(slug);
          pendingDeleteProjectSlug = '';
          if (editingProjectSlug === slug) editingProjectSlug = '';
          if (res.ok) showToast('Case study deleted.');
          render(panel, '#studioProjTitle');
        } else if (action === 'studio-edit-article') {
          editingArticleSlug = slug;
          pendingDeleteArticleSlug = '';
          render(panel, '#studioPostTitle');
        } else if (action === 'studio-cancel-edit-article') {
          editingArticleSlug = '';
          render(panel, '#studioPostTitle');
        } else if (action === 'studio-delete-article') {
          pendingDeleteArticleSlug = slug;
          render(panel, '[data-action="studio-cancel-delete-article"]');
        } else if (action === 'studio-cancel-delete-article') {
          const prevSlug = pendingDeleteArticleSlug;
          pendingDeleteArticleSlug = '';
          render(
            panel,
            prevSlug ? `[data-action="studio-delete-article"][data-slug="${prevSlug}"]` : '#studioTabContent'
          );
        } else if (action === 'studio-confirm-delete-article') {
          const res = store.deleteArticle(slug);
          pendingDeleteArticleSlug = '';
          if (editingArticleSlug === slug) editingArticleSlug = '';
          if (res.ok) showToast('Article deleted.');
          render(panel, '#studioPostTitle');
        } else if (action === 'export-json') {
          const json = store.exportPortfolioJson();
          const copied = await copyTextToClipboard(json);
          try {
            const blob = new Blob([json], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'vrittant-portfolio-backup.json';
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
          } catch {
            // Clipboard copy still succeeds in headless/restricted contexts
          }
          showToast(copied ? 'Portfolio JSON exported and copied.' : 'Portfolio JSON exported.');
        } else if (action === 'copy-backend-snippet') {
          const ok = await copyTextToClipboard(HARDENED_BACKEND_SNIPPET);
          showToast(ok ? 'Hardened Express/Nodemailer snippet copied.' : 'Copy failed.');
        } else if (action === 'studio-request-reset') {
          pendingResetConfirm = true;
          render(panel, '[data-action="studio-cancel-reset"]');
        } else if (action === 'studio-cancel-reset') {
          pendingResetConfirm = false;
          render(panel, '[data-action="studio-request-reset"]');
        } else if (action === 'studio-confirm-reset') {
          store.resetToDefaults();
          pendingResetConfirm = false;
          editingProjectSlug = '';
          editingArticleSlug = '';
          showToast('Portfolio reset to verified defaults.');
          render(panel, '[data-action="studio-request-reset"]');
        } else if (action === 'studio-delete-message') {
          const id = actionEl.getAttribute('data-id') || '';
          if (store.deleteMessage(id).ok) {
            showToast('Message removed.');
            render(panel, '#studioTabBackup');
          }
        } else if (action === 'studio-clear-messages') {
          if (store.clearMessages().ok) {
            showToast('Inbox cleared.');
            render(panel, '#studioTabBackup');
          }
        }
      });
    }
  }

  function restoreStudioFocus(panel, focusSelector = '', fallbackId = '') {
    const modal = panel.closest('[role="dialog"]');
    if (modal && modal.hidden) return;

    const candidates = [];
    if (focusSelector) candidates.push(panel.querySelector(focusSelector));
    if (fallbackId) candidates.push(document.getElementById(fallbackId));
    if (!unlocked) {
      candidates.push(document.getElementById('studioPasscodeInput'));
    } else {
      candidates.push(panel.querySelector('[role="tab"][aria-selected="true"]'));
    }
    candidates.push(
      panel.querySelector('button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );

    for (const el of candidates) {
      if (el instanceof HTMLElement && !el.closest('[hidden]') && !el.hasAttribute('hidden')) {
        el.focus();
        return;
      }
    }
  }

  function render(panel, focusSelector = '') {
    if (!panel) return;
    const prevFocusId =
      document.activeElement instanceof HTMLElement && panel.contains(document.activeElement)
        ? document.activeElement.id
        : '';

    if (!unlocked) {
      renderLocked(panel);
      restoreStudioFocus(panel, focusSelector, prevFocusId);
      return;
    }

    const state = store.getState();
    panel.innerHTML = `
      <div class="modal-header">
        <div>
          <h2 id="studioTitle" class="section-title">Author Studio (Unlocked)</h2>
          <p class="section-subtitle">Local Browser Studio &mdash; edits persist in your browser's localStorage.</p>
        </div>
        <div class="studio-item-actions">
          <button type="button" class="btn btn-sm" data-action="lock-studio">${svgIcon('lock', { size: 14 })} Lock Studio</button>
          <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Close Author Studio">
            ${svgIcon('x', { size: 18 })}
          </button>
        </div>
      </div>
      <div class="modal-body">
        <div class="studio-tabs" role="tablist" aria-label="Author Studio sections">
          <button
            type="button"
            role="tab"
            id="studioTabProfile"
            class="pill-btn"
            data-tab="profile"
            aria-selected="${String(activeTab === 'profile')}"
            aria-controls="studioPanelProfile"
          >Profile &amp; Avatar</button>
          <button
            type="button"
            role="tab"
            id="studioTabContent"
            class="pill-btn"
            data-tab="content"
            aria-selected="${String(activeTab === 'content')}"
            aria-controls="studioPanelContent"
          >Projects &amp; Posts</button>
          <button
            type="button"
            role="tab"
            id="studioTabBackup"
            class="pill-btn"
            data-tab="backup"
            aria-selected="${String(activeTab === 'backup')}"
            aria-controls="studioPanelBackup"
          >Backup &amp; Inbox (${state.messages.length})</button>
        </div>

        ${renderProfileTab(state.profile)}
        ${renderContentTab(state.projects, state.articles)}
        ${renderBackupTab(state)}
      </div>
    `;

    wireUnlockedEvents(panel);
    restoreStudioFocus(panel, focusSelector, prevFocusId);
  }

  return {
    render,
    isUnlocked: () => unlocked,
    lock: () => {
      unlocked = false;
    },
  };
}

__exports.createAuthorStudio = createAuthorStudio;
  },
  'src/main.js': function(__exports, __require) {
const { createStore } = __require('src/state/store.js');
const {
  clearRoute,
  initRouter,
  navigateToPost,
  navigateToProject,
  navigateToTrack,
  parseRoute,
  replaceRoute,
  updateDocumentTitle,
} = __require('src/state/router.js');
const { escapeHtml } = __require('src/utils/sanitize.js');
const {
  buildShareUrl,
  copyTextToClipboard,
  nativeShare,
  projectToMarkdown,
} = __require('src/utils/share.js');
const { initHeader, syncSearchInputs, toggleTheme } = __require('src/components/Header.js');
const { renderHero, renderJourney, renderTechMatrix } = __require('src/components/HeroAndSidebar.js');
const { renderFeed, renderFilterControls } = __require('src/components/ChronicleFeed.js');
const { selectArchitectureNode } = __require('src/components/ArchitectureSvg.js');
const { renderCaseStudyReader } = __require('src/components/CaseStudyReader.js');
const { renderArticleReader } = __require('src/components/ArticleReader.js');
const { renderCommandPalette } = __require('src/components/CommandPalette.js');
const {
  initContactSection,
  renderContactSidebar,
  syncMailtoFallback,
} = __require('src/components/ContactSection.js');
const { createAuthorStudio } = __require('src/components/AuthorStudio.js');

function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function getFocusableElements(root) {
  if (!root) return [];
  return Array.from(
    root.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => {
    if (el.hasAttribute('hidden')) return false;
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden' && !el.closest('[hidden]');
  });
}

function isEditableFocused() {
  const active = document.activeElement;
  if (!(active instanceof HTMLElement)) return false;
  const tag = active.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active.isContentEditable;
}

function initApp() {
  const store = createStore();
  let lastTriggerEl = null;
  let activeModalId = null;

  function closeAllModals(restoreFocus = true) {
    for (const id of ['caseStudyModal', 'articleModal', 'commandPaletteModal', 'studioModal']) {
      const el = document.getElementById(id);
      if (el) el.hidden = true;
    }
    document.body.classList.remove('modal-open');
    activeModalId = null;
    if (restoreFocus && lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function openModal(modalId) {
    if (!activeModalId && document.activeElement instanceof HTMLElement) {
      lastTriggerEl = document.activeElement;
    }
    closeAllModals(false);
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    activeModalId = modalId;
    const focusables = getFocusableElements(modal);
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  }

  function syncRouteAfterModalClose() {
    replaceRoute({ track: store.getState().filters.track });
  }

  const authorStudio = createAuthorStudio(store, showToast, () => {
    closeAllModals(true);
    syncRouteAfterModalClose();
    updateDocumentTitle(null, 'home');
  });

  function openCaseStudy(slug, { syncUrl = true } = {}) {
    const project = store.getProjectBySlug(slug);
    if (!project) return;
    const panel = document.getElementById('caseStudyPanel');
    if (!panel) return;

    renderCaseStudyReader(panel, project, store);
    openModal('caseStudyModal');
    if (syncUrl) navigateToProject(project.slug);
    updateDocumentTitle(project, 'project');
  }

  function openArticle(slug, { syncUrl = true } = {}) {
    const post = store.getArticleBySlug(slug);
    if (!post) return;
    const panel = document.getElementById('articlePanel');
    if (!panel) return;

    renderArticleReader(panel, post, store);
    openModal('articleModal');
    if (syncUrl) navigateToPost(post.slug);
    updateDocumentTitle(post, 'post');
  }

  function openCommandPalette() {
    const panel = document.getElementById('commandPalettePanel');
    if (!panel) return;
    renderCommandPalette(panel, store);
    openModal('commandPaletteModal');
    document.getElementById('paletteSearchInput')?.focus();
  }

  function openStudioModal() {
    const panel = document.getElementById('studioPanel');
    if (!panel) return;
    authorStudio.render(panel);
    openModal('studioModal');
  }

  function renderAllSections() {
    const state = store.getState();
    renderHero(document.getElementById('heroContent'), state);
    renderFilterControls(store);
    renderFeed(
      document.getElementById('chronicleFeed'),
      document.getElementById('emptyFeedState'),
      store
    );
    renderTechMatrix(document.getElementById('techMatrix'), state);
    renderJourney(document.getElementById('journeyGrid'), state);
    renderContactSidebar(document.getElementById('contactDetailsCard'), state);
  }

  function handleRoute(route) {
    if (route.studio) {
      openStudioModal();
      return;
    }
    if (route.type === 'project' && route.slug) {
      openCaseStudy(route.slug, { syncUrl: false });
      return;
    }
    if (route.type === 'post' && route.slug) {
      openArticle(route.slug, { syncUrl: false });
      return;
    }
    if (route.type === 'track' && route.track) {
      store.setTrack(route.track);
    } else if (route.type === 'home' && store.getState().filters.track !== 'all') {
      store.setTrack('all');
    }
    closeAllModals(false);
    updateDocumentTitle(null, 'home');
  }

  store.subscribe(renderAllSections);

  initHeader(store);
  initContactSection(store, showToast);

  // Delegated click handler (supports both HTMLElement and inline SVGElement targets)
  document.addEventListener('click', async (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    // Backdrop click closes active modal
    if (activeModalId && target.id === activeModalId) {
      const wasContentModal =
        activeModalId === 'caseStudyModal' ||
        activeModalId === 'articleModal' ||
        activeModalId === 'studioModal';
      closeAllModals(true);
      if (wasContentModal) {
        syncRouteAfterModalClose();
        updateDocumentTitle(null, 'home');
      }
      return;
    }

    // Interactive SVG architecture node click
    const archNode = target.closest('[data-arch-node]');
    if (archNode) {
      const slug = archNode.getAttribute('data-project') || '';
      const nodeId = archNode.getAttribute('data-node-id') || '';
      const proj = store.getProjectBySlug(slug);
      if (proj) selectArchitectureNode(proj, nodeId);
      return;
    }

    const actionEl = target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.getAttribute('data-action');

    if (action === 'select-track') {
      const track = actionEl.getAttribute('data-track') || 'all';
      store.setTrack(track);
      navigateToTrack(track);
    } else if (action === 'select-content-type') {
      store.setContentType(actionEl.getAttribute('data-content-type') || 'all');
    } else if (action === 'filter-tag') {
      const tag = actionEl.getAttribute('data-tag') || actionEl.getAttribute('data-skill') || '';
      store.setActiveTag(tag);
      document.getElementById('chronicles')?.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'palette-filter-tag') {
      const tag = actionEl.getAttribute('data-tag') || '';
      closeAllModals(false);
      store.setActiveTag(tag);
      document.getElementById('chronicles')?.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'clear-tag') {
      store.setActiveTag(store.getState().filters.activeTag);
    } else if (action === 'clear-search') {
      syncSearchInputs('');
      store.setSearchQuery('');
    } else if (action === 'reset-filters') {
      syncSearchInputs('');
      store.resetFilters();
      clearRoute();
    } else if (action === 'open-project' || action === 'prev-project' || action === 'next-project') {
      if (!activeModalId && actionEl instanceof HTMLElement) lastTriggerEl = actionEl;
      openCaseStudy(actionEl.getAttribute('data-slug') || '');
    } else if (action === 'open-article') {
      if (!activeModalId && actionEl instanceof HTMLElement) lastTriggerEl = actionEl;
      openArticle(actionEl.getAttribute('data-slug') || '');
    } else if (action === 'close-modal') {
      const wasContentModal =
        activeModalId === 'caseStudyModal' ||
        activeModalId === 'articleModal' ||
        activeModalId === 'studioModal';
      closeAllModals(true);
      if (wasContentModal) {
        syncRouteAfterModalClose();
        updateDocumentTitle(null, 'home');
      }
    } else if (action === 'toggle-bookmark') {
      const slug = actionEl.getAttribute('data-slug') || '';
      const saved = store.toggleBookmark(slug);
      showToast(saved ? 'Saved to bookmarks.' : 'Removed from bookmarks.');
    } else if (action === 'share-project') {
      const slug = actionEl.getAttribute('data-slug') || '';
      const url = buildShareUrl({ type: 'project', slug });
      const ok = await copyTextToClipboard(url);
      showToast(ok ? `Copied case study link: ?project=${slug}` : url);
    } else if (action === 'share-article') {
      const slug = actionEl.getAttribute('data-slug') || '';
      const url = buildShareUrl({ type: 'post', slug });
      const ok = await copyTextToClipboard(url);
      showToast(ok ? `Copied article link: ?post=${slug}` : url);
    } else if (action === 'copy-portfolio-link') {
      if (activeModalId === 'commandPaletteModal') closeAllModals(false);
      const ok = await copyTextToClipboard(buildShareUrl({}));
      showToast(ok ? 'Portfolio link copied to clipboard.' : 'Copy failed.');
    } else if (action === 'copy-share-url') {
      const ok = await copyTextToClipboard(actionEl.getAttribute('data-url') || '');
      showToast(ok ? 'Share link copied to clipboard.' : 'Copy failed.');
    } else if (action === 'native-share') {
      const proj = store.getProjectBySlug(actionEl.getAttribute('data-slug') || '');
      if (proj) {
        const url = buildShareUrl({ type: 'project', slug: proj.slug });
        const res = await nativeShare({ title: proj.title, text: proj.summary, url });
        if (res.unsupported) {
          const ok = await copyTextToClipboard(url);
          if (ok) showToast('Share link copied to clipboard.');
        }
      }
    } else if (action === 'copy-markdown') {
      const proj = store.getProjectBySlug(actionEl.getAttribute('data-slug') || '');
      if (proj) {
        const md = projectToMarkdown(proj, buildShareUrl({ type: 'project', slug: proj.slug }));
        const ok = await copyTextToClipboard(md);
        showToast(ok ? 'Case study Markdown copied.' : 'Copy failed.');
      }
    } else if (action === 'print-case-study') {
      window.print();
    } else if (action === 'copy-code') {
      const post = store.getArticleBySlug(actionEl.getAttribute('data-post') || '');
      const idx = Number(actionEl.getAttribute('data-sec'));
      const content = post?.sections?.[idx]?.code?.content || '';
      if (content) {
        const ok = await copyTextToClipboard(content);
        showToast(ok ? 'Code snippet copied.' : 'Copy failed.');
      }
    } else if (action === 'copy-email') {
      const ok = await copyTextToClipboard(store.getState().profile.email);
      showToast(ok ? 'Email address copied.' : 'Copy failed.');
    } else if (action === 'contact-preset') {
      const subj = document.getElementById('contactSubject');
      if (subj) {
        subj.value = actionEl.getAttribute('data-subject') || '';
        syncMailtoFallback(store);
        subj.focus();
      }
    } else if (action === 'open-command-palette') {
      if (actionEl instanceof HTMLElement) lastTriggerEl = actionEl;
      openCommandPalette();
    } else if (action === 'toggle-theme-palette') {
      toggleTheme();
      closeAllModals(true);
    } else if (action === 'jump-contact') {
      closeAllModals(false);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'open-studio') {
      if (!activeModalId && actionEl instanceof HTMLElement) lastTriggerEl = actionEl;
      openStudioModal();
    }
  });

  // Keyboard shortcuts, SVG node inspection, & modal focus traps
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCommandPalette();
      return;
    }

    if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !activeModalId && !isEditableFocused()) {
      e.preventDefault();
      openCommandPalette();
      return;
    }

    if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      openStudioModal();
      return;
    }

    // Keyboard activation (Enter / Space) for inline SVG architecture nodes
    const target = e.target;
    if (target instanceof Element) {
      const archNode = target.closest('[data-arch-node]');
      if (archNode && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        const slug = archNode.getAttribute('data-project') || '';
        const nodeId = archNode.getAttribute('data-node-id') || '';
        const proj = store.getProjectBySlug(slug);
        if (proj) selectArchitectureNode(proj, nodeId);
        return;
      }
    }

    if (e.key === 'Escape' && activeModalId) {
      const wasContentModal =
        activeModalId === 'caseStudyModal' ||
        activeModalId === 'articleModal' ||
        activeModalId === 'studioModal';
      closeAllModals(true);
      if (wasContentModal) {
        syncRouteAfterModalClose();
        updateDocumentTitle(null, 'home');
      }
      return;
    }

    // ArrowLeft / ArrowRight case study navigation inside #caseStudyModal
    if (
      activeModalId === 'caseStudyModal' &&
      (e.key === 'ArrowLeft' || e.key === 'ArrowRight') &&
      !isEditableFocused()
    ) {
      const actionName = e.key === 'ArrowRight' ? 'next-project' : 'prev-project';
      const navBtn = document.querySelector(`#caseStudyModal [data-action="${actionName}"]`);
      const nextSlug = navBtn?.getAttribute('data-slug') || '';
      if (nextSlug) {
        e.preventDefault();
        openCaseStudy(nextSlug);
      }
      return;
    }

    if (e.key === 'Tab' && activeModalId) {
      const modal = document.getElementById(activeModalId);
      const focusables = getFocusableElements(modal);
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeEl = document.activeElement;
      if (!modal || !modal.contains(activeEl)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && activeEl === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && activeEl === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Expose safe read-only slug helper in case footer copyright needs dynamic escaping
  const footerYear = document.getElementById('footerYear');
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }
  const footerOwner = document.getElementById('footerOwner');
  if (footerOwner) {
    const ownerName = escapeHtml(store.getState().profile.name);
    footerOwner.innerHTML = `&copy; <span id="footerYear">${new Date().getFullYear()}</span> ${ownerName} &middot; Vrittant (वृत्तान्त)`;
  }

  renderAllSections();
  initRouter(handleRoute);
  handleRoute(parseRoute());
}

if (typeof globalThis.document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}

__exports.initApp = initApp;
  }
  };
  var __cache = {};
  function __require(id) {
    if (__cache[id]) return __cache[id];
    var factory = __modules[id];
    if (!factory) throw new Error('Module not found: ' + id);
    var exports = {};
    __cache[id] = exports;
    factory(exports, __require);
    return exports;
  }
  __require('src/main.js');
})();
