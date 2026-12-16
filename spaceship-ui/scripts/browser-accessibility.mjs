import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import axe from 'axe-core';
import {
  Cdp, attach, evaluate, navigate, removeProfile, startChrome, startPreview, stopChild, viewport,
} from './browser-smoke-harness.mjs';

const lecture = '/posts/information-theory-011-hidden-markov-stationary-ergodic-aep/';
const routes = ['/', '/en/', '/research/', lecture, `/en${lecture}`];
const viewports = [
  { width: 390, height: 844, mobile: true, touch: true },
  { width: 1440, height: 900 },
];
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const reportPath = 'citation-audit/accessibility.json';
const report = [];

let preview, chrome, cdp;
try {
  preview = await startPreview();
  chrome = await startChrome();
  cdp = await Cdp.connect(chrome.url);
  const { sessionId } = await attach(cdp, { normalizeHistoryPath: false });
  for (const size of viewports) {
    await viewport(cdp, sessionId, { ...size, reduced: true });
    for (const route of routes) {
      await navigate(cdp, sessionId, route);
      await evaluate(cdp, sessionId, `${axe.source}\ntrue`);
      const violations = await evaluate(cdp, sessionId, `(async () => {
        await document.fonts.ready;
        const result = await axe.run({
          runOnly: { type: 'tag', values: ${JSON.stringify(tags)} },
          resultTypes: ['violations'],
        });
        return result.violations.map(({ id, impact, nodes }) => ({
          id, impact, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
        }));
      })()`);
      report.push({ route, width: size.width, violations });
      console.log(`axe-core ${size.width}px ${route}: ${violations.length ? violations.map(rule => rule.id).join(', ') : 'PASS'}`);
    }
  }
  assert.equal(report.flatMap(result => result.violations).length, 0, `Accessibility violations in ${reportPath}`);
} finally {
  cdp?.close();
  await stopChild(chrome?.child);
  await stopChild(preview);
  if (chrome) removeProfile(chrome.profile);
  await mkdir(dirname(reportPath), { recursive: true });
  await writeFile(reportPath, JSON.stringify(report, null, 2) + '\n');
}
