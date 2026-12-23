import { escapeHtml, trimNonEmpty } from '../utils/sanitize.js';
import { svgIcon } from '../utils/icons.js';

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

export function renderContactSidebar(card, state) {
  if (!card) return;
  const { profile, backendApiUrl } = state;

  card.innerHTML = `
    <h3>Direct contact</h3>
    <p class="section-subtitle">${escapeHtml(profile.availability)}</p>
    <div class="contact-details-list">
      <div class="meta-inline">${svgIcon('mapPin', { size: 16 })} <span>${escapeHtml(profile.location)}</span></div>
      <div class="meta-inline">${svgIcon('mail', { size: 16 })} <a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a></div>
      <div class="meta-inline">${svgIcon('phone', { size: 16 })} <span>${escapeHtml(profile.phone)}</span></div>
      <div class="hero-cta-row" style="margin-top:0.5rem">
        <button type="button" class="btn btn-sm" data-action="copy-email">${svgIcon('copy', { size: 14 })} Copy email</button>
      </div>
      <p class="timeline-desc">${
        backendApiUrl
          ? 'Direct delivery webhook connected with local message backup.'
          : 'Messages save locally and sync to cloud inbox when signed in, with email app fallback.'
      }</p>
    </div>
  `;
}

export function buildContactMailtoHref(store) {
  const { profile } = store.getState();
  const name = trimNonEmpty(document.getElementById('contactName')?.value);
  const email = trimNonEmpty(document.getElementById('contactEmail')?.value);
  const subject = trimNonEmpty(document.getElementById('contactSubject')?.value) || 'Portfolio Inquiry';
  const message = trimNonEmpty(document.getElementById('contactMessage')?.value);

  const bodyLines = [
    name ? `Name: ${name}` : '',
    email ? `Reply Email: ${email}` : '',
    message ? `\n${message}` : '',
  ].filter(Boolean);

  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

export function syncMailtoFallback(store) {
  const btn = document.getElementById('mailtoFallbackBtn');
  if (!btn) return;
  const href = buildContactMailtoHref(store);
  btn.dataset.mailto = href;
  if (btn instanceof HTMLAnchorElement) {
    btn.href = href;
  }
}

export function initContactSection(store, showToast, cloud = null) {
  const contactForm = document.getElementById('contactForm');
  syncMailtoFallback(store);

  contactForm?.addEventListener('input', () => {
    syncMailtoFallback(store);
  });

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
        errorEl.textContent = 'Please enter your name, a valid email address, subject, and non-empty message.';
        errorEl.hidden = false;
      }
      return;
    }

    if (errorEl) errorEl.hidden = true;
    if (submitBtn) submitBtn.disabled = true;

    const saved = store.addMessage({ name, email, subject, message });
    const { backendApiUrl } = store.getState();

    let deliveredCloud = false;
    if (saved.ok && cloud?.saveMessage) {
      try {
        const cloudRes = await cloud.saveMessage(saved.message);
        deliveredCloud = Boolean(cloudRes?.ok);
      } catch {
        deliveredCloud = false;
      }
    }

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
    } else if (deliveredCloud) {
      showToast('Message delivered to Cloud Inbox!');
    } else if (saved.ok) {
      showToast('Message saved! Use Open in Email App to send directly.');
    }

    contactForm.reset();
    syncMailtoFallback(store);
    if (submitBtn) submitBtn.disabled = false;
  });

  document.getElementById('mailtoFallbackBtn')?.addEventListener('click', () => {
    syncMailtoFallback(store);
  });
}
