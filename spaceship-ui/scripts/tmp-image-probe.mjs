// Temporary: status, headers and recovery time of refused slide requests.
import fs from 'node:fs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const urls = ['02', '03', '06'].flatMap((c) => fs.readFileSync(`docs/robot-learning/source-assets/ch${c}/manifest.json`, 'utf8').match(/https:\/\/raw\.githubusercontent[^" ]+\.jpg/g));
const status = {}; const recovery = []; let shown = 0;
const end = Date.now() + 45_000;
async function one(url) {
  const r = await fetch(url); const body = Buffer.from(await r.arrayBuffer());
  status[r.status] = (status[r.status] || 0) + 1;
  if (r.status !== 200 && shown++ < 2) console.log('REFUSED', r.status, JSON.stringify(Object.fromEntries(r.headers)), JSON.stringify(body.toString().slice(0, 200)));
  return r.status;
}
while (Date.now() < end) for (const url of urls) {
  if (Date.now() > end) break;
  if (await one(url) !== 200) { const t = Date.now(); let n = 0; do { await sleep(1000); n += 1; } while (await one(url) !== 200 && n < 20); recovery.push([n, Date.now() - t]); }
}
console.log('TOTAL', JSON.stringify({ urls: urls.length, status, recovery }));
