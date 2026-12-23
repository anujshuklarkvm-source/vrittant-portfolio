import { DEFAULT_PROFILE } from '../data/profile.js';
import { DEFAULT_PROJECTS } from '../data/projects.js';
import { DEFAULT_ARTICLES } from '../data/articles.js';
import { sanitizeUrl, slugify, trimNonEmpty } from '../utils/sanitize.js';

export const STORAGE_KEYS = {
  PROFILE: 'vrittant_profile_v2',
  PROJECTS: 'vrittant_projects_v2',
  ARTICLES: 'vrittant_articles_v2',
  MESSAGES: 'vrittant_messages_v2',
  BOOKMARKS: 'vrittant_bookmarks_v2',
  THEME: 'vrittant_theme_v2',
  API_URL: 'vrittant_api_url_v2',
};

export const HARDENED_BACKEND_SNIPPET = `// server.js — Hardened Express + Nodemailer Contact Endpoint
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
export function safeJsonParse(raw, fallback) {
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

export function normalizeTrack(rawTrack, fallback = 'full-stack') {
  const key = trimNonEmpty(rawTrack).toLowerCase();
  return TRACK_ALIASES[key] || fallback;
}

export function normalizeProfile(raw) {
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

export function normalizeProject(raw, index = 0) {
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

export function normalizeArticle(raw, index = 0) {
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

export function createStore(providedStorage) {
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

    hydrateCloudProfile(rawProfile) {
      if (!rawProfile || typeof rawProfile !== 'object') return;
      const next = normalizeProfile(rawProfile);
      state.profile = next;
      safeWrite(storage, STORAGE_KEYS.PROFILE, next);
      notify();
    },

    hydrateCloudProjects(rawProjects) {
      if (!Array.isArray(rawProjects)) return;
      const next = rawProjects.map((p, i) => normalizeProject(p, i)).filter(Boolean);
      state.projects = next;
      safeWrite(storage, STORAGE_KEYS.PROJECTS, next);
      notify();
    },

    hydrateCloudArticles(rawArticles) {
      if (!Array.isArray(rawArticles)) return;
      const next = rawArticles.map((a, i) => normalizeArticle(a, i)).filter(Boolean);
      state.articles = next;
      safeWrite(storage, STORAGE_KEYS.ARTICLES, next);
      notify();
    },

    hydrateCloudMessages(rawMessages) {
      if (!Array.isArray(rawMessages)) return;
      const next = rawMessages.map((m) => normalizeMessage(m)).filter(Boolean);
      state.messages = next;
      safeWrite(storage, STORAGE_KEYS.MESSAGES, next);
      notify();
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
