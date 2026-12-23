import { escapeHtml, sanitizeUrl, trimNonEmpty } from '../utils/sanitize.js';
import { renderAvatarHtml, svgIcon } from '../utils/icons.js';

export function renderHero(host, state) {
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

export function renderTechMatrix(container, state) {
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
