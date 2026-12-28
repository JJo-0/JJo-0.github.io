import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { evaluate, fetchPublic, waitExpression } from './browser-smoke-harness.mjs';

// The robot-learning articles show slides from a pinned commit on
// raw.githubusercontent.com. Some of its CDN nodes answer a share of requests
// with `503 Backend.max_conn reached`, and it takes 1 to 8 seconds to clear. A
// browser never asks again for an image that failed, so fetch the slides here,
// check them against the reviewed hashes, and hand those bytes to the page.
const HOST = 'https://raw.githubusercontent.com/';
const CHAPTERS = [2, 3, 4, 5, 6, 7];
const FETCH_POLICY = Object.freeze({ attempts: 10, backoff: 500 });

function pinnedSlides(node, found = new Map()) {
  if (!node || typeof node !== 'object') return found;
  if (typeof node.url === 'string' && node.url.startsWith(HOST) && node.url.endsWith('.jpg') && node.sha256) {
    found.set(node.url, node.sha256);
  }
  for (const value of Object.values(node)) pinnedSlides(value, found);
  return found;
}

export function readPinnedSlides(chapters = CHAPTERS) {
  const slides = new Map();
  for (const chapter of chapters) {
    const file = new URL(`../../docs/robot-learning/source-assets/ch${String(chapter).padStart(2, '0')}/manifest.json`, import.meta.url);
    const size = slides.size;
    pinnedSlides(JSON.parse(fs.readFileSync(file, 'utf8')), slides);
    if (slides.size === size) throw new Error(`Chapter ${chapter}: no pinned slides in its manifest`);
  }
  return slides;
}

// Only server and network failures are asked again; a missing or changed slide fails.
export async function fetchSlide(url, sha256, policy = FETCH_POLICY) {
  const response = await fetchPublic(url, {}, policy);
  if (response.status !== 200) throw new Error(`Lecture slide ${url}: HTTP ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const actual = createHash('sha256').update(bytes).digest('hex');
  if (actual !== sha256) throw new Error(`Lecture slide ${url}: sha256 ${actual}, reviewed ${sha256}`);
  return bytes;
}

// Returns a function that stops serving the slides to this target.
export async function serveLectureSlides(cdp, sessionId) {
  const queue = [...readPinnedSlides()];
  const bodies = new Map();
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let next = queue.pop(); next; next = queue.pop()) bodies.set(next[0], (await fetchSlide(...next)).toString('base64'));
  }));
  const respond = ({ data }) => {
    const message = JSON.parse(String(data));
    if (message.method !== 'Fetch.requestPaused' || message.sessionId !== sessionId) return;
    const { requestId, request } = message.params;
    const body = bodies.get(request.url);
    const answer = body
      ? cdp.send('Fetch.fulfillRequest', { requestId, responseCode: 200, body,
        responseHeaders: [{ name: 'Content-Type', value: 'image/jpeg' }, { name: 'Cache-Control', value: 'max-age=300' }] }, sessionId)
      : cdp.send('Fetch.continueRequest', { requestId }, sessionId);
    // A navigation can cancel a paused request before it is answered.
    answer.catch(() => {});
  };
  cdp.socket.addEventListener('message', respond);
  await cdp.send('Fetch.enable', { patterns: [{ urlPattern: `${HOST}*` }] }, sessionId);
  return async () => {
    await cdp.send('Fetch.disable', {}, sessionId);
    cdp.socket.removeEventListener('message', respond);
  };
}

export async function waitForImage(cdp, sessionId, selector, index, label, timeout) {
  const image = `document.querySelectorAll(${JSON.stringify(selector)})[${index}]`;
  try {
    await waitExpression(cdp, sessionId, `(() => {const e=${image};return e.complete&&e.naturalWidth>0;})()`, label, timeout);
  } catch (error) {
    const state = await evaluate(cdp, sessionId, `(() => {const e=${image};return {src:e.currentSrc||e.src,complete:e.complete,naturalWidth:e.naturalWidth};})()`);
    throw new Error(`${error.message}; image ${index} ${JSON.stringify(state)}`, { cause: error });
  }
}
