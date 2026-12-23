import { TRACK_LABELS } from './ChronicleFeed.js';
import { escapeHtml, sanitizeUrl, trimNonEmpty } from '../utils/sanitize.js';
import { svgIcon } from '../utils/icons.js';
import { copyTextToClipboard } from '../utils/share.js';
import { HARDENED_BACKEND_SNIPPET } from '../state/store.js';

const ALLOWED_AVATAR_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
const MAX_AVATAR_BYTES = 512 * 1024;

export function createAuthorStudio(store, showToast, onClose) {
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
