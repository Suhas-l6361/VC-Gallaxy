/**
 * VC Galaxy — client-side security helpers & content deterrents.
 * Real protection: form validation, honeypot, submit cooldown.
 * Deterrents: site-wide right-click block, copy block, shortcut block.
 * Note: determined users can still bypass via browser menu or curl — this is a deterrent.
 */
(function () {
  'use strict';

  const SUBMIT_COOLDOWN_MS = 8000;
  let lastFormSubmitAt = 0;

  function sanitizeText(value, maxLen) {
    return String(value || '')
      .replace(/<[^>]*>/g, '')
      .replace(/[<>'"`;\\]/g, '')
      .trim()
      .slice(0, maxLen);
  }

  function isValidEmail(email) {
    const e = String(email || '').trim();
    return e.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
  }

  function isValidPhone(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
  }

  function isHoneypotFilled(form) {
    const trap = form.querySelector('[name="website"]');
    return !!(trap && String(trap.value || '').trim());
  }

  function canSubmitForm() {
    return Date.now() - lastFormSubmitAt >= SUBMIT_COOLDOWN_MS;
  }

  function recordFormSubmit() {
    lastFormSubmitAt = Date.now();
  }

  function getCooldownSeconds() {
    const remaining = SUBMIT_COOLDOWN_MS - (Date.now() - lastFormSubmitAt);
    return Math.max(1, Math.ceil(remaining / 1000));
  }

  function isEditableTarget(target) {
    return !!target.closest('input, textarea, select, [contenteditable="true"]');
  }

  function injectStyles() {
    if (document.getElementById('vc-security-styles')) return;
    const style = document.createElement('style');
    style.id = 'vc-security-styles';
    style.textContent = [
      '.form-honeypot {',
      '  position: absolute; left: -9999px; width: 1px; height: 1px;',
      '  overflow: hidden; opacity: 0; pointer-events: none;',
      '}',
      '.vc-secure-content, .vc-secure-content body {',
      '  -webkit-user-select: none; user-select: none;',
      '}',
      '.vc-secure-content input, .vc-secure-content textarea,',
      '.vc-secure-content select {',
      '  -webkit-user-select: text; user-select: text;',
      '}',
      '.vc-secure-content img, .vc-secure-content video {',
      '  -webkit-user-drag: none; user-drag: none; pointer-events: auto;',
      '}',
    ].join('\n');
    document.head.appendChild(style);
  }

  function blockContextMenu(e) {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }

  function blockInspectShortcuts(e) {
    const key = e.key;
    const ctrl = e.ctrlKey || e.metaKey;
    const shift = e.shiftKey;
    const alt = e.altKey;

    if (key === 'F12') {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    if (ctrl && shift && ['I', 'J', 'C', 'K', 'i', 'j', 'c', 'k'].includes(key)) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    if (ctrl && !shift && ['u', 'U', 's', 'S', 'p', 'P'].includes(key)) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    if (alt && ctrl && ['i', 'I', 'j', 'J', 'c', 'C', 'u', 'U'].includes(key)) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    return true;
  }

  function initDeterrents() {
    injectStyles();
    document.documentElement.classList.add('vc-secure-content');
    document.body.setAttribute('oncontextmenu', 'return false');

    const captureOpts = { capture: true, passive: false };

    document.addEventListener('contextmenu', blockContextMenu, captureOpts);
    window.addEventListener('contextmenu', blockContextMenu, captureOpts);

    document.addEventListener('mousedown', (e) => {
      if (e.button === 2) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, captureOpts);

    document.addEventListener('mouseup', (e) => {
      if (e.button === 2) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, captureOpts);

    document.addEventListener('copy', (e) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    }, captureOpts);

    document.addEventListener('cut', (e) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    }, captureOpts);

    document.addEventListener('selectstart', (e) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    }, captureOpts);

    document.addEventListener('dragstart', (e) => {
      e.preventDefault();
    }, captureOpts);

    document.addEventListener('keydown', blockInspectShortcuts, captureOpts);
    window.addEventListener('keydown', blockInspectShortcuts, captureOpts);
  }

  window.VCGalaxySecurity = {
    sanitizeText,
    isValidEmail,
    isValidPhone,
    isHoneypotFilled,
    canSubmitForm,
    recordFormSubmit,
    getCooldownSeconds,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDeterrents);
  } else {
    initDeterrents();
  }
})();
