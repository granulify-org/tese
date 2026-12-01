'use strict';

(() => {
  const key = 'granulify-webbook:theme';
  const themes = ['light', 'paper', 'dark'];
  const root = document.documentElement;
  const apply = (theme) => {
    root.dataset.theme = themes.includes(theme) ? theme : 'light';
  };

  let storage;
  try {
    storage = window.localStorage;
    apply(storage.getItem(key));
  } catch {
    apply('light');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const trigger = document.getElementById('open-theme');
    const dialog = document.getElementById('theme-dialog');
    const options = [...dialog.querySelectorAll('[data-reading-theme]')];
    const syncOptions = () => {
      for (const option of options) {
        option.setAttribute('aria-pressed', String(option.dataset.readingTheme === root.dataset.theme));
      }
    };

    trigger.addEventListener('click', () => {
      dialog.showModal();
      dialog.querySelector('[aria-pressed="true"]').focus();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog || event.target.closest('#close-theme')) {
        dialog.close();
        return;
      }
      const option = event.target.closest('[data-reading-theme]');
      if (!option) return;
      apply(option.dataset.readingTheme);
      try { storage?.setItem(key, root.dataset.theme); } catch { /* The theme still works in this tab. */ }
      syncOptions();
      dialog.close();
    });
    window.addEventListener('storage', ({ key: changed, newValue, storageArea }) => {
      if (storageArea !== storage || (changed !== key && changed !== null)) return;
      apply(newValue);
      syncOptions();
    });
    syncOptions();
  });
})();
