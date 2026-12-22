import { TRACK_METADATA } from './data/projects.js';
import { HARDENED_BACKEND_SNIPPET, createStore } from './state/store.js';
import {
  clearRoute,
  initRouter,
  navigateToPost,
  navigateToProject,
  navigateToTrack,
  parseRoute,
  updateDocumentTitle,
} from './state/router.js';
import { escapeHtml, sanitizeUrl, trimNonEmpty } from './utils/sanitize.js';
import { renderAvatarHtml, svgIcon } from './utils/icons.js';
import {
  buildShareUrl,
  buildSocialShareUrls,
  copyTextToClipboard,
  nativeShare,
  projectToMarkdown,
} from './utils/share.js';

const TRACK_LABELS = {
  'full-stack': 'Full-Stack',
  'ml-ai': 'ML & AI',
  'mlops-data': 'Data & MLOps',
  backend: 'Backend Systems',
};

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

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
  ).filter((el) => !el.hasAttribute('hidden') && el.offsetParent !== null);
}

export function initApp() {
  const store = createStore();
  let lastTriggerEl = null;
  let activeModalId = null;
  let activeArchNodeId = null;
  let studioUnlocked = false;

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

  function renderHero() {
    const host = document.getElementById('heroContent');
    if (!host) return;
    const { profile, projects, articles } = store.getState();
    const safeGithub = sanitizeUrl(profile.github);
    const safeLinkedin = sanitizeUrl(profile.linkedin);

    host.innerHTML = `
      <div class="hero-identity">
        <div class="avatar-frame">${renderAvatarHtml(profile, { size: 88 })}</div>
        <div>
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

  function renderFilterControls() {
    const { filters } = store.getState();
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
      tagIndicator.innerHTML = filters.activeTag
        ? `<button type="button" class="badge badge-tech" data-action="clear-tag">Tag: ${escapeHtml(filters.activeTag)} &times;</button>`
        : '';
    }
  }

  function renderFeed() {
    const feed = document.getElementById('chronicleFeed');
    const emptyState = document.getElementById('emptyFeedState');
    if (!feed || !emptyState) return;

    const projects = store.getFilteredProjects();
    const articles = store.getFilteredArticles();

    if (projects.length === 0 && articles.length === 0) {
      feed.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    const projectCards = projects.map((proj) => {
      const bookmarked = store.isBookmarked(proj.slug);
      const trackLabel = TRACK_LABELS[proj.track] || proj.track;
      const stackHtml = (proj.techStack || [])
        .slice(0, 5)
        .map(
          (tech) =>
            `<button type="button" class="badge badge-tech" data-action="filter-tag" data-tag="${escapeHtml(tech)}">${escapeHtml(tech)}</button>`
        )
        .join('');

      return `
        <article class="card chronicle-card" data-project-slug="${escapeHtml(proj.slug)}">
          <div>
            <div class="card-meta-top">
              <span class="badge badge-track">${escapeHtml(trackLabel)}</span>
              <span>${escapeHtml(proj.readingTime)} &middot; ${escapeHtml(proj.date)}</span>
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
              <div class="hero-cta-row" style="margin-top:0">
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
            `<button type="button" class="badge badge-tech" data-action="filter-tag" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`
        )
        .join('');

      return `
        <article class="card chronicle-card" data-post-slug="${escapeHtml(post.slug)}">
          <div>
            <div class="card-meta-top">
              <span class="badge badge-article">${svgIcon('book', { size: 12 })} Tech Note</span>
              <span>${escapeHtml(post.readingTime)} &middot; ${escapeHtml(post.date)}</span>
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

    feed.innerHTML = [...projectCards, ...articleCards].join('');
  }

  function renderTechMatrix() {
    const grid = document.getElementById('techMatrixGrid');
    if (!grid) return;
    const { profile } = store.getState();

    grid.innerHTML = (profile.skillsByCategory || [])
      .map(
        (cat) => `
        <div class="card matrix-card">
          <h3>${escapeHtml(cat.group)}</h3>
          <div class="tech-row">
            ${(cat.items || [])
              .map(
                (skill) =>
                  `<button type="button" class="badge badge-tech" data-action="filter-tag" data-tag="${escapeHtml(skill)}">${escapeHtml(skill)}</button>`
              )
              .join('')}
          </div>
        </div>`
      )
      .join('');
  }

  function renderJourney() {
    const grid = document.getElementById('journeyGrid');
    if (!grid) return;
    const { profile } = store.getState();

    grid.innerHTML = `
      <div class="card timeline-card">
        <h3>${svgIcon('graduationCap', { size: 18 })} Education</h3>
        <ul class="timeline-list">
          ${(profile.education || [])
            .map(
              (edu) => `
              <li class="timeline-item">
                <h4>${escapeHtml(edu.degree)}</h4>
                <p class="timeline-meta">${escapeHtml(edu.institution)} &middot; ${escapeHtml(edu.period)} &middot; ${escapeHtml(edu.score)}</p>
                <p class="timeline-desc">${escapeHtml(edu.details)}</p>
              </li>`
            )
            .join('')}
        </ul>
      </div>
      <div class="card timeline-card">
        <h3>${svgIcon('award', { size: 18 })} Leadership &amp; Training</h3>
        <ul class="timeline-list">
          ${(profile.leadership || [])
            .map(
              (item) => `
              <li class="timeline-item">
                <h4>${escapeHtml(item.title)}</h4>
                <p class="timeline-meta">${escapeHtml(item.period)}</p>
                <p class="timeline-desc">${escapeHtml(item.summary)}</p>
              </li>`
            )
            .join('')}
          ${(profile.certifications || [])
            .map(
              (cert) => `
              <li class="timeline-item">
                <h4>${escapeHtml(cert.title)}</h4>
                <p class="timeline-meta">${escapeHtml(cert.issuer)}</p>
              </li>`
            )
            .join('')}
        </ul>
      </div>
    `;
  }

  function renderContactSidebar() {
    const card = document.getElementById('contactDetailsCard');
    if (!card) return;
    const { profile, backendApiUrl } = store.getState();

    card.innerHTML = `
      <h3>Direct Engineering Contact</h3>
      <p class="section-subtitle">${escapeHtml(profile.availability)}</p>
      <div class="modal-body">
        <div class="meta-inline">${svgIcon('mapPin', { size: 16 })} <span>${escapeHtml(profile.location)}</span></div>
        <div class="meta-inline">${svgIcon('mail', { size: 16 })} <a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a></div>
        <div class="meta-inline">${svgIcon('phone', { size: 16 })} <span>${escapeHtml(profile.phone)}</span></div>
        <div class="hero-cta-row">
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
    if (!lastTriggerEl && document.activeElement instanceof HTMLElement) {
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

  function openCaseStudy(slug, { syncUrl = true } = {}) {
    const project = store.getProjectBySlug(slug);
    if (!project) return;
    const panel = document.getElementById('caseStudyPanel');
    if (!panel) return;

    const shareUrl = buildShareUrl({ type: 'project', slug: project.slug });
    const social = buildSocialShareUrls({
      title: project.title,
      summary: project.summary,
      url: shareUrl,
    });
    const nodes = project.architecture?.nodes || [];
    activeArchNodeId = nodes[0]?.id || null;
    const selectedNode = nodes[0] || null;
    const cs = project.caseStudy || {};

    panel.innerHTML = `
      <div class="modal-header">
        <div>
          <span class="badge badge-track">${escapeHtml(TRACK_LABELS[project.track] || project.track)}</span>
          <h2 id="caseStudyTitle" class="section-title" style="margin-top:0.4rem">${escapeHtml(project.title)}</h2>
          <p class="section-subtitle">${escapeHtml(project.readingTime)} &middot; ${escapeHtml(project.date)}</p>
        </div>
        <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Close case study">
          ${svgIcon('x', { size: 18 })}
        </button>
      </div>
      <div class="modal-body">
        <div class="hero-cta-row" style="margin-top:0">
          <button type="button" class="btn btn-primary btn-sm" data-action="copy-share-url" data-url="${escapeHtml(shareUrl)}">${svgIcon('link', { size: 14 })} Copy Share Link</button>
          <button type="button" class="btn btn-sm" data-action="native-share" data-slug="${escapeHtml(project.slug)}">${svgIcon('share', { size: 14 })} Share</button>
          <a href="${escapeHtml(social.linkedin)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">LinkedIn</a>
          <a href="${escapeHtml(social.x)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">X</a>
          <a href="${escapeHtml(social.whatsapp)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">WhatsApp</a>
          <button type="button" class="btn btn-sm" data-action="copy-markdown" data-slug="${escapeHtml(project.slug)}">${svgIcon('copy', { size: 14 })} Copy Markdown</button>
          <button type="button" class="btn btn-sm" data-action="print-case-study">${svgIcon('printer', { size: 14 })} Print PDF</button>
        </div>

        <div>
          <h3>Problem Statement</h3>
          <p>${escapeHtml(cs.problem)}</p>
        </div>

        ${
          nodes.length > 0
            ? `<div class="arch-diagram">
                <h3>System Architecture Flow</h3>
                <div class="arch-nodes-row">
                  ${nodes
                    .map(
                      (node, idx) => `
                      <button
                        type="button"
                        class="arch-node-btn"
                        data-action="select-arch-node"
                        data-project="${escapeHtml(project.slug)}"
                        data-node="${escapeHtml(node.id)}"
                        aria-pressed="${String(idx === 0)}"
                      >
                        <span class="arch-node-protocol">${escapeHtml(node.protocol)}</span>
                        <strong>${escapeHtml(node.label)}</strong>
                      </button>`
                    )
                    .join('')}
                </div>
                <div class="arch-inspector" id="archNodeInspector" aria-live="polite">
                  ${selectedNode ? `<strong>${escapeHtml(selectedNode.label)}:</strong> ${escapeHtml(selectedNode.role)}` : ''}
                </div>
              </div>`
            : ''
        }

        <div>
          <h3>Architecture &amp; Approach</h3>
          <p>${escapeHtml(cs.approach)}</p>
        </div>

        ${
          Array.isArray(cs.decisions) && cs.decisions.length > 0
            ? `<div>
                <h3>Key Engineering Decisions</h3>
                <table class="decision-table">
                  <thead><tr><th>Decision</th><th>Chosen</th><th>Alternative Rejected</th></tr></thead>
                  <tbody>
                    ${cs.decisions
                      .map(
                        (d) =>
                          `<tr><td>${escapeHtml(d.decision)}</td><td>${escapeHtml(d.chosen)}</td><td>${escapeHtml(d.rejected)}</td></tr>`
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>`
            : ''
        }

        <div>
          <h3>Challenges &amp; Trade-offs</h3>
          <p>${escapeHtml(cs.challenges)}</p>
        </div>

        <div>
          <h3>Verified Outcomes</h3>
          <p>${escapeHtml(cs.outcomes)}</p>
          ${cs.limitations ? `<p class="timeline-desc"><strong>Scope &amp; Limitations:</strong> ${escapeHtml(cs.limitations)}</p>` : ''}
        </div>
      </div>
      <div class="modal-footer">
        <div class="tech-row">
          ${(project.techStack || []).map((t) => `<span class="badge badge-tech">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div>
          ${
            project.githubUrl
              ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">${svgIcon('github', { size: 15 })} View Repository</a>`
              : `<span class="timeline-desc">Repository link configurable in Author Studio</span>`
          }
        </div>
      </div>
    `;

    openModal('caseStudyModal');
    if (syncUrl) navigateToProject(project.slug);
    updateDocumentTitle(project, 'project');
  }

  function openArticle(slug, { syncUrl = true } = {}) {
    const post = store.getArticleBySlug(slug);
    if (!post) return;
    const panel = document.getElementById('articlePanel');
    if (!panel) return;
    const shareUrl = buildShareUrl({ type: 'post', slug: post.slug });
    const relatedProj = post.relatedProjectSlug ? store.getProjectBySlug(post.relatedProjectSlug) : null;

    panel.innerHTML = `
      <div class="modal-header">
        <div>
          <span class="badge badge-article">Technical Chronicle</span>
          <h2 id="articleTitle" class="section-title" style="margin-top:0.4rem">${escapeHtml(post.title)}</h2>
          <p class="section-subtitle">${escapeHtml(post.readingTime)} &middot; ${escapeHtml(post.date)}</p>
        </div>
        <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Close article">
          ${svgIcon('x', { size: 18 })}
        </button>
      </div>
      <div class="modal-body">
        <div class="hero-cta-row" style="margin-top:0">
          <button type="button" class="btn btn-primary btn-sm" data-action="copy-share-url" data-url="${escapeHtml(shareUrl)}">${svgIcon('link', { size: 14 })} Copy Article Link</button>
          ${
            relatedProj
              ? `<button type="button" class="btn btn-sm" data-action="open-project" data-slug="${escapeHtml(relatedProj.slug)}">${svgIcon('layers', { size: 14 })} Open Project: ${escapeHtml(relatedProj.title)}</button>`
              : ''
          }
        </div>
        ${(post.sections || [])
          .map(
            (sec, idx) => `
            <section>
              <h3>${escapeHtml(sec.heading)}</h3>
              <p>${escapeHtml(sec.body)}</p>
              ${
                sec.code
                  ? `<div>
                      <button type="button" class="btn btn-sm" data-action="copy-code" data-post="${escapeHtml(post.slug)}" data-sec="${idx}">${svgIcon('copy', { size: 14 })} Copy ${escapeHtml(sec.code.lang)} snippet</button>
                      <pre class="code-block"><code>${escapeHtml(sec.code.content)}</code></pre>
                    </div>`
                  : ''
              }
            </section>`
          )
          .join('')}
      </div>
    `;

    openModal('articleModal');
    if (syncUrl) navigateToPost(post.slug);
    updateDocumentTitle(post, 'post');
  }

  function openCommandPalette() {
    const panel = document.getElementById('commandPalettePanel');
    if (!panel) return;
    const { projects, articles } = store.getState();

    const renderPaletteItems = (query = '') => {
      const q = trimNonEmpty(query).toLowerCase();
      const projMatches = projects.filter(
        (p) => !q || p.title.toLowerCase().includes(q) || p.techStack.join(' ').toLowerCase().includes(q)
      );
      const postMatches = articles.filter(
        (a) => !q || a.title.toLowerCase().includes(q) || a.tags.join(' ').toLowerCase().includes(q)
      );

      const listEl = document.getElementById('paletteResults');
      if (!listEl) return;
      listEl.innerHTML = [
        ...projMatches.slice(0, 6).map(
          (p) => `<button type="button" class="btn" style="justify-content:space-between;width:100%" data-action="open-project" data-slug="${escapeHtml(p.slug)}"><span>${escapeHtml(p.title)}</span><span class="badge badge-track">Case Study</span></button>`
        ),
        ...postMatches.slice(0, 4).map(
          (a) => `<button type="button" class="btn" style="justify-content:space-between;width:100%" data-action="open-article" data-slug="${escapeHtml(a.slug)}"><span>${escapeHtml(a.title)}</span><span class="badge badge-article">Article</span></button>`
        ),
      ].join('') || '<p class="timeline-desc">No matching case studies or articles.</p>';
    };

    panel.innerHTML = `
      <div class="modal-header">
        <h2 id="commandPaletteTitle" class="section-title">Quick Navigation</h2>
        <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Close command palette">${svgIcon('x', { size: 18 })}</button>
      </div>
      <div class="modal-body">
        <div class="field-group">
          <label for="paletteSearchInput" class="field-label">Jump to a Case Study or Chronicle</label>
          <input id="paletteSearchInput" type="search" class="field-input" placeholder="Type project, technology, or article..." autocomplete="off" />
        </div>
        <div id="paletteResults" class="form-grid"></div>
      </div>
    `;

    openModal('commandPaletteModal');
    renderPaletteItems('');
    const input = document.getElementById('paletteSearchInput');
    if (input) {
      input.focus();
      input.addEventListener('input', (e) => renderPaletteItems(e.target.value));
    }
  }

  function openStudioModal() {
    const panel = document.getElementById('studioPanel');
    if (!panel) return;
    const { messages } = store.getState();

    if (!studioUnlocked) {
      panel.innerHTML = `
        <div class="modal-header">
          <h2 id="studioTitle" class="section-title">Author Studio</h2>
          <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Close Author Studio">${svgIcon('x', { size: 18 })}</button>
        </div>
        <div class="modal-body">
          <p class="timeline-desc">Local browser authoring studio (persists drafts to localStorage).</p>
          <form id="studioUnlockForm" class="form-grid">
            <div class="field-group">
              <label for="studioPasscodeInput" class="field-label">Passcode</label>
              <input id="studioPasscodeInput" type="password" class="field-input" required placeholder="Enter studio passcode" autocomplete="current-password" />
            </div>
            <p id="studioAuthError" class="field-error" hidden></p>
            <button type="submit" class="btn btn-primary">${svgIcon('unlock', { size: 16 })} Unlock Studio</button>
          </form>
        </div>
      `;
    } else {
      panel.innerHTML = `
        <div class="modal-header">
          <h2 id="studioTitle" class="section-title">Author Studio (Unlocked)</h2>
          <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Close Author Studio">${svgIcon('x', { size: 18 })}</button>
        </div>
        <div class="modal-body">
          <div class="hero-cta-row" style="margin-top:0">
            <button type="button" class="btn btn-primary btn-sm" data-action="export-json">${svgIcon('download', { size: 14 })} Export Portfolio JSON</button>
            <button type="button" class="btn btn-sm" data-action="copy-backend-snippet">${svgIcon('code', { size: 14 })} Copy Hardened Backend Snippet</button>
            <button type="button" class="btn btn-sm" data-action="lock-studio">${svgIcon('lock', { size: 14 })} Lock Studio</button>
          </div>
          <div>
            <h3>Saved Contact Messages (${messages.length})</h3>
            ${
              messages.length === 0
                ? '<p class="timeline-desc">No visitor messages stored locally yet.</p>'
                : messages
                    .map(
                      (m) => `
                      <div class="card" style="padding:0.85rem;margin-top:0.5rem">
                        <strong>${escapeHtml(m.subject)}</strong> &mdash; ${escapeHtml(m.name)} (${escapeHtml(m.email)})
                        <p class="timeline-desc" style="margin-top:0.35rem">${escapeHtml(m.message)}</p>
                      </div>`
                    )
                    .join('')
            }
          </div>
        </div>
      `;
    }

    openModal('studioModal');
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
    }
    closeAllModals(false);
    updateDocumentTitle(null, 'home');
  }

  // Subscribe state updates
  store.subscribe(() => {
    renderHero();
    renderFilterControls();
    renderFeed();
    renderTechMatrix();
    renderJourney();
    renderContactSidebar();
  });

  // Search listeners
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

  // Theme toggle
  document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);

  // Contact form
  const contactForm = document.getElementById('contactForm');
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
        errorEl.textContent = 'Please fill in your name, a valid email address, subject, and message.';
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
    if (submitBtn) submitBtn.disabled = false;
  });

  document.getElementById('mailtoFallbackBtn')?.addEventListener('click', () => {
    const { profile } = store.getState();
    const name = trimNonEmpty(document.getElementById('contactName')?.value);
    const email = trimNonEmpty(document.getElementById('contactEmail')?.value);
    const subject = trimNonEmpty(document.getElementById('contactSubject')?.value) || 'Portfolio Inquiry';
    const message = trimNonEmpty(document.getElementById('contactMessage')?.value);
    const body = [
      name ? `Name: ${name}` : '',
      email ? `Reply Email: ${email}` : '',
      '',
      message,
    ]
      .filter(Boolean)
      .join('\n');
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  });

  // Delegated click & form handlers
  document.addEventListener('click', async (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;

    // Backdrop click closes active modal
    if (activeModalId && target.id === activeModalId) {
      closeAllModals(true);
      clearRoute();
      updateDocumentTitle(null, 'home');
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
      const tag = actionEl.getAttribute('data-tag') || '';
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
    } else if (action === 'open-project') {
      lastTriggerEl = actionEl;
      openCaseStudy(actionEl.getAttribute('data-slug') || '');
    } else if (action === 'open-article') {
      lastTriggerEl = actionEl;
      openArticle(actionEl.getAttribute('data-slug') || '');
    } else if (action === 'close-modal') {
      const wasContentModal = activeModalId === 'caseStudyModal' || activeModalId === 'articleModal';
      closeAllModals(true);
      if (wasContentModal) {
        clearRoute();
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
    } else if (action === 'select-arch-node') {
      const proj = store.getProjectBySlug(actionEl.getAttribute('data-project') || '');
      const nodeId = actionEl.getAttribute('data-node');
      const node = proj?.architecture?.nodes?.find((n) => n.id === nodeId);
      if (node) {
        activeArchNodeId = node.id;
        document.querySelectorAll('.arch-node-btn').forEach((btn) => {
          btn.setAttribute('aria-pressed', String(btn.getAttribute('data-node') === activeArchNodeId));
        });
        const inspector = document.getElementById('archNodeInspector');
        if (inspector) {
          inspector.innerHTML = `<strong>${escapeHtml(node.label)}:</strong> ${escapeHtml(node.role)}`;
        }
      }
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
        subj.focus();
      }
    } else if (action === 'open-command-palette') {
      lastTriggerEl = actionEl;
      openCommandPalette();
    } else if (action === 'open-studio') {
      lastTriggerEl = actionEl;
      openStudioModal();
    } else if (action === 'lock-studio') {
      studioUnlocked = false;
      openStudioModal();
    } else if (action === 'export-json') {
      const ok = await copyTextToClipboard(store.exportPortfolioJson());
      showToast(ok ? 'Portfolio JSON copied to clipboard.' : 'Export failed.');
    } else if (action === 'copy-backend-snippet') {
      const ok = await copyTextToClipboard(HARDENED_BACKEND_SNIPPET);
      showToast(ok ? 'Hardened Express/Nodemailer snippet copied.' : 'Copy failed.');
    }
  });

  document.addEventListener('submit', async (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement) || form.id !== 'studioUnlockForm') return;
    e.preventDefault();
    const passInput = document.getElementById('studioPasscodeInput');
    const errEl = document.getElementById('studioAuthError');
    const valid = await store.verifyStudioPasscode(passInput?.value || '');
    if (valid) {
      studioUnlocked = true;
      openStudioModal();
    } else if (errEl) {
      errEl.textContent = 'Invalid passcode.';
      errEl.hidden = false;
    }
  });

  // Keyboard shortcuts & modal focus trap
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCommandPalette();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      openStudioModal();
      return;
    }
    if (e.key === 'Escape' && activeModalId) {
      const wasContentModal = activeModalId === 'caseStudyModal' || activeModalId === 'articleModal';
      closeAllModals(true);
      if (wasContentModal) {
        clearRoute();
        updateDocumentTitle(null, 'home');
      }
      return;
    }
    if (e.key === 'Tab' && activeModalId) {
      const modal = document.getElementById(activeModalId);
      const focusables = getFocusableElements(modal);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Initial render & routing
  syncThemeButton();
  renderHero();
  renderFilterControls();
  renderFeed();
  renderTechMatrix();
  renderJourney();
  renderContactSidebar();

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
