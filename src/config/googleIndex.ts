import type { SupportedLocale } from '../i18n/types.ts';

/**
 * Which pages Google may index. In November 2026 Google dropped most of the site (741 indexed pages to 270 in a week,
 * 734 daily impressions to 4 overnight). The likely reason is too many similar pages too soon on a new domain, so for now
 * it is asked to judge the English site alone. Translated pages stay online for visitors and for other search
 * engines: they carry <meta name="googlebot" content="noindex"> and are listed in sitemap-languages.xml instead.
 *
 * To bring a language or a page back, add it here; the tag, hreflang links and both sitemaps follow.
 */
const LANGUAGES: SupportedLocale[] = ['en'];

/** Translated pages kept: at least 10 impressions at an average position of 15 or better (Search Console, Nov-Dec 2026) */
export const GOOGLE_KEPT_PAGES = ['es/signature-extractor', 'pt/pixels-to-inches', 'pt/meme-generator', 'tr/instagram-post-resizer'];

/** `slug` is empty for a home page; every language keeps its home page */
export function googleIndexed(locale: SupportedLocale, slug = ''): boolean {
  const clean = slug.replace(/^\/|\/$/g, '');
  return !clean || LANGUAGES.includes(locale) || GOOGLE_KEPT_PAGES.includes(`${locale}/${clean}`);
}
