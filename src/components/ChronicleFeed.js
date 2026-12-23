import { TRACK_METADATA } from '../data/projects.js';
import { escapeHtml } from '../utils/sanitize.js';
import { svgIcon } from '../utils/icons.js';

export const TRACK_LABELS = {
  'full-stack': 'Full-Stack',
  'ml-ai': 'ML & AI',
  'mlops-data': 'Data & MLOps',
  backend: 'Backend Systems',
};

export function renderFilterControls(store) {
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

export function renderFeed(feedEl, emptyEl, store) {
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
