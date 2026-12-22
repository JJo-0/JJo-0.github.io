// Page-local enhancement: no scroll/wheel listener, recurring frame loop,
// asset request, storage, or DOM reparenting.
let installed = false;
let mounted: HTMLElement | null = null;
let disposePage: (() => void) | undefined;

function cleanup() {
  disposePage?.();
  disposePage = undefined;
  mounted = null;
}

function mount() {
  const article = document.querySelector<HTMLElement>('[data-reading-content]');
  if (article === mounted) return;
  cleanup();
  const controls = document.querySelector<HTMLElement>('[data-lecture-reader-controls]');
  const button = controls?.querySelector<HTMLButtonElement>('[data-lecture-reader-toggle]');
  const status = controls?.querySelector<HTMLElement>('[data-lecture-reader-state]');
  if (!article || !controls || !button || !status || typeof ResizeObserver === 'undefined') return;
  const entries = Array.from(article.querySelectorAll<HTMLElement>('[data-lecture-section]')).flatMap(section => {
    const panel = section.querySelector<HTMLElement>(':scope > [data-lecture-panel]');
    const media = panel?.querySelector<HTMLElement>([
      'figure img',
      '[data-original-lecture-pdf] original-pdf-canvas',
      '[data-lecture-video]',
      ':scope > [data-revised-ontology-slide] > img',
      ':scope > [data-ontology-slide-image] > img',
    ].join(', '));
    return panel && media ? [{ section, panel, media, isPdf: media.matches('original-pdf-canvas'), isVideo: media.hasAttribute('data-lecture-video') }] : [];
  });
  if (!entries.length) return;
  mounted = article;
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const events = new AbortController();
  const { signal } = events;
  let enabled = true;
  let frame = 0;
  let top = 0;
  const viewHeight = () => Math.min(window.innerHeight, window.visualViewport?.height ?? window.innerHeight);

  const measure = () => {
    frame = 0;
    if (signal.aborted || !enabled) return;
    // Geometry reads before writes, only on actual layout/viewport changes.
    const headerTop = Math.ceil(header?.getBoundingClientRect().height ?? 0) + 6;
    const viewport = viewHeight();
    const available = viewport - headerTop;
    const sizes = entries.map(({ panel, media }) => ({
      panel: panel.getBoundingClientRect().height,
      media: media.getBoundingClientRect().height,
    }));
    top = headerTop;
    const topValue = top + 'px';
    if (article.style.getPropertyValue('--lecture-top') !== topValue) article.style.setProperty('--lecture-top', topValue);
    for (let i = 0; i < entries.length; i++) {
      const { section, panel, isVideo, isPdf } = entries[i];
      // Leave space to read several lines below a dense, full-page PDF.
      const budget = isPdf ? Math.min(available * .74, available - 180)
        : Math.min(available * .60, available - 160);
      const height = sizes[i].panel;
      // Allocate the remaining panel budget to the media after the actual
      // title and full source caption. Never crop or conceal attribution.
      // Keep a readable image floor; otherwise fall back to ordinary flow.
      const remaining = Math.floor(budget - Math.ceil(height - sizes[i].media) - 2);
      // YouTube requires at least a 200px-high player. Fall back to normal flow
      // rather than hide controls or squeeze the video below its supported size.
      const floor = isVideo ? 200 : 104;
      const cap = viewport >= 541 && height > 0 && remaining >= floor ? remaining + 'px' : '';
      if (panel.style.getPropertyValue('--lecture-image-cap') !== cap) {
        if (cap) panel.style.setProperty('--lecture-image-cap', cap);
        else panel.style.removeProperty('--lecture-image-cap');
      }
      const safe = viewport >= 541 && height > 0 && height <= budget && (!isVideo || remaining >= floor);
      if (safe !== section.hasAttribute('data-lecture-sticky')) section.toggleAttribute('data-lecture-sticky', safe);
      const next = Math.ceil(height) + 'px';
      if (section.style.getPropertyValue('--lecture-panel-height') !== next) section.style.setProperty('--lecture-panel-height', next);
    }
  };
  const schedule = () => {
    if (!frame && enabled && !signal.aborted) frame = requestAnimationFrame(measure);
  };
  const observer = new ResizeObserver(schedule);
  const startObserving = () => {
    if (header) observer.observe(header);
    for (const { panel } of entries) observer.observe(panel);
  };
  const stopObserving = () => {
    observer.disconnect();
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };

  function visibleAnchor() {
    const rect = article!.getBoundingClientRect();
    if (rect.bottom <= top || rect.top >= viewHeight()) return null;
    const x = rect.left + rect.width / 2;
    const y = Math.max(top + 8, viewHeight() * .77);
    const element = document.elementsFromPoint(x, y)
      .map(node => node.closest<HTMLElement>('p,li,td,th,blockquote,pre,figure,h2,h3,h4'))
      .find(node => node && article!.contains(node) && !node.closest('[data-lecture-panel]'));
    return element ? { element, y: element.getBoundingClientRect().top } : null;
  }

  const apply = (next: boolean, preserve = false) => {
    const anchor = preserve ? visibleAnchor() : null;
    enabled = next;
    stopObserving();
    article.dataset.lectureMode = enabled ? 'sticky' : 'normal';
    button.setAttribute('aria-pressed', String(enabled));
    status.textContent = enabled ? status.dataset.on ?? '' : status.dataset.off ?? '';
    if (enabled) {
      measure();
      startObserving();
    } else {
      for (const { section, panel } of entries) {
        section.removeAttribute('data-lecture-sticky');
        panel.style.removeProperty('--lecture-image-cap');
      }
    }
    if (anchor?.element.isConnected) {
      const delta = anchor.element.getBoundingClientRect().top - anchor.y;
      if (Math.abs(delta) > .5) window.scrollBy({ top: delta, behavior: 'instant' });
    }
  };

  // A pinned heading's viewport rectangle is not its document position.
  // Preserve same-document hash links, including the existing TOC.
  document.addEventListener('click', event => {
    if (!enabled || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const href = new URL(link.href, location.href);
    if (href.origin !== location.origin || href.pathname.replace(/\/+$/, '') !== location.pathname.replace(/\/+$/, '') || href.search !== location.search || !href.hash) return;
    let id: string;
    try { id = decodeURIComponent(href.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    const section = target?.closest<HTMLElement>('[data-lecture-section][data-lecture-sticky]');
    const panel = section?.querySelector<HTMLElement>(':scope > [data-lecture-panel]');
    if (!target || !section || !panel || !article.contains(section) || getComputedStyle(panel).position !== 'sticky') return;
    const pinned = panel.contains(target);
    const origin = pinned ? section : target;
    const offset = top + (pinned ? 0 : panel.getBoundingClientRect().height + 8);
    const destination = Math.max(0, window.scrollY + origin.getBoundingClientRect().top - offset);
    event.preventDefault();
    event.stopPropagation();
    if (href.hash !== location.hash) history.pushState(null, '', href.hash);
    if (event.detail === 0) {
      if (!target.hasAttribute('tabindex') && target.tabIndex < 0) target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
    window.scrollTo({ top: destination, behavior: 'instant' });
  }, { capture: true, signal });

  button.addEventListener('click', () => apply(!enabled, true), { signal });
  window.addEventListener('resize', schedule, { passive: true, signal });
  window.visualViewport?.addEventListener('resize', schedule, { passive: true, signal });
  document.fonts?.addEventListener('loadingdone', schedule, { signal });
  controls.hidden = false;
  apply(true);

  disposePage = () => {
    events.abort();
    stopObserving();
    controls.hidden = true;
    delete article.dataset.lectureMode;
    article.style.removeProperty('--lecture-top');
    for (const { section, panel } of entries) {
      section.removeAttribute('data-lecture-sticky');
      section.style.removeProperty('--lecture-panel-height');
      panel.style.removeProperty('--lecture-image-cap');
    }
  };
}

export function installLectureReader() {
  if (installed) return;
  installed = true;
  document.addEventListener('astro:before-swap', cleanup);
  document.addEventListener('astro:after-swap', mount);
  document.addEventListener('astro:page-load', mount);
  window.addEventListener('pagehide', cleanup);
  window.addEventListener('pageshow', mount);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
}
