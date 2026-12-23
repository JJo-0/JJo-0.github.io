import searchTitles from '../../site/search-titles.json' with { type: 'json' };

/** Search results cut titles near this width. Hangul counts as two columns. */
export const SEARCH_TITLE_WIDTH = 64;

/** @param {string} text */
export const titleWidth = text =>
  [...text].reduce((width, char) => width + (/[\u1100-\u11ff\u3000-\u9fff\uac00-\ud7af\uff00-\uff60]/u.test(char) ? 2 : 1), 0);

/**
 * Keep the author suffix only when the whole title still fits.
 * @param {string} title
 * @param {string} author
 */
export function titleWithAuthor(title, author) {
  const full = `${title} | ${author}`;
  return titleWidth(full) <= SEARCH_TITLE_WIDTH ? full : title;
}

/** @type {Record<string, { ko?: string, en?: string, koDescription?: string, enDescription?: string }>} */
const entries = searchTitles;

/**
 * Subject-first title and summary for search results, keyed by the Korean slug.
 * @param {string} slug
 * @param {'ko' | 'en'} lang
 */
export const searchCopyFor = (slug, lang) => ({
  title: entries[slug]?.[lang],
  description: entries[slug]?.[`${lang}Description`],
});
