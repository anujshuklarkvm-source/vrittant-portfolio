import { svgIcon } from '../utils/icons.js';

export function syncThemeButton() {
  const btn = document.getElementById('themeToggleBtn');
  const icon = document.getElementById('themeToggleIcon');
  const isDark = document.documentElement.classList.contains('dark');
  if (btn) btn.setAttribute('aria-pressed', String(isDark));
  if (icon) icon.innerHTML = svgIcon(isDark ? 'sun' : 'moon', { size: 18 });
}

export function toggleTheme() {
  const nextDark = !document.documentElement.classList.contains('dark');
  document.documentElement.classList.toggle('dark', nextDark);
  try {
    localStorage.setItem('vrittant_theme_v2', nextDark ? 'dark' : 'light');
  } catch {
    // Ignore storage failures
  }
  syncThemeButton();
}

export function syncSearchInputs(value) {
  const clean = String(value ?? '');
  for (const id of ['navSearchInput', 'mobileSearchInput']) {
    const input = document.getElementById(id);
    if (input && input.value !== clean) input.value = clean;
  }
  document.querySelectorAll('[data-action="clear-search"]').forEach((btn) => {
    btn.hidden = clean.length === 0;
  });
}

export function initHeader(store) {
  syncThemeButton();
  syncSearchInputs(store.getState().filters.searchQuery);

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

  document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);
}
