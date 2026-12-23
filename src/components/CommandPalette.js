import { escapeHtml, trimNonEmpty } from '../utils/sanitize.js';
import { svgIcon } from '../utils/icons.js';

export function renderCommandPalette(panel, store) {
  if (!panel) return;
  let activeIndex = 0;

  panel.innerHTML = `
    <div class="modal-header">
      <h2 id="commandPaletteTitle" class="section-title">Command Palette</h2>
      <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Close command palette">
        ${svgIcon('x', { size: 18 })}
      </button>
    </div>
    <div class="modal-body">
      <div class="field-group">
        <label for="paletteSearchInput" class="field-label">Jump to a Case Study, Technical Chronicle, Skill, or Action</label>
        <input
          id="paletteSearchInput"
          type="search"
          class="field-input"
          placeholder="Search projects, articles, skills, or actions..."
          autocomplete="off"
          aria-controls="paletteResults"
        />
      </div>
      <div id="paletteResults" class="palette-results" role="listbox" aria-label="Command palette results"></div>
      <p class="timeline-desc" style="margin:0">Tip: Use <kbd>&uarr;</kbd> <kbd>&darr;</kbd> to navigate, <kbd>Enter</kbd> to open, <kbd>Esc</kbd> to close.</p>
    </div>
  `;

  const listEl = document.getElementById('paletteResults');
  const inputEl = document.getElementById('paletteSearchInput');

  function updateActiveHighlight() {
    const buttons = Array.from(listEl?.querySelectorAll('.palette-item') || []);
    if (buttons.length === 0) {
      activeIndex = -1;
      return;
    }
    if (activeIndex < 0 || activeIndex >= buttons.length) {
      activeIndex = 0;
    }
    buttons.forEach((btn, idx) => {
      const selected = idx === activeIndex;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', String(selected));
      if (selected) {
        btn.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function renderResults(query = '') {
    if (!listEl) return;
    const { projects, articles, profile } = store.getState();
    const q = trimNonEmpty(query).toLowerCase();

    const projMatches = projects.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        (p.techStack || []).join(' ').toLowerCase().includes(q)
    );

    const postMatches = articles.filter(
      (a) =>
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        (a.tags || []).join(' ').toLowerCase().includes(q)
    );

    const allSkills = Array.from(
      new Set((profile.skillsByCategory || []).flatMap((cat) => cat.items || []))
    );
    const skillMatches = q
      ? allSkills.filter((skill) => skill.toLowerCase().includes(q)).slice(0, 4)
      : [];

    const quickActions = [
      { label: 'Toggle Color Theme (Light / Dark)', action: 'toggle-theme-palette', badge: 'Action' },
      { label: 'Copy Portfolio Link', action: 'copy-portfolio-link', badge: 'Action' },
      { label: 'Jump to Contact Section', action: 'jump-contact', badge: 'Section' },
      { label: 'Open Author Studio', action: 'open-studio', badge: 'Studio' },
    ].filter((act) => !q || act.label.toLowerCase().includes(q));

    const itemsHtml = [
      ...projMatches.slice(0, 6).map(
        (p) =>
          `<button type="button" role="option" class="btn palette-item" data-action="open-project" data-slug="${escapeHtml(p.slug)}">
            <span>${escapeHtml(p.title)}</span>
            <span class="badge badge-track">Case Study</span>
          </button>`
      ),
      ...postMatches.slice(0, 4).map(
        (a) =>
          `<button type="button" role="option" class="btn palette-item" data-action="open-article" data-slug="${escapeHtml(a.slug)}">
            <span>${escapeHtml(a.title)}</span>
            <span class="badge badge-article">Tech Note</span>
          </button>`
      ),
      ...skillMatches.map(
        (skill) =>
          `<button type="button" role="option" class="btn palette-item" data-action="palette-filter-tag" data-tag="${escapeHtml(skill)}">
            <span>Filter by Skill: ${escapeHtml(skill)}</span>
            <span class="badge badge-tech">Skill</span>
          </button>`
      ),
      ...quickActions.map(
        (act) =>
          `<button type="button" role="option" class="btn palette-item" data-action="${escapeHtml(act.action)}">
            <span>${escapeHtml(act.label)}</span>
            <span class="badge badge-tech">${escapeHtml(act.badge)}</span>
          </button>`
      ),
    ];

    listEl.innerHTML =
      itemsHtml.length > 0
        ? itemsHtml.join('')
        : '<p class="timeline-desc" style="margin:0.5rem 0">No matching case studies, articles, or actions.</p>';

    activeIndex = itemsHtml.length > 0 ? 0 : -1;
    updateActiveHighlight();
  }

  renderResults('');

  if (inputEl) {
    inputEl.addEventListener('input', (e) => {
      renderResults(e.target.value);
    });

    inputEl.addEventListener('keydown', (e) => {
      const buttons = Array.from(listEl?.querySelectorAll('.palette-item') || []);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (buttons.length === 0) return;
        activeIndex = (activeIndex + 1) % buttons.length;
        updateActiveHighlight();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (buttons.length === 0) return;
        activeIndex = (activeIndex - 1 + buttons.length) % buttons.length;
        updateActiveHighlight();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (buttons.length === 0) return;
        const targetBtn = buttons[activeIndex >= 0 ? activeIndex : 0];
        targetBtn?.click();
      }
    });
  }
}
