'use strict';

(() => {
  const key = 'granulify-webbook:theme';
  const fontSizeKey = 'granulify-webbook:font-size';
  const themes = ['light', 'paper', 'dark'];
  const layoutKey = 'granulify-webbook:reading-layout';
  const layoutOptions = {
    readingAlignment: ['justify', 'left'],
    readingMargins: ['standard', 'medium', 'wide'],
    readingColumns: ['one', 'two']
  };
  const minimumSize = 80;
  const maximumSize = 150;
  const sizeStep = 10;
  const root = document.documentElement;
  let fontSize = 100;
  const apply = (theme) => {
    root.dataset.theme = themes.includes(theme) ? theme : 'light';
  };

  function applyFontSize(value) {
    const size = Number(value);
    const next = size >= minimumSize && size <= maximumSize && size % sizeStep === 0 ? size : 100;
    if (next === fontSize) return;
    fontSize = next;
    root.style.setProperty('--reading-scale', String(fontSize / 100));
    window.dispatchEvent(new Event('reading-layout-change'));
  }

  function applyLayout(preferences = {}) {
    let changed = false;
    for (const [name, values] of Object.entries(layoutOptions)) {
      const value = values.includes(preferences?.[name]) ? preferences[name] : values[0];
      if (root.dataset[name] === value) continue;
      root.dataset[name] = value;
      changed = true;
    }
    if (changed) window.dispatchEvent(new Event('reading-layout-change'));
  }

  function readLayout(value) {
    try { return JSON.parse(value); } catch { return null; }
  }

  let storage;
  try {
    storage = window.localStorage;
    apply(storage.getItem(key));
    applyFontSize(storage.getItem(fontSizeKey));
    applyLayout(readLayout(storage.getItem(layoutKey)));
  } catch {
    apply('light');
    applyLayout();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const trigger = document.getElementById('open-theme');
    const dialog = document.getElementById('theme-dialog');
    const options = [...dialog.querySelectorAll('[data-reading-theme]')];
    const layoutButtons = [...dialog.querySelectorAll('[data-layout-option]')];
    const smaller = document.getElementById('reading-font-smaller');
    const larger = document.getElementById('reading-font-larger');
    const sizeDisplay = document.getElementById('reading-font-size');
    const syncOptions = () => {
      for (const option of options) {
        option.setAttribute('aria-pressed', String(option.dataset.readingTheme === root.dataset.theme));
      }
    };

    function syncLayout() {
      for (const button of layoutButtons) {
        button.setAttribute('aria-pressed', String(root.dataset[button.dataset.layoutOption] === button.value));
      }
    }

    function syncSize() {
      sizeDisplay.value = `${fontSize}%`;
      smaller.setAttribute('aria-disabled', String(fontSize === minimumSize));
      larger.setAttribute('aria-disabled', String(fontSize === maximumSize));
    }

    function changeSize(delta) {
      const next = fontSize + delta;
      if (next < minimumSize || next > maximumSize) return;
      applyFontSize(next);
      try { storage?.setItem(fontSizeKey, String(fontSize)); } catch { /* The size still works in this tab. */ }
      syncSize();
    }

    smaller.addEventListener('click', () => changeSize(-sizeStep));
    larger.addEventListener('click', () => changeSize(sizeStep));

    trigger.addEventListener('click', () => {
      dialog.showModal();
      dialog.querySelector('[aria-pressed="true"]').focus();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog || event.target.closest('#close-theme')) {
        dialog.close();
        return;
      }
      const layoutButton = event.target.closest('[data-layout-option]');
      if (layoutButton) {
        const current = Object.fromEntries(Object.keys(layoutOptions).map((name) => [name, root.dataset[name]]));
        current[layoutButton.dataset.layoutOption] = layoutButton.value;
        applyLayout(current);
        try { storage?.setItem(layoutKey, JSON.stringify(current)); } catch { /* The layout still works in this tab. */ }
        syncLayout();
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
      if (storageArea !== storage) return;
      if (changed === key || changed === null) {
        apply(newValue);
        syncOptions();
      }
      if (changed === fontSizeKey || changed === null) {
        applyFontSize(newValue);
        syncSize();
      }
      if (changed === layoutKey || changed === null) {
        applyLayout(readLayout(newValue));
        syncLayout();
      }
    });
    syncOptions();
    syncSize();
    syncLayout();
  });
})();
