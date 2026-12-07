// Appearance only: never store scroll position, reading progress, or study time.
import { readerFocusProgress } from './reader-focus.mjs';
const STORAGE_KEY = 'jjo-reading-preferences-v1';
const choices = {
  font: ['default', 'serif', 'sans'],
  size: ['small', 'standard', 'large', 'xlarge'],
  leading: ['compact', 'standard', 'relaxed'],
  paragraph: ['compact', 'standard', 'relaxed'],
  width: ['narrow', 'standard', 'wide'],
  focus: ['off', 'soft', 'medium'],
} as const;

type PreferenceName = keyof typeof choices;
type Preferences = { [Key in PreferenceName]: (typeof choices)[Key][number] };
type ReadingAnchor = { element: HTMLElement; top: number };
const readingBlocks = 'p,li,td,th,h1,h2,h3,h4,h5,h6,blockquote,pre,figure';
const defaults: Preferences = {
  font: 'default',
  size: 'standard',
  leading: 'standard',
  paragraph: 'standard',
  width: 'standard',
  focus: 'medium',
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
      paragraph: readChoice('paragraph', data.paragraph),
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
  let typographyRevision = 0;
  let anchorCandidate: HTMLElement | null = null;
  let pendingFontEvents: AbortController | undefined;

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
  const content = document.querySelector<HTMLElement>('.article-prose[data-reading-content]');
  const scrim = document.querySelector<HTMLElement>('[data-reading-focus-scrim]');
  let focusFrame = 0;
  let lastFocus = -1;
  const measureFocus = () => {
    focusFrame = 0;
    if (signal.aborted || !scrim?.isConnected || !content?.isConnected) return;
    let progress = 0;
    if (preferences.focus !== 'off') {
      const rect = content.getBoundingClientRect();
      const scrolling = document.scrollingElement;
      progress = readerFocusProgress({
        top: rect.top, bottom: rect.bottom,
        viewport: Math.min(window.innerHeight, window.visualViewport?.height ?? window.innerHeight),
        header: Math.max(0, header?.getBoundingClientRect().bottom ?? 0),
        scrollY: Math.max(0, window.scrollY),
        remaining: scrolling ? Math.max(0, scrolling.scrollHeight - scrolling.clientHeight - scrolling.scrollTop) : 0,
      });
    }
    // Avoid redundant writes and scope opacity to the stationary scrim.
    const next = Math.round(progress * 1000) / 1000;
    if (next === lastFocus) return;
    lastFocus = next;
    scrim.style.setProperty('--reader-focus-progress', String(next));
    header?.toggleAttribute('data-reader-focus-reading', next > 0);
  };
  const scheduleFocus = () => {
    if (!focusFrame && !signal.aborted) focusFrame = requestAnimationFrame(measureFocus);
  };
  const measureHeader = () => {
    if (!header?.isConnected || signal.aborted) return;
    const bottom = `${Math.max(0, Math.round(header.getBoundingClientRect().bottom))}px`;
    const style = document.documentElement.style;
    if (style.getPropertyValue('--reader-header-bottom') !== bottom) {
      style.setProperty('--reader-header-bottom', bottom);
    }
  };

  const captureAnchor = (): ReadingAnchor | null => {
    if (!content?.isConnected) return null;
    const bounds = content.getBoundingClientRect();
    const top = Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
    const middle = (top + window.innerHeight) / 2;
    const left = Math.max(0, bounds.left);
    const right = Math.min(window.innerWidth, bounds.right);
    if (right <= left || bounds.bottom <= top || bounds.top >= window.innerHeight) return null;

    // Five hit tests, independent of article length. The hit-test stack also
    // contains the actual prose beneath the non-modal settings popover.
    for (const offset of [0, -32, 32, -64, 64]) {
      const y = middle + offset;
      if (y <= top || y >= window.innerHeight || y < bounds.top || y >= bounds.bottom) continue;
      for (const hit of document.elementsFromPoint((left + right) / 2, y)) {
        if (!content.contains(hit)) continue;
        const element = hit.closest<HTMLElement>(readingBlocks);
        if (!element || !content.contains(element)) continue;
        const rect = element.getBoundingClientRect();
        if (rect.height > 0 && rect.bottom > top && rect.top < window.innerHeight) {
          anchorCandidate = element;
          return { element, top: rect.top };
        }
      }
    }
    // Keep the pre-open candidate only while it is still near the reading line;
    // never return to an old position after the reader scrolls to another part.
    if (anchorCandidate?.isConnected && content.contains(anchorCandidate)) {
      const rect = anchorCandidate.getBoundingClientRect();
      if (
        rect.bottom > Math.max(top, middle - 64) &&
        rect.top < Math.min(window.innerHeight, middle + 64)
      ) {
        return { element: anchorCandidate, top: rect.top };
      }
    }
    return null;
  };

  const restoreAnchor = (anchor: ReadingAnchor) => {
    if (!anchor.element.isConnected) return;
    const delta = anchor.element.getBoundingClientRect().top - anchor.top;
    if (Math.abs(delta) > 0.5) window.scrollBy({ top: delta, behavior: 'instant' });
  };

  const changePreferences = (next: Preferences, reset = false) => {
    const typographyChanged = names.some(
      (name) => name !== 'focus' && next[name] !== preferences[name]
    );
    const anchor = typographyChanged ? captureAnchor() : null;
    if (typographyChanged) {
      typographyRevision++;
      pendingFontEvents?.abort();
      pendingFontEvents = undefined;
    }
    preferences = next;
    applyPreferences();
    // Flush the changed layout and correct it in this same input task, before
    // paint. Native scroll anchoring may already have reduced the difference.
    if (anchor) restoreAnchor(anchor);
    savePreferences(reset);
    syncControls();
    scheduleFocus();

    if (!anchor || !content || document.fonts?.status !== 'loading') return;
    const revision = typographyRevision;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const width = content.getBoundingClientRect().width;
    const waiting = new AbortController();
    pendingFontEvents = waiting;
    // Font swaps themselves can trigger native scroll anchoring. Cancel only
    // for reader input/navigation, not that automatic scroll. These listeners
    // exist only until this font load settles and never drive an animation loop.
    const cancelForInput = (event: Event) => {
      if (!(event.target instanceof Node) || !panel.contains(event.target)) waiting.abort();
    };
    const options = { passive: true, signal: waiting.signal };
    for (const type of ['wheel', 'touchmove', 'pointerdown']) {
      window.addEventListener(type, cancelForInput, options);
    }
    window.addEventListener(
      'keydown',
      (event) => {
        if (
          ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)
        ) {
          cancelForInput(event);
        }
      },
      options
    );
    window.addEventListener('hashchange', () => waiting.abort(), options);
    window.addEventListener('popstate', () => waiting.abort(), options);
    void document.fonts.ready.then(() => {
      const cancelled = waiting.signal.aborted;
      waiting.abort();
      if (pendingFontEvents === waiting) pendingFontEvents = undefined;
      if (
        cancelled ||
        signal.aborted ||
        revision !== typographyRevision ||
        !content.isConnected ||
        !anchor.element.isConnected ||
        window.innerWidth !== viewportWidth ||
        window.innerHeight !== viewportHeight ||
        Math.abs(content.getBoundingClientRect().width - width) > 1
      )
        return;
      restoreAnchor(anchor);
    });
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
        if (!open) {
          anchorCandidate = null;
          anchorCandidate = captureAnchor()?.element ?? null;
        }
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
      if (!(event.target instanceof Node)) return;
      if (
        !panel.contains(event.target) &&
        !triggers.some((trigger) => trigger.contains(event.target as Node))
      ) {
        // Keyboard navigation can scroll a newly focused article link, including
        // after the panel closes. Do not later return to the old font anchor.
        pendingFontEvents?.abort();
        if (open) close(false);
      }
    },
    { signal }
  );

  closeButton.addEventListener('click', () => close(), { signal });
  resetButton.addEventListener(
    'click',
    () => {
      changePreferences({ ...defaults }, true);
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
      changePreferences({ ...preferences, [key]: control.value });
    },
    { signal }
  );

  const measureLayout = () => {
    measureHeader();
    scheduleFocus();
  };
  const headerObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureLayout) : undefined;
  if (header) headerObserver?.observe(header);
  if (content) headerObserver?.observe(content);
  window.addEventListener('resize', measureLayout, { passive: true, signal });
  window.addEventListener('scroll', scheduleFocus, { passive: true, signal });
  window.visualViewport?.addEventListener('resize', scheduleFocus, { passive: true, signal });
  document.fonts?.addEventListener('loadingdone', scheduleFocus, { signal });
  syncControls();
  measureHeader();
  measureFocus();

  refreshPage = () => {
    syncControls();
    measureHeader();
    scheduleFocus();
  };
  disposePage = () => {
    disposing = true;
    typographyRevision++;
    pendingFontEvents?.abort();
    pendingFontEvents = undefined;
    anchorCandidate = null;
    events.abort();
    headerObserver?.disconnect();
    if (focusFrame) cancelAnimationFrame(focusFrame);
    scrim?.style.removeProperty('--reader-focus-progress');
    header?.removeAttribute('data-reader-focus-reading');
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
