// Source timestamps are representative points, not verified slide boundaries.
// Explicit author-provided boundaries take precedence; otherwise use the next
// chronological marker for the SAME recording, never DOM/article order.
const seconds = value => value !== undefined && value !== null && value !== '' && Number.isFinite(Number(value)) && Number(value) >= 0 ? Number(value) : undefined;
export function lectureSegment(current, markers = [], duration) {
  const start = seconds(current.start) ?? seconds(current.time);
  if (start === undefined) return null;
  const explicitEnd = seconds(current.end);
  const next = markers.filter(marker => marker.video === current.video)
    .map(marker => seconds(marker.start) ?? seconds(marker.time))
    .filter(time => time !== undefined && time > start);
  let end = explicitEnd !== undefined && explicitEnd > start ? explicitEnd : next.length ? Math.min(...next) : start + 30;
  const length = seconds(duration);
  if (length !== undefined && length > 0) end = Math.min(end, length);
  return end > start ? { start, end } : null;
}
export function lectureTimecode(seconds) {
  const value = Math.floor(seconds);
  const mm = String(Math.floor(value / 60) % 60).padStart(2, '0');
  const ss = String(value % 60).padStart(2, '0');
  return value >= 3600 ? Math.floor(value / 3600) + ':' + mm + ':' + ss : mm + ':' + ss;
}
