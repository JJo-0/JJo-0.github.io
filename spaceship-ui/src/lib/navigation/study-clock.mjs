// A reading session owns no persistent state, I/O, or analytics.
/**
 * @param {() => number} now
 * @param {(callback: () => void, delay: number) => number} schedule
 * @param {(id: number) => void} cancel
 * @param {(elapsedMs: number) => void} paint
 */
export function createStudySession(now, schedule, cancel, paint) {
  let accumulated = 0;
  /** @type {number|null} */
  let started = null;
  /** @type {number|null} */
  let timer = null;
  let disposed = false;
  const elapsed = () => accumulated + (started === null ? 0 : Math.max(0, now() - started));
  const stopTimer = () => {
    if (timer !== null) cancel(timer);
    timer = null;
  };
  const arm = () => {
    if (disposed || started === null || timer !== null) return;
    timer = schedule(() => {
      timer = null;
      if (disposed || started === null) return;
      paint(elapsed());
      arm();
    }, Math.max(1, Math.ceil(1000 - elapsed() % 1000)));
  };
  return {
    /** @param {boolean} active */
    setActive(active) {
      if (disposed || active === (started !== null)) return;
      const at = now();
      if (active) {
        started = at;
        paint(elapsed());
        arm();
      } else {
        accumulated += Math.max(0, at - (started ?? at));
        started = null;
        stopTimer();
        paint(accumulated);
      }
    },
    elapsed,
    dispose() {
      disposed = true;
      if (started !== null) accumulated = elapsed();
      started = null;
      stopTimer();
    },
  };
}

/** @param {number} ms */
export function formatStudyTime(ms) {
  const seconds = Math.floor(Math.max(0, ms) / 1000);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  /** @param {number} n */
  const pad = n => String(n).padStart(2, '0');
  return (hours ? hours + ':' : '') + pad(minutes) + ':' + pad(seconds % 60);
}

/** @param {number} ms */
export function formatCompactStudyTime(ms) {
  const minutes = Math.floor(Math.max(0, ms) / 60_000);
  const hours = Math.floor(minutes / 60);
  return minutes < 1000 ? minutes + 'm' : hours < 100 ? hours + 'h' : '99h+';
}
