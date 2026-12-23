import { TRACK_LABELS } from './ChronicleFeed.js';
import { escapeHtml } from '../utils/sanitize.js';
import { svgIcon } from '../utils/icons.js';
import { buildShareUrl } from '../utils/share.js';

export function renderArticleReader(panel, post, store) {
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
