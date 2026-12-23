import { createStore } from './state/store.js';
import {
  clearRoute,
  initRouter,
  navigateToPost,
  navigateToProject,
  navigateToTrack,
  parseRoute,
  replaceRoute,
  updateDocumentTitle,
} from './state/router.js';
import { escapeHtml } from './utils/sanitize.js';
import {
  buildShareUrl,
  copyTextToClipboard,
  nativeShare,
  projectToMarkdown,
} from './utils/share.js';
import { initHeader, syncSearchInputs, toggleTheme } from './components/Header.js';
import { renderHero, renderJourney, renderTechMatrix } from './components/HeroAndSidebar.js';
import { renderFeed, renderFilterControls } from './components/ChronicleFeed.js';
import { selectArchitectureNode } from './components/ArchitectureSvg.js';
import { renderCaseStudyReader } from './components/CaseStudyReader.js';
import { renderArticleReader } from './components/ArticleReader.js';
import { renderCommandPalette } from './components/CommandPalette.js';
import {
  initContactSection,
  renderContactSidebar,
  syncMailtoFallback,
} from './components/ContactSection.js';
import { createAuthorStudio } from './components/AuthorStudio.js';
import {
  ADMIN_EMAIL,
  auth,
  deleteArticleFromCloud,
  deleteContactMessageFromCloud,
  deleteProjectFromCloud,
  ensureCloudSeeded,
  isEmbeddedWebview,
  isPortfolioAdmin,
  saveArticleToCloud,
  saveContactMessageToCloud,
  saveProfileToCloud,
  saveProjectToCloud,
  signInWithGoogle,
  signOutUser,
  subscribeAdminMessages,
  subscribeAuth,
  subscribePublicPortfolio,
  syncAllDefaultsToCloud,
} from './firebase.js';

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
  ).filter((el) => {
    if (el.hasAttribute('hidden')) return false;
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden' && !el.closest('[hidden]');
  });
}

function isEditableFocused() {
  const active = document.activeElement;
  if (!(active instanceof HTMLElement)) return false;
  const tag = active.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active.isContentEditable;
}

