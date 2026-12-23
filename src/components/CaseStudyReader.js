import { TRACK_LABELS } from './ChronicleFeed.js';
import { renderArchitectureSvg } from './ArchitectureSvg.js';
import { escapeHtml, sanitizeUrl } from '../utils/sanitize.js';
import { svgIcon } from '../utils/icons.js';
import { buildShareUrl, buildSocialShareUrls } from '../utils/share.js';

export function renderCaseStudyReader(panel, project, store) {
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
