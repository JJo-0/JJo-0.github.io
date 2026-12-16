// Only geometry affects activation. Appearance strength remains a preference.
const clamp = value => Math.max(0, Math.min(1, value));
const smoothstep = value => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

/**
 * Continuous opacity at the reading line, halfway below the sticky header.
 * @param {{top:number,bottom:number,viewport:number,header:number,scrollY:number,remaining:number}} geometry
 */
export function readerFocusProgress({top, bottom, viewport, header, scrollY, remaining}) {
  if (![top, bottom, viewport, header, scrollY, remaining].every(Number.isFinite)) return 0;
  const usable = viewport - Math.max(0, header);
  if (usable < 160 || bottom <= top || scrollY <= 0 || remaining <= 0) return 0;
  const line = Math.max(0, header) + usable * .5;
  const fade = Math.min(180, Math.max(80, usable * .24));
  const edge = Math.min(120, usable * .2);
  return smoothstep(Math.min((line - top) / fade, (bottom - line) / fade, scrollY / edge, remaining / edge));
}
