import { escapeHtml, sanitizeUrl, trimNonEmpty } from '../utils/sanitize.js';
import { renderAvatarHtml, svgIcon } from '../utils/icons.js';
import { TRACK_LABELS } from './ChronicleFeed.js';

export function renderHero(host, state, selectedPreviewSlug = '') {
  if (!host) return;
  const { profile, projects } = state;
  const safeGithub = sanitizeUrl(profile.github);
  const safeLinkedin = sanitizeUrl(profile.linkedin);

  const previewCandidates = projects.slice(0, 3);
  const activePreview =
    previewCandidates.find((p) => p.slug === selectedPreviewSlug) || previewCandidates[0] || null;

  const previewHtml = activePreview
    ? `
      <aside class="hero-preview-panel" aria-label="Featured system architecture preview">
        <div class="hero-preview-header">
          <span class="hero-preview-label">System architecture preview</span>
          <div class="hero-preview-tabs" role="tablist" aria-label="Preview featured projects">
            ${previewCandidates
              .map(
                (proj, idx) => `
                <button
                  type="button"
                  role="tab"
                  class="preview-tab-btn"
                  data-action="select-hero-preview"
                  data-slug="${escapeHtml(proj.slug)}"
                  aria-selected="${String(proj.slug === activePreview.slug)}"
                >0${idx + 1}</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="hero-preview-body">
          <div class="card-meta-top">
            <span class="badge badge-track">${escapeHtml(TRACK_LABELS[activePreview.track] || activePreview.track)}</span>
            <span class="slug-chip">?project=${escapeHtml(activePreview.slug)}</span>
          </div>
          <h2 class="hero-preview-title">${escapeHtml(activePreview.title)}</h2>
          <p class="hero-preview-summary">${escapeHtml(activePreview.summary)}</p>
          <ol class="preview-flow-list" aria-label="Pipeline stages">
            ${(activePreview.architecture?.nodes || [])
              .slice(0, 4)
              .map(
                (node, idx) => `
                <li class="preview-flow-step">
                  <span class="preview-flow-index">0${idx + 1}</span>
                  <div class="preview-flow-copy">
                    <strong>${escapeHtml(node.label)}</strong>
                    <span>${escapeHtml(node.protocol || 'REST')}</span>
                  </div>
                </li>`
              )
              .join('')}
          </ol>
          <div class="hero-preview-footer">
            <button type="button" class="btn btn-primary btn-sm" data-action="open-project" data-slug="${escapeHtml(activePreview.slug)}">
              Open case study ${svgIcon('arrowRight', { size: 14 })}
            </button>
            <button type="button" class="btn btn-sm" data-action="share-project" data-slug="${escapeHtml(activePreview.slug)}">
              ${svgIcon('link', { size: 14 })} Copy link
            </button>
          </div>
        </div>
      </aside>
    `
    : '';

  host.innerHTML = `
    <div class="hero-primary">
      <div class="hero-identity">
        <div class="avatar-frame">${renderAvatarHtml(profile, { size: 84 })}</div>
        <div>
          <h1 id="heroHeading" class="hero-title">${escapeHtml(profile.name)}</h1>
          <p class="hero-role">${escapeHtml(profile.role)}</p>
        </div>
      </div>
      <p class="hero-bio">${escapeHtml(profile.bio)}</p>
      <div class="hero-meta-row">
        <span class="meta-inline">${svgIcon('mapPin', { size: 15 })} <span>${escapeHtml(profile.location)}</span></span>
        <span class="meta-inline">${svgIcon('mail', { size: 15 })} <a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a></span>
        <span class="meta-inline">${svgIcon('briefcase', { size: 15 })} <span>${escapeHtml(profile.availability)}</span></span>
      </div>
      <div class="hero-cta-row">
        <a href="#chronicles" class="btn btn-primary">${svgIcon('layers', { size: 15 })} View case studies</a>
        <a href="#contact" class="btn">${svgIcon('mail', { size: 15 })} Contact me</a>
        <button type="button" class="btn" data-action="copy-portfolio-link">${svgIcon('link', { size: 15 })} Copy portfolio link</button>
        ${safeGithub ? `<a href="${escapeHtml(safeGithub)}" target="_blank" rel="noopener noreferrer" class="btn">${svgIcon('github', { size: 15 })} GitHub</a>` : ''}
        ${safeLinkedin ? `<a href="${escapeHtml(safeLinkedin)}" target="_blank" rel="noopener noreferrer" class="btn">${svgIcon('externalLink', { size: 15 })} LinkedIn</a>` : ''}
      </div>
    </div>
    ${previewHtml}
  `;
}

export function renderTechMatrix(container, state) {
  if (!container) return;
  const { profile, filters } = state;
  const activeTag = trimNonEmpty(filters?.activeTag).toLowerCase();

  container.innerHTML = (profile.skillsByCategory || [])
    .filter((cat) => cat && typeof cat === 'object' && trimNonEmpty(cat.group))
    .map(
      (cat, idx) => `
      <div class="stack-row">
        <div class="stack-row-label">
          <span class="ledger-index">0${idx + 1}</span>
          <h3>${escapeHtml(cat.group)}</h3>
        </div>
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

export function renderJourney(container, state) {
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
    <div class="ledger-column">
      <h3 class="ledger-heading"><span class="ledger-index">01</span> Education</h3>
      <ul class="ledger-list">
        ${educationList
          .map(
            (edu) => `
            <li class="ledger-item">
              <h4>${escapeHtml(edu.degree || '')}</h4>
              <p class="timeline-meta">${escapeHtml(edu.institution || '')}${edu.period ? ` · ${escapeHtml(edu.period)}` : ''}${edu.score ? ` · ${escapeHtml(edu.score)}` : ''}</p>
              ${edu.details ? `<p class="timeline-desc">${escapeHtml(edu.details)}</p>` : ''}
            </li>`
          )
          .join('')}
      </ul>
    </div>
    <div class="ledger-column">
      <h3 class="ledger-heading"><span class="ledger-index">02</span> Leadership &amp; training</h3>
      <ul class="ledger-list">
        ${leadershipList
          .map(
            (item) => `
            <li class="ledger-item">
              <h4>${escapeHtml(item.title || '')}</h4>
              ${item.period ? `<p class="timeline-meta">${escapeHtml(item.period)}</p>` : ''}
              ${item.summary ? `<p class="timeline-desc">${escapeHtml(item.summary)}</p>` : ''}
            </li>`
          )
          .join('')}
        ${certList
          .map(
            (cert) => `
            <li class="ledger-item">
              <h4>${escapeHtml(cert.title || '')}</h4>
              ${cert.issuer ? `<p class="timeline-meta">${escapeHtml(cert.issuer)}</p>` : ''}
            </li>`
          )
          .join('')}
      </ul>
    </div>
  `;
}
