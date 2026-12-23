import { describe, it, expect } from 'vitest';
import { TOOLS } from '../tools';
import { GOOGLE_KEPT_PAGES, googleIndexed } from '../googleIndex';
import { getHreflangLinks, SUPPORTED_LOCALES } from '../../i18n/locales';

const SITE = 'https://tadafile.com';

describe('pages Google may index', () => {
  it('keeps English and every home page, and hides other translations', () => {
    expect(googleIndexed('en', 'merge-pdf')).toBe(true);
    expect(googleIndexed('ja')).toBe(true);
    expect(googleIndexed('ja', 'merge-pdf')).toBe(false);
    expect(googleIndexed('es', 'signature-extractor')).toBe(true);
  });
  it('lists only pages that exist', () => {
    for (const page of GOOGLE_KEPT_PAGES) {
      const [locale, slug] = page.split('/');
      expect(Object.keys(SUPPORTED_LOCALES), page).toContain(locale);
      expect(TOOLS.some((t) => t.slug === slug), page).toBe(true);
    }
  });
  it('never points hreflang at a hidden page', () => {
    expect(getHreflangLinks('merge-pdf', SITE)).toEqual([]);
    expect(getHreflangLinks('signature-extractor', SITE).map((l) => l.lang)).toEqual(['en', 'es', 'x-default']);
    expect(getHreflangLinks('', SITE)).toHaveLength(Object.keys(SUPPORTED_LOCALES).length + 1);
  });
});
