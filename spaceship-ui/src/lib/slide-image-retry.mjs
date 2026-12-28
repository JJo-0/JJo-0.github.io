// Lecture slides come from another host, whose CDN sometimes answers 503 for 1
// to 8 seconds. A browser never asks again for an image that failed, so ask
// again a few times, waiting longer each time, and then leave it broken.
const failed = image => image.complete && image.naturalWidth === 0;

async function retry(image, delays) {
  for (const delay of delays) {
    await new Promise(resolve => setTimeout(resolve, delay));
    if (!image.isConnected || !failed(image)) return;
    // The 503 may be cached for minutes, so replace it with a fresh answer.
    const response = await fetch(image.src, { cache: 'reload', referrerPolicy: 'no-referrer' }).catch(() => null);
    if (response?.ok) {
      await response.blob().catch(() => {});
      // Assigning the same address loads the image again, now from the cache.
      image.src = image.getAttribute('src');
      return;
    }
    if (response && response.status < 500) return;
  }
}

export function installSlideImageRetry(selector, delays = [1_000, 2_000, 4_000, 8_000]) {
  const started = new WeakSet();
  const start = image => {
    if (started.has(image)) return;
    started.add(image);
    void retry(image, delays);
  };
  // Error events do not bubble, but they can be captured on the document.
  document.addEventListener('error', event => {
    if (event.target instanceof HTMLImageElement && event.target.matches(selector)) start(event.target);
  }, true);
  // The first slide may have failed before this script ran.
  const sweep = () => {
    for (const image of document.querySelectorAll(selector)) if (failed(image)) start(image);
  };
  sweep();
  document.addEventListener('astro:page-load', sweep);
}
