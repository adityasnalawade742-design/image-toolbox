/**
 * The tools someone opened recently and the ones they starred, kept in this browser's local storage only: they are
 * never sent anywhere. Tool pages record a visit and toggle the star; the home page shows both lists.
 */
export const RECENT_KEY = 'tf-recent';
export const FAVORITES_KEY = 'tf-favorites';
export const MAX_RECENT = 8;
export const MAX_FAVORITES = 24;

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** A stored list, cleaned: only slug-shaped strings, no repeats. Anything unreadable counts as empty */
export function parseList(raw: string | null | undefined, max: number): string[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    const out: string[] = [];
    for (const item of value) {
      if (typeof item === 'string' && SLUG.test(item) && !out.includes(item)) out.push(item);
      if (out.length >= max) break;
    }
    return out;
  } catch {
    return [];
  }
}

/** The recent list after opening `slug`: it moves to the front, and the oldest drops off past `max` */
export const withVisit = (list: string[], slug: string, max = MAX_RECENT) => [slug, ...list.filter((s) => s !== slug)].slice(0, max);

/** The favorites after starring or unstarring `slug`; a new favorite goes first */
export const withToggled = (list: string[], slug: string, max = MAX_FAVORITES) =>
  list.includes(slug) ? list.filter((s) => s !== slug) : [slug, ...list].slice(0, max);

// Storage can be missing or refuse writes (private browsing, storage turned off): the lists then simply stay empty
function read(key: string, max: number): string[] {
  try {
    return parseList(localStorage.getItem(key), max);
  } catch {
    return [];
  }
}
function write(key: string, list: string[]) {
  try {
    if (list.length) localStorage.setItem(key, JSON.stringify(list));
    else localStorage.removeItem(key);
  } catch {
    // not saved: nothing else depends on it
  }
}

export const recentTools = () => read(RECENT_KEY, MAX_RECENT);
export const favoriteTools = () => read(FAVORITES_KEY, MAX_FAVORITES);
export const recordVisit = (slug: string) => write(RECENT_KEY, withVisit(recentTools(), slug));
export const clearRecent = () => write(RECENT_KEY, []);

/** Stars or unstars a tool and says whether it is now a favorite */
export function toggleFavorite(slug: string): boolean {
  const next = withToggled(favoriteTools(), slug);
  write(FAVORITES_KEY, next);
  return next.includes(slug);
}
