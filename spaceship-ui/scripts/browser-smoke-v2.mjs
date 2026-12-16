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
import { auditInteractionGroup } from './browser-interaction-audits-v4.mjs';
import { TRUSTED_INTERACTION_PHASE_IDS } from './browser-smoke-trusted-contract.mjs';
import { auditNewsMedia } from './browser-news-media-audit.mjs';
import { auditActsStudies } from './browser-acts-study-audit.mjs';
import { auditRobotLearning } from './browser-robot-learning-audit.mjs';
import { auditLectureImages } from './browser-lecture-image-audit.mjs';
import { auditAnalytics } from './browser-analytics-audit.mjs';
import { auditReadingStudy } from './browser-reading-study-audit.mjs';
import { auditReadingPreferences } from './browser-reading-preferences-audit.mjs';
import { auditLectureReader } from './browser-lecture-reader-audit.mjs';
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
  let preview, chrome, cdp, target, actsTarget, studyTarget;
  let clicks = 0;
  try {
    preview = await startPreview();
    chrome = await startChrome();
    cdp = await Cdp.connect(chrome.url);

    // Preserve the complete default sequence and its cold mobile/renderer
    // isolation. CI partitions phases across independent browser processes;
    // concurrently mutating targets in this shared browser is not safe.
    const phases = [
      { id: 'reading-study', label: 'reading study', run: auditReadingStudy, study: true },
      { id: 'reading-preferences', label: 'reading preferences + lecture reader', run: async (cdp, sessionId) => {
        await auditReadingPreferences(cdp, sessionId);
        await auditLectureReader(cdp, sessionId);
      }, study: true },
      { id: 'mobile-motion', label: 'mobile motion', run: auditMobileMotion },
      { id: 'home-media', label: 'home identity media', run: auditHomeIdentityMedia },
      { id: 'news-media', label: 'NEWS media', run: auditNewsMedia },
      { id: 'acts-studies', label: 'Acts studies', run: auditActsStudies, articles: true },
      { id: 'robot-learning', label: 'robot learning', run: auditRobotLearning, articles: true },
      // Measure a cold first view in its own tab, away from the scrolled study pages.
      { id: 'lecture-images', label: 'lecture images', run: auditLectureImages },
      { id: 'analytics', label: 'analytics', run: auditAnalytics, articles: true },
      { id: 'renderer', label: 'renderer', run: auditRenderer },
      ...TRUSTED_INTERACTION_PHASE_IDS.map(id => ({ id, label: id,
        run: (cdp, sessionId) => auditInteractionGroup(cdp, sessionId, id), trusted: true })),
    ];
    assert.deepEqual(phases.map(phase => phase.id), SMOKE_PHASE_IDS,
      'Browser phase registry must match the exhaustive shard plan');
    for (const phase of phases) {
      if (!selectedPhases.includes(phase.id)) continue;
      // Keep the upstream study -> preferences shared target, then close it
      // before cold mobile starts in a fresh target.
      if (!phase.study && studyTarget) {
        await closeAuditTarget(cdp, studyTarget);
        studyTarget = null;
      }
      if (!phase.articles && actsTarget) {
        await closeAuditTarget(cdp, actsTarget);
        actsTarget = null;
      }
      if (phase.trusted) setReducedMotionOverride(true);
      if (phase.study) {
        studyTarget ??= await attach(cdp);
        target = studyTarget;
      } else if (phase.articles) {
        actsTarget ??= await attach(cdp);
        target = actsTarget;
      } else {
        target = await attach(cdp);
      }
      if (phase.trusted) await installFirstPartyLinkIsolation(cdp, target.sessionId);
      console.log(`browser-smoke: START ${phase.label}`);
      const started = Date.now();
      const result = await phase.run(cdp, target.sessionId);
      if (phase.trusted) clicks += result.clickCount;
      if (!phase.articles && !phase.study) await closeAuditTarget(cdp, target);
      target = null;
      if (phase.trusted) setReducedMotionOverride(null);
      receipt.complete(phase.id, Date.now() - started, phase.trusted ? result : undefined);
    }
  } finally {
    setReducedMotionOverride(null);
    if (target !== actsTarget && target !== studyTarget) await closeAuditTarget(cdp, target);
    await closeAuditTarget(cdp, studyTarget);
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
