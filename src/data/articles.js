/**
 * 5 grounded Vrittant technical blog articles linked bidirectionally to verified projects.
 * Zero fabricated performance metrics or unrelated topics.
 */

export const DEFAULT_ARTICLES = [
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
        body: 'In production ML pipelines, labeled outcomes often arrive days or weeks after an inference call, or never arrive for rejected transactions. Waiting for delayed accuracy drops hides upstream schema shifts, broken ETL joins, or seasonal covariate drift. Auditing incoming feature distributions directly against saved training baselines provides an immediate early-warning signal.',
      },
      {
        heading: 'Pairing Kolmogorov-Smirnov (KS) with Population Stability Index (PSI)',
        body: 'The two-sample KS test compares empirical cumulative distribution functions without fixed binning, making it sensitive to shape shifts in continuous features. PSI complements KS by binning both baseline and live slices into quantiles and measuring log-odds shift magnitude, which remains easy to track across monitoring windows once zero-count bins are smoothed.',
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
        body: 'SlowAPI caps per-client request frequency at the FastAPI route boundary, while Tenacity wraps only transient upstream errors with exponential backoff and random jitter to avoid retry storms when upstream providers recover.',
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
        body: 'Unlike global feature importance, which averages across an entire training set, SHAP TreeExplainer computes exact additive contributions for each individual patient record. Ayur-Ganit bundles the top positive and negative risk drivers directly into the FastAPI prediction payload.',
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
