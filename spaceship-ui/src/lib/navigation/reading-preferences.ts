// Appearance only: never store scroll position, reading progress, or study time.
const STORAGE_KEY = 'jjo-reading-preferences-v1';
const choices = {
  font: ['default', 'serif', 'sans'],
  size: ['small', 'standard', 'large', 'xlarge'],
  leading: ['compact', 'standard', 'relaxed'],
  width: ['narrow', 'standard', 'wide'],
  focus: ['off', 'soft', 'medium'],
} as const;

type PreferenceName = keyof typeof choices;
type Preferences = { [Key in PreferenceName]: (typeof choices)[Key][number] };
const defaults: Preferences = {
  font: 'default',
  size: 'standard',
  leading: 'standard',
  width: 'standard',
  focus: 'off',
};
const names = Object.keys(defaults) as PreferenceName[];

let installed = false;
let initialized = false;
let persistent = true;
let preferences: Preferences = { ...defaults };
let currentPanel: HTMLElement | null = null;
let disposePage: (() => void) | undefined;
let refreshPage: (() => void) | undefined;

function readChoice<Key extends PreferenceName>(name: Key, value: unknown): Preferences[Key] {
  return choices[name].some((choice) => choice === value)
    ? (value as Preferences[Key])
    : defaults[name];
}

function initializePreferences() {
  if (initialized) return;
  initialized = true;
  let saved: string | null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    // In-memory preferences still work across client-side navigation and BFCache.
    persistent = false;
    return;
  }
  if (!saved || saved.length > 1024) return;
  try {
    const value: unknown = JSON.parse(saved);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return;
    const data = value as Record<string, unknown>;
    preferences = {
      font: readChoice('font', data.font),
      size: readChoice('size', data.size),
      leading: readChoice('leading', data.leading),
      width: readChoice('width', data.width),
      focus: readChoice('focus', data.focus),
    };
  } catch {
    // Invalid saved data has no effect on the page or its available controls.
  }
}

function applyPreferences() {
  for (const name of names) {
    const attribute = `data-reader-${name}`;
    if (document.documentElement.getAttribute(attribute) !== preferences[name]) {
      document.documentElement.setAttribute(attribute, preferences[name]);
    }
  }
}

function savePreferences(reset = false) {
  try {
    if (reset) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    persistent = true;
  } catch {
    persistent = false;
  }
}

function cleanup() {
  disposePage?.();
  disposePage = undefined;
  refreshPage = undefined;
  currentPanel = null;
  document.documentElement.removeAttribute('data-reader-panel-open');
}

