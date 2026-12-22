/**
 * 11 verified Full-Stack, Machine Learning, Data & MLOps, and Backend Systems projects
 * extracted from Anuj Shukla's resumes without fabricated metrics or unverified URLs.
 */

export const TRACK_METADATA = [
  { id: 'all', label: 'All Chronicles' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'ml-ai', label: 'ML & AI' },
  { id: 'mlops-data', label: 'Data & MLOps' },
  { id: 'backend', label: 'Backend Systems' },
];

export const DEFAULT_PROJECTS = [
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
