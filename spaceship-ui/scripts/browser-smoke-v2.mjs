import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  Cdp,
  attach,
  removeProfile,
  setReducedMotionOverride,
  startChrome,
  startPreview,
  stopChild,
} from './browser-smoke-harness.mjs';
import { auditHomeIdentityMedia } from './browser-home-media-audit.mjs';
import { auditMobileMotion } from './browser-mobile-motion-audit.mjs';
import { auditRenderer } from './browser-renderer-audit-v2.mjs';
import { auditInteractions } from './browser-interaction-audits-v4.mjs';
import { auditNewsMedia } from './browser-news-media-audit.mjs';
import { auditActsStudies } from './browser-acts-study-audit.mjs';
import { auditRobotLearning } from './browser-robot-learning-audit.mjs';
import { auditLectureImages } from './browser-lecture-image-audit.mjs';
import { auditAnalytics } from './browser-analytics-audit.mjs';
import { createShardRecorder, readShardConfig, shardOutputDirectory,
  SMOKE_PHASE_IDS, smokeShardPlan, smokeSuccessMarker } from './ci-shard-contract.mjs';

const shard = readShardConfig();
const selectedPhases = smokeShardPlan(shard.total)[shard.index];
const outputDirectory = shardOutputDirectory('smoke-review', shard);
const receipt = createShardRecorder({ suite: 'smoke', config: shard,
  expectedIds: selectedPhases, outputDirectory });

async function closeAuditTarget(cdp, target) {
  if (!target) return;
  try {
    await cdp.send('Target.detachFromTarget', { sessionId: target.sessionId });
  } catch {}
  try {
    await cdp.send('Target.closeTarget', { targetId: target.targetId });
  } catch {}
}

async function installFirstPartyLinkIsolation(cdp, sessionId) {
  await cdp.send(
    'Page.addScriptToEvaluateOnNewDocument',
    {
      source: `
        (() => {
          // Google/AdSense may inject annotation anchors into live prose, e.g.
          // <a href="#" class="google-anno">Robotics</a>. They are not
          // repository-owned navigation and must not enter the first-party
          // trusted-link inventory. Keep every real site link untouched.
          const selector = 'a.google-anno[href="#"]';
          const scrub = () => {
            document.querySelectorAll(selector).forEach((node) => node.remove());
          };
          const install = () => {
            scrub();
            if (window.__jjoSmokeGoogleAnnotationObserver || !document.documentElement) return;
            const observer = new MutationObserver(scrub);
            observer.observe(document.documentElement, { childList: true, subtree: true });
            window.__jjoSmokeGoogleAnnotationObserver = observer;
          };

          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', install, { once: true });
          } else {
            install();
          }
          document.addEventListener('astro:after-swap', scrub);
          document.addEventListener('astro:page-load', scrub);
        })();
      `,
    },
    sessionId,
  );
}

async function main() {
  let preview, chrome, cdp, target, actsTarget;
  let clicks;
  try {
    preview = await startPreview();
    chrome = await startChrome();
    cdp = await Cdp.connect(chrome.url);

    // Preserve the complete default sequence and its cold mobile/renderer
    // isolation. CI partitions phases across independent browser processes;
    // concurrently mutating targets in this shared browser is not safe.
    const phases = [
      { id: 'mobile-motion', label: 'mobile motion', run: auditMobileMotion },
      { id: 'home-media', label: 'home identity media', run: auditHomeIdentityMedia },
      { id: 'news-media', label: 'NEWS media', run: auditNewsMedia },
      { id: 'acts-studies', label: 'Acts studies', run: auditActsStudies, articles: true },
      { id: 'robot-learning', label: 'robot learning', run: auditRobotLearning, articles: true },
      { id: 'lecture-images', label: 'lecture images', run: auditLectureImages, articles: true },
      { id: 'analytics', label: 'analytics', run: auditAnalytics, articles: true },
      { id: 'renderer', label: 'renderer', run: auditRenderer },
      { id: 'trusted-links', label: 'trusted link interactions', run: auditInteractions },
    ];
    assert.deepEqual(phases.map(phase => phase.id), SMOKE_PHASE_IDS,
      'Browser phase registry must match the exhaustive shard plan');
    for (const phase of phases) {
      if (!selectedPhases.includes(phase.id)) continue;
      if (!phase.articles && actsTarget) {
        await closeAuditTarget(cdp, actsTarget);
        actsTarget = null;
      }
      if (phase.id === 'trusted-links') setReducedMotionOverride(true);
      if (phase.articles) {
        actsTarget ??= await attach(cdp);
        target = actsTarget;
      } else {
        target = await attach(cdp);
      }
      if (phase.id === 'trusted-links') await installFirstPartyLinkIsolation(cdp, target.sessionId);
      console.log(`browser-smoke: START ${phase.label}`);
      const started = Date.now();
      const result = await phase.run(cdp, target.sessionId);
      if (phase.id === 'trusted-links') clicks = result;
      if (!phase.articles) await closeAuditTarget(cdp, target);
      target = null;
      receipt.complete(phase.id, Date.now() - started);
    }
  } finally {
    setReducedMotionOverride(null);
    if (target !== actsTarget) await closeAuditTarget(cdp, target);
    await closeAuditTarget(cdp, actsTarget);
    cdp?.close();
    await stopChild(chrome?.child, 'SIGKILL');
    await stopChild(preview, 'SIGTERM');
    removeProfile(chrome?.profile);
    // Older phase modules write named screenshots to citation-audit. Preserve
    // them under this shard's artifact directory without changing assertions.
    if (shard.enabled && fs.existsSync('citation-audit')) {
      fs.cpSync('citation-audit', path.join(outputDirectory, 'citation-audit'), { recursive: true });
    }
  }
  receipt.pass();
  console.log(`${smokeSuccessMarker(shard)}${shard.enabled ? '' : ` and ${clicks} stable trusted core-route clicks`}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    receipt.fail(error);
    console.error('browser-smoke: FAIL');
    console.error(error?.stack || error);
    process.exit(1);
  });