function mount() {
  initializePreferences();
  applyPreferences();
  const panel = document.querySelector<HTMLElement>('[data-reading-preferences]');
  if (panel && panel === currentPanel) {
    refreshPage?.();
    return;
  }
  cleanup();
  if (!panel) return;

  const triggers = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-reading-settings-open]')
  );
  const closeButton = panel.querySelector<HTMLButtonElement>('[data-reading-settings-close]');
  const resetButton = panel.querySelector<HTMLButtonElement>('[data-reading-settings-reset]');
  const controls = Array.from(
    panel.querySelectorAll<HTMLInputElement>('[data-reading-preference]')
  );
  const status = panel.querySelector<HTMLElement>('[data-reading-preferences-status]');
  if (!triggers.length || !closeButton || !resetButton) return;

  currentPanel = panel;
  const events = new AbortController();
  const { signal } = events;
  const nativePopover =
    typeof panel.showPopover === 'function' && typeof panel.hidePopover === 'function';
  let open = false;
  let lastTrigger: HTMLButtonElement | undefined;
  let disposing = false;

  const markOpen = (next: boolean) => {
    open = next;
    panel.toggleAttribute('data-reading-preferences-open', next);
    if (next) {
      panel.dataset.readingPreferencesOpen = 'true';
      document.documentElement.dataset.readerPanelOpen = 'true';
    } else {
      document.documentElement.removeAttribute('data-reader-panel-open');
    }
    for (const trigger of triggers) trigger.setAttribute('aria-expanded', String(next));
  };

  const restoreFocus = () => {
    if (disposing) return;
    const trigger =
      lastTrigger?.isConnected && lastTrigger.getClientRects().length
        ? lastTrigger
        : triggers.find((item) => item.isConnected && item.getClientRects().length);
    trigger?.focus({ preventScroll: true });
  };

  const close = (restore = true) => {
    if (nativePopover && panel.matches(':popover-open')) panel.hidePopover();
    markOpen(false);
    if (restore) restoreFocus();
  };

  const syncControls = () => {
    for (const control of controls) {
      const name = control.dataset.readingPreference as PreferenceName;
      control.checked = control.value === preferences[name];
    }
    if (status) {
      const next = (persistent ? panel.dataset.persistentLabel : panel.dataset.sessionLabel) ?? '';
      if (status.textContent !== next) status.textContent = next;
    }
  };

  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const measureHeader = () => {
    if (!header?.isConnected || signal.aborted) return;
    const bottom = `${Math.max(0, Math.round(header.getBoundingClientRect().bottom))}px`;
    const style = document.documentElement.style;
    if (style.getPropertyValue('--reader-header-bottom') !== bottom) {
      style.setProperty('--reader-header-bottom', bottom);
    }
  };

  panel.toggleAttribute('data-reading-preferences-fallback', !nativePopover);
  for (const trigger of triggers) {
    trigger.hidden = false;
    trigger.setAttribute('aria-controls', panel.id);
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-expanded', 'false');
    // Native invokers retain their browser-managed focus order and light dismiss.
    if (nativePopover) trigger.setAttribute('popovertarget', panel.id);
    trigger.addEventListener(
      'click',
      (event) => {
        lastTrigger = trigger;
        measureHeader();
        syncControls();
        if (nativePopover) return;
        event.preventDefault();
        if (open) close();
        else {
          markOpen(true);
          closeButton.focus({ preventScroll: true });
        }
      },
      { signal }
    );
  }

  if (nativePopover) {
    panel.addEventListener(
      'beforetoggle',
      (event) => {
        markOpen((event as ToggleEvent).newState === 'open');
      },
      { signal }
    );
    panel.addEventListener(
      'toggle',
      () => {
        const shown = panel.matches(':popover-open');
        markOpen(shown);
        if (
          !shown &&
          (panel.contains(document.activeElement) || document.activeElement === document.body)
        ) {
          restoreFocus();
        }
      },
      { signal }
    );
  } else {
    document.addEventListener(
      'pointerdown',
      (event) => {
        if (!open || !(event.target instanceof Node)) return;
        if (
          !panel.contains(event.target) &&
          !triggers.some((trigger) => trigger.contains(event.target as Node))
        ) {
          close(false);
        }
      },
      { signal }
    );
    document.addEventListener(
      'keydown',
      (event) => {
        if (open && event.key === 'Escape' && !event.defaultPrevented) {
          event.preventDefault();
          close();
        }
      },
      { signal }
    );
  }

  // A non-modal settings panel must not cover the next keyboard-focused target.
  document.addEventListener(
    'focusin',
    (event) => {
      if (!open || !(event.target instanceof Node)) return;
      if (
        !panel.contains(event.target) &&
        !triggers.some((trigger) => trigger.contains(event.target as Node))
      ) {
        close(false);
      }
    },
    { signal }
  );

  closeButton.addEventListener('click', () => close(), { signal });
  resetButton.addEventListener(
    'click',
    () => {
      preferences = { ...defaults };
      applyPreferences();
      savePreferences(true);
      syncControls();
    },
    { signal }
  );
  panel.addEventListener(
    'input',
    (event) => {
      const control = event.target;
      if (!(control instanceof HTMLInputElement) || !control.checked) return;
      const name = control.dataset.readingPreference;
      if (!name || !Object.hasOwn(choices, name)) return;
      const key = name as PreferenceName;
      if (!choices[key].some((choice) => choice === control.value)) return;
      if (preferences[key] === control.value) return;
      preferences = { ...preferences, [key]: control.value };
      applyPreferences();
      savePreferences();
      syncControls();
    },
    { signal }
  );

  const headerObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureHeader) : undefined;
  if (header) headerObserver?.observe(header);
  window.addEventListener('resize', measureHeader, { passive: true, signal });
  syncControls();
  measureHeader();

  refreshPage = () => {
    syncControls();
    measureHeader();
  };
  disposePage = () => {
    disposing = true;
    events.abort();
    headerObserver?.disconnect();
    close(false);
    for (const trigger of triggers) trigger.hidden = true;
  };
}

export function installReadingPreferences() {
  if (installed) return;
  installed = true;
  document.addEventListener('astro:before-swap', cleanup);
  document.addEventListener('astro:after-swap', mount);
  document.addEventListener('astro:page-load', mount);
  window.addEventListener('pagehide', cleanup);
  window.addEventListener('pageshow', mount);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else mount();
}
