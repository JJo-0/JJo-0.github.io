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
import { auditReadingStudy } from './browser-reading-study-audit.mjs';
import { auditReadingPreferences } from './browser-reading-preferences-audit.mjs';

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
  let preview, chrome, cdp, mobileTarget, homeMediaTarget, newsTarget, actsTarget, rendererTarget, interactionTarget, studyTarget;
  let clicks;
  try {
    preview = await startPreview();
    chrome = await startChrome();
    cdp = await Cdp.connect(chrome.url);

    studyTarget = await attach(cdp);
    console.log('browser-smoke: START reading study');
    await auditReadingStudy(cdp, studyTarget.sessionId);
    console.log('browser-smoke: START reading preferences');
    await auditReadingPreferences(cdp, studyTarget.sessionId);
    await closeAuditTarget(cdp, studyTarget);
    studyTarget = null;

    // Cold mobile must not import the desktop motion engine. Keep this target
    // isolated so later GPU/desktop tests cannot warm its module graph.
    mobileTarget = await attach(cdp);
    console.log('browser-smoke: START mobile motion');
    await auditMobileMotion(cdp, mobileTarget.sessionId);
    await closeAuditTarget(cdp, mobileTarget);
    mobileTarget = null;

    // The Home identity animation is a visible product requirement, not a
    // decorative best-effort asset. Verify actual browser decode/paint before
    // exercising renderer mutations in a separate browsing context.
    homeMediaTarget = await attach(cdp);
    console.log('browser-smoke: START home identity media');
    await auditHomeIdentityMedia(cdp, homeMediaTarget.sessionId);
    await closeAuditTarget(cdp, homeMediaTarget);
    homeMediaTarget = null;

    // Verify decoded inline NEWS images, responsive layout and the public
    // article routes in both preview CI and the deployed Pages smoke run.
    newsTarget = await attach(cdp);
    console.log('browser-smoke: START NEWS media');
    await auditNewsMedia(cdp, newsTarget.sessionId);
    await closeAuditTarget(cdp, newsTarget);
    newsTarget = null;

    // The six Acts articles extend the suite without replacing existing checks.
    actsTarget = await attach(cdp);
    console.log('browser-smoke: START Acts studies');
    await auditActsStudies(cdp, actsTarget.sessionId);
    console.log('browser-smoke: START robot learning');
    await auditRobotLearning(cdp, actsTarget.sessionId);
    console.log('browser-smoke: START lecture images');
    await auditLectureImages(cdp, actsTarget.sessionId);
    console.log('browser-smoke: START analytics');
    await auditAnalytics(cdp, actsTarget.sessionId);
    await closeAuditTarget(cdp, actsTarget);
    actsTarget = null;

    rendererTarget = await attach(cdp);

    // Renderer, GSAP, retry, theme and adaptive-quality transitions mutate a
    // substantial amount of runtime state. Exercise them in an isolated target
    // so none of that state can contaminate the later trusted-link inventory.
    console.log('browser-smoke: START renderer');
    await auditRenderer(cdp, rendererTarget.sessionId);
    await closeAuditTarget(cdp, rendererTarget);
    rendererTarget = null;

    // The exhaustive route audit is about activation and destination, not
    // reveal timing. Give it a fresh browsing target and reduced-motion mode so
    // every accessible first-party target is immediately actionable while the
    // production fallback contract is still exercised.
    setReducedMotionOverride(true);
    interactionTarget = await attach(cdp);
    await installFirstPartyLinkIsolation(cdp, interactionTarget.sessionId);
    console.log('browser-smoke: START trusted link interactions');
    clicks = await auditInteractions(cdp, interactionTarget.sessionId);
  } finally {
    setReducedMotionOverride(null);
    await closeAuditTarget(cdp, studyTarget);
    await closeAuditTarget(cdp, interactionTarget);
    await closeAuditTarget(cdp, rendererTarget);
    await closeAuditTarget(cdp, actsTarget);
    await closeAuditTarget(cdp, newsTarget);
    await closeAuditTarget(cdp, homeMediaTarget);
    await closeAuditTarget(cdp, mobileTarget);
    cdp?.close();
    await stopChild(chrome?.child, 'SIGKILL');
    await stopChild(preview, 'SIGTERM');
    removeProfile(chrome?.profile);
  }
  console.log(`browser-smoke: PASS complete matrix and ${clicks} stable trusted core-route clicks`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('browser-smoke: FAIL');
    console.error(error?.stack || error);
    process.exit(1);
  });
