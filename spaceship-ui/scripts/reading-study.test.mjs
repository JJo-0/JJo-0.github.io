import test from 'node:test';
import assert from 'node:assert/strict';
import { createStudySession, formatStudyTime, formatCompactStudyTime } from '../src/lib/navigation/study-clock.mjs';

test('only visible/unpaused time is counted; one timer and no inactive work', () => {
  let now = 0, id = 0;
  const timers = new Map();
  const paints = [];
  const clock = createStudySession(
    () => now,
    (fn, delay) => { timers.set(++id, { fn, delay }); return id; },
    key => timers.delete(key),
    ms => paints.push(ms)
  );
  assert.equal(clock.elapsed(), 0);
  assert.equal(timers.size, 0);
  clock.setActive(true);
  clock.setActive(true);
  assert.equal(timers.size, 1);
  const [key, tick] = [...timers.entries()][0];
  assert.equal(tick.delay, 1000);
  now = 1000;
  timers.delete(key);
  tick.fn();
  assert.equal(paints.at(-1), 1000);
  assert.equal(timers.size, 1);
  now = 1234;
  clock.setActive(false);
  clock.setActive(false);
  assert.equal(clock.elapsed(), 1234);
  assert.equal(timers.size, 0);
  now += 60_000;
  assert.equal(clock.elapsed(), 1234);
  clock.setActive(true);
  now += 766;
  assert.equal(clock.elapsed(), 2000);
  clock.dispose();
  now += 60_000;
  clock.setActive(true);
  assert.equal(clock.elapsed(), 2000);
  assert.equal(timers.size, 0);
  const fresh = createStudySession(() => now, () => 1, () => {}, () => {});
  assert.equal(fresh.elapsed(), 0, 'a new article visit starts from zero');
});

test('stable duration formats, including long sessions', () => {
  assert.equal(formatStudyTime(0), '00:00');
  assert.equal(formatStudyTime(59_999), '00:59');
  assert.equal(formatStudyTime(60_000), '01:00');
  assert.equal(formatStudyTime(3_661_000), '1:01:01');
  assert.equal(formatCompactStudyTime(59_999), '0m');
  assert.equal(formatCompactStudyTime(60_000), '1m');
  assert.equal(formatCompactStudyTime(999*60_000), '999m');
  assert.equal(formatCompactStudyTime(1000*60_000), '16h');
});
