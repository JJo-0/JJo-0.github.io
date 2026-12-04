import { createStudySession, formatStudyTime, formatCompactStudyTime } from './study-clock.mjs';

// Only the current article owns a clock. The existing reading-progress page
// lifecycle disposes it on navigation, including pagehide and BFCache restores.
export function mountStudyClock(root: HTMLElement, compact: HTMLElement | null): () => void {
  const output = root.querySelector<HTMLElement>('[data-study-elapsed]');
  const toggle = root.querySelector<HTMLButtonElement>('[data-study-toggle]');
  if (!output || !toggle) return () => {};
  const events = new AbortController();
  let paused = false;
  let lastTime = '';
  let lastCompact = '';
  // Move the same clock, never start a second session when the viewport changes.
  const origin = root.parentElement;
  const sidebar = document.querySelector<HTMLElement>('[data-study-sidebar]');
  const desktop = window.matchMedia('(min-width: 1024px)');
  const placeClock = () => {
    const destination = desktop.matches && sidebar ? sidebar : origin;
    if (destination?.isConnected && root.parentElement !== destination) {
      const wasFocused = root.contains(document.activeElement);
      destination.appendChild(root);
      if (wasFocused) toggle.focus({ preventScroll: true });
    }
  };
  desktop.addEventListener('change', placeClock, { signal: events.signal });
  placeClock();

  const paint = (ms: number) => {
    const next = formatStudyTime(ms);
    if (next !== lastTime) {
      output.textContent = next;
      lastTime = next;
    }
    const minute = formatCompactStudyTime(ms);
    if (compact && minute !== lastCompact) {
      compact.textContent = minute;
      lastCompact = minute;
    }
  };
  const session = createStudySession(
    () => performance.now(),
    (callback, delay) => window.setTimeout(callback, delay),
    (id) => window.clearTimeout(id),
    paint
  );
  const sync = () => session.setActive(!paused && !document.hidden);
  const updateButton = () => {
    toggle.textContent = paused ? (toggle.dataset.resumeLabel ?? '') : (toggle.dataset.pauseLabel ?? '');
    root.dataset.studyPaused = String(paused);
  };
  toggle.addEventListener('click', () => {
    paused = !paused;
    updateButton();
    sync();
  }, { signal: events.signal });
  document.addEventListener('visibilitychange', sync, { signal: events.signal });
  paint(0);
  updateButton();
  root.hidden = false;
  if (compact) compact.hidden = false;
  sync();

  return () => {
    events.abort();
    session.dispose();
    root.hidden = true;
    if (origin?.isConnected && root.parentElement !== origin) origin.appendChild(root);
    if (compact) compact.hidden = true;
  };
}