export function initApp() {
  const store = createStore();
  let lastTriggerEl = null;
  let activeModalId = null;
  let selectedHeroPreviewSlug = '';

  const cloudAdapter = {
    adminEmail: ADMIN_EMAIL,
    getCurrentUser: () => auth.currentUser,
    isAdmin: () => isPortfolioAdmin(auth.currentUser),
    isEmbedded: isEmbeddedWebview,
    signIn: signInWithGoogle,
    signOut: signOutUser,
    ensureSeeded: () => ensureCloudSeeded(store),
    saveProfile: saveProfileToCloud,
    saveProject: saveProjectToCloud,
    deleteProject: deleteProjectFromCloud,
    saveArticle: saveArticleToCloud,
    deleteArticle: deleteArticleFromCloud,
    syncAll: syncAllDefaultsToCloud,
    saveMessage: saveContactMessageToCloud,
    deleteMessage: deleteContactMessageFromCloud,
  };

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
    if (!activeModalId && document.activeElement instanceof HTMLElement) {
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

  function syncRouteAfterModalClose() {
    replaceRoute({ track: store.getState().filters.track });
  }

  const authorStudio = createAuthorStudio(
    store,
    showToast,
    () => {
      closeAllModals(true);
      syncRouteAfterModalClose();
      updateDocumentTitle(null, 'home');
    },
    cloudAdapter
  );

  function openCaseStudy(slug, { syncUrl = true } = {}) {
    const project = store.getProjectBySlug(slug);
    if (!project) return;
    const panel = document.getElementById('caseStudyPanel');
    if (!panel) return;

    renderCaseStudyReader(panel, project, store);
    openModal('caseStudyModal');
    if (syncUrl) navigateToProject(project.slug);
    updateDocumentTitle(project, 'project');
  }

  function openArticle(slug, { syncUrl = true } = {}) {
    const post = store.getArticleBySlug(slug);
    if (!post) return;
    const panel = document.getElementById('articlePanel');
    if (!panel) return;

    renderArticleReader(panel, post, store);
    openModal('articleModal');
    if (syncUrl) navigateToPost(post.slug);
    updateDocumentTitle(post, 'post');
  }

  function openCommandPalette() {
    const panel = document.getElementById('commandPalettePanel');
    if (!panel) return;
    renderCommandPalette(panel, store);
    openModal('commandPaletteModal');
    document.getElementById('paletteSearchInput')?.focus();
  }

  function openStudioModal() {
    const panel = document.getElementById('studioPanel');
    if (!panel) return;
    authorStudio.render(panel);
    openModal('studioModal');
  }

  function renderAllSections() {
    const state = store.getState();
    renderHero(document.getElementById('heroContent'), state, selectedHeroPreviewSlug);
    renderFilterControls(store);
    renderFeed(
      document.getElementById('chronicleFeed'),
      document.getElementById('emptyFeedState'),
      store
    );
    renderTechMatrix(document.getElementById('techMatrix'), state);
    renderJourney(document.getElementById('journeyGrid'), state);
    renderContactSidebar(document.getElementById('contactDetailsCard'), state);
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
    } else if (route.type === 'home' && store.getState().filters.track !== 'all') {
      store.setTrack('all');
    }
    closeAllModals(false);
    updateDocumentTitle(null, 'home');
  }

  store.subscribe(renderAllSections);

  initHeader(store);
  initContactSection(store, showToast, cloudAdapter);

  // Live Firestore public sync + admin inbox subscription
  subscribePublicPortfolio({
    onProfile: (data, active) => {
      if (active && data) store.hydrateCloudProfile(data);
    },
    onProjects: (list, active) => {
      if (active) store.hydrateCloudProjects(list);
    },
    onArticles: (list, active) => {
      if (active) store.hydrateCloudArticles(list);
    },
  });

  let unsubAdminMessages = null;
  subscribeAuth((user) => {
    unsubAdminMessages?.();
    unsubAdminMessages = null;
    if (isPortfolioAdmin(user)) {
      ensureCloudSeeded(store).catch(() => {});
      unsubAdminMessages = subscribeAdminMessages((messages) => {
        store.hydrateCloudMessages(messages);
        if (activeModalId === 'studioModal') {
          authorStudio.render(document.getElementById('studioPanel'));
        }
      });
    }
    if (activeModalId === 'studioModal') {
      authorStudio.render(document.getElementById('studioPanel'));
    }
  });

  // Delegated click handler (supports both HTMLElement and inline SVGElement targets)
  document.addEventListener('click', async (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    // Backdrop click closes active modal
    if (activeModalId && target.id === activeModalId) {
      const wasContentModal =
        activeModalId === 'caseStudyModal' ||
        activeModalId === 'articleModal' ||
        activeModalId === 'studioModal';
      closeAllModals(true);
      if (wasContentModal) {
        syncRouteAfterModalClose();
        updateDocumentTitle(null, 'home');
      }
      return;
    }

    // Interactive SVG architecture node click
    const archNode = target.closest('[data-arch-node]');
    if (archNode) {
      const slug = archNode.getAttribute('data-project') || '';
      const nodeId = archNode.getAttribute('data-node-id') || '';
      const proj = store.getProjectBySlug(slug);
      if (proj) selectArchitectureNode(proj, nodeId);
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
      const tag = actionEl.getAttribute('data-tag') || actionEl.getAttribute('data-skill') || '';
      store.setActiveTag(tag);
      document.getElementById('chronicles')?.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'palette-filter-tag') {
      const tag = actionEl.getAttribute('data-tag') || '';
      closeAllModals(false);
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
    } else if (action === 'open-project' || action === 'prev-project' || action === 'next-project') {
      if (!activeModalId && actionEl instanceof HTMLElement) lastTriggerEl = actionEl;
      openCaseStudy(actionEl.getAttribute('data-slug') || '');
    } else if (action === 'open-article') {
      if (!activeModalId && actionEl instanceof HTMLElement) lastTriggerEl = actionEl;
      openArticle(actionEl.getAttribute('data-slug') || '');
    } else if (action === 'close-modal') {
      const wasContentModal =
        activeModalId === 'caseStudyModal' ||
        activeModalId === 'articleModal' ||
        activeModalId === 'studioModal';
      closeAllModals(true);
      if (wasContentModal) {
        syncRouteAfterModalClose();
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
      if (activeModalId === 'commandPaletteModal') closeAllModals(false);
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
        syncMailtoFallback(store);
        subj.focus();
      }
    } else if (action === 'open-command-palette') {
      if (actionEl instanceof HTMLElement) lastTriggerEl = actionEl;
      openCommandPalette();
    } else if (action === 'toggle-theme-palette') {
      toggleTheme();
      closeAllModals(true);
    } else if (action === 'jump-contact') {
      closeAllModals(false);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'select-hero-preview') {
      selectedHeroPreviewSlug = actionEl.getAttribute('data-slug') || '';
      renderHero(document.getElementById('heroContent'), store.getState(), selectedHeroPreviewSlug);
    } else if (action === 'open-studio') {
      if (!activeModalId && actionEl instanceof HTMLElement) lastTriggerEl = actionEl;
      openStudioModal();
    }
  });

  // Keyboard shortcuts, SVG node inspection, & modal focus traps
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCommandPalette();
      return;
    }

    if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !activeModalId && !isEditableFocused()) {
      e.preventDefault();
      openCommandPalette();
      return;
    }

    if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      openStudioModal();
      return;
    }

    // Keyboard activation (Enter / Space) for inline SVG architecture nodes
    const target = e.target;
    if (target instanceof Element) {
      const archNode = target.closest('[data-arch-node]');
      if (archNode && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        const slug = archNode.getAttribute('data-project') || '';
        const nodeId = archNode.getAttribute('data-node-id') || '';
        const proj = store.getProjectBySlug(slug);
        if (proj) selectArchitectureNode(proj, nodeId);
        return;
      }
    }

    if (e.key === 'Escape' && activeModalId) {
      const wasContentModal =
        activeModalId === 'caseStudyModal' ||
        activeModalId === 'articleModal' ||
        activeModalId === 'studioModal';
      closeAllModals(true);
      if (wasContentModal) {
        syncRouteAfterModalClose();
        updateDocumentTitle(null, 'home');
      }
      return;
    }

    // ArrowLeft / ArrowRight case study navigation inside #caseStudyModal
    if (
      activeModalId === 'caseStudyModal' &&
      (e.key === 'ArrowLeft' || e.key === 'ArrowRight') &&
      !isEditableFocused()
    ) {
      const actionName = e.key === 'ArrowRight' ? 'next-project' : 'prev-project';
      const navBtn = document.querySelector(`#caseStudyModal [data-action="${actionName}"]`);
      const nextSlug = navBtn?.getAttribute('data-slug') || '';
      if (nextSlug) {
        e.preventDefault();
        openCaseStudy(nextSlug);
      }
      return;
    }

    if (e.key === 'Tab' && activeModalId) {
      const modal = document.getElementById(activeModalId);
      const focusables = getFocusableElements(modal);
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeEl = document.activeElement;
      if (!modal || !modal.contains(activeEl)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && activeEl === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && activeEl === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Expose safe read-only slug helper in case footer copyright needs dynamic escaping
  const footerYear = document.getElementById('footerYear');
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }
  const footerOwner = document.getElementById('footerOwner');
  if (footerOwner) {
    const ownerName = escapeHtml(store.getState().profile.name);
    footerOwner.innerHTML = `&copy; <span id="footerYear">${new Date().getFullYear()}</span> ${ownerName} &middot; Vrittant (वृत्तान्त)`;
  }

  renderAllSections();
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
