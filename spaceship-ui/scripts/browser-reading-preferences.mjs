import {
  Cdp, attach, removeProfile, startChrome, startPreview, stopChild,
} from './browser-smoke-harness.mjs';
import { auditReadingPreferences } from './browser-reading-preferences-audit.mjs';

let preview, chrome, cdp;
const deadline = setTimeout(() => {
  console.error('reading-preferences: FAIL hard deadline');
  process.exit(1);
}, 180_000);
try {
  preview = await startPreview();
  chrome = await startChrome();
  cdp = await Cdp.connect(chrome.url);
  const { sessionId } = await attach(cdp);
  await auditReadingPreferences(cdp, sessionId);
} catch (error) {
  console.error('reading-preferences: FAIL', error);
  process.exitCode = 1;
} finally {
  cdp?.close();
  await stopChild(chrome?.child, 'SIGKILL');
  await stopChild(preview);
  removeProfile(chrome?.profile);
  clearTimeout(deadline);
}
