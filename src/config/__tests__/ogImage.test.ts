import { describe, it, expect } from 'vitest';
import { TOOLS } from '../tools';
import { SUPPORTED_LOCALES } from '../../i18n/locales';
import drawn from '../ogImage.json';

// public/og.png, the card every shared link shows, states the number of tools and languages. It was drawn with these
// numbers; when they change, redraw it with: node scripts/og-image.mjs
describe('sharing card', () => {
  it('shows the current number of tools and languages', () => {
    expect(drawn.tools, 'public/og.png is out of date: run node scripts/og-image.mjs').toBe(TOOLS.length);
    expect(drawn.languages, 'public/og.png is out of date: run node scripts/og-image.mjs').toBe(Object.keys(SUPPORTED_LOCALES).length);
  });
});
