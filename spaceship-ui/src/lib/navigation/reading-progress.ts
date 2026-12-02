import { mountStudyClock } from './reading-study';

let installed = false;
let currentMeter: HTMLElement | null = null;
let disposePage: (() => void) | undefined;
let refreshPage: (() => void) | undefined;

function cleanup() {
  disposePage?.();
  disposePage = undefined;
  refreshPage = undefined;
  currentMeter = null;
}

function mount() {
  const meter = document.querySelector<HTMLElement>('[data-reading-progress]');
  if (meter && meter === currentMeter) {
    refreshPage?.();
    return;
  }
  cleanup();
  const main = document.getElementById('main-content');
  const value = document.querySelector<HTMLElement>('[data-reading-progress-value]');
  const fill = meter?.querySelector<HTMLElement>('[data-reading-progress-fill]');
  if (!meter || !main || !value || !fill) return;

  currentMeter = meter;
  const article = main.querySelector<HTMLElement>('[data-reading-content]');
  const content = article ?? main;
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const label = (article ? meter.dataset.articleLabel : meter.dataset.pageLabel) ?? '';
  meter.setAttribute('aria-label', label);
  value.title = label;

  const study = main.querySelector<HTMLElement>('[data-study-clock]');
  const compact = document.querySelector<HTMLElement>('[data-study-clock-compact]');
  const disposeStudy = study ? mountStudyClock(study, compact) : undefined;

  const events = new AbortController();
  const { signal } = events;
  let frame = 0;
  let geometryDirty = true;
  let start = 0,
    end = 0;
  let lastScale = '',
    lastPercent = -1;

  const paint = () => {
    frame = 0;
    if (document.hidden || signal.aborted) return;
    const scrollY = window.scrollY;
    const scroll = Math.max(0, scrollY);
    if (geometryDirty) {
      // All layout reads precede writes. Scroll-only frames reuse this range.
      const bounds = content.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const headerHeight = header?.getBoundingClientRect().height ?? 0;
      const maximumScroll = Math.max(0, document.documentElement.scrollHeight - viewportHeight);
      end = Math.max(0, Math.min(maximumScroll, scrollY + bounds.bottom - viewportHeight));
      start = Math.min(end, Math.max(0, scrollY + bounds.top - headerHeight));
      geometryDirty = false;
    }

    // A short region is complete when its bottom is visible. The one-pixel
    // tolerance handles fractional layout coordinates at the scroll limit.
    const ratio =
      scroll + 1 >= end
        ? 1
        : end > start
          ? Math.max(0, Math.min(1, (scroll - start) / (end - start)))
          : 0;
    const scale = ratio.toFixed(4);
    const percent = Math.floor(ratio * 100);
    if (scale !== lastScale) {
      fill.style.transform = `scaleX(${scale})`;
      lastScale = scale;
    }
    if (percent !== lastPercent) {
      value.textContent = `${percent}%`;
      meter.setAttribute('aria-valuenow', String(percent));
      lastPercent = percent;
    }
    if (meter.hidden) {
      meter.hidden = false;
      value.style.visibility = 'visible';
    }
  };

  const schedule = () => {
    if (!frame && !document.hidden) frame = requestAnimationFrame(paint);
  };
  const invalidate = () => {
    geometryDirty = true;
    schedule();
  };
  const cancelFrame = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };
  const resizeObserver = new ResizeObserver(invalidate);
  for (const element of new Set([document.body, main, content, header])) {
    if (element) resizeObserver.observe(element);
  }
  window.addEventListener('scroll', schedule, { passive: true, signal });
  window.addEventListener('resize', invalidate, { passive: true, signal });
  window.addEventListener('hashchange', invalidate, { signal });
  window.addEventListener('popstate', invalidate, { signal });
  window.visualViewport?.addEventListener('resize', invalidate, { passive: true, signal });
  main.addEventListener('load', invalidate, { capture: true, signal });
  main.addEventListener('toggle', invalidate, { capture: true, signal });
  document.fonts?.addEventListener('loadingdone', invalidate, { signal });
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.hidden) cancelFrame();
      else invalidate();
    },
    { signal }
  );

  refreshPage = invalidate;
  disposePage = () => {
    disposeStudy?.();
    events.abort();
    resizeObserver.disconnect();
    cancelFrame();
  };
  schedule();
}

export function installReadingProgress() {
  if (installed) return;
  installed = true;
  document.addEventListener('astro:before-swap', cleanup);
  document.addEventListener('astro:after-swap', mount);
  document.addEventListener('astro:page-load', mount);
  window.addEventListener('pagehide', cleanup);
  window.addEventListener('pageshow', mount);
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
}
