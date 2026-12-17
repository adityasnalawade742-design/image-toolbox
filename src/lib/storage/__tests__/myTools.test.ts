import { describe, it, expect, beforeEach } from 'vitest';
import { parseList, withVisit, withToggled, recordVisit, recentTools, toggleFavorite, favoriteTools, clearRecent, RECENT_KEY, MAX_RECENT } from '../myTools';

describe('parseList', () => {
  it('keeps slug-shaped strings, once each', () => {
    expect(parseList('["crop-image","merge-pdf","crop-image"]', 8)).toEqual(['crop-image', 'merge-pdf']);
  });
  it('drops anything that is not a tool slug', () => {
    expect(parseList('["crop-image", 42, "<script>", "../x", "", "Merge-PDF"]', 8)).toEqual(['crop-image']);
  });
  it('reads damaged or missing storage as empty', () => {
    expect(parseList(null, 8)).toEqual([]);
    expect(parseList('not json', 8)).toEqual([]);
    expect(parseList('{"a":1}', 8)).toEqual([]);
  });
  it('stops at the maximum', () => {
    expect(parseList('["a","b","c"]', 2)).toEqual(['a', 'b']);
  });
});

describe('withVisit', () => {
  it('puts the tool first, without repeating it', () => {
    expect(withVisit(['merge-pdf', 'crop-image'], 'crop-image')).toEqual(['crop-image', 'merge-pdf']);
  });
  it('drops the oldest past the limit', () => {
    const full = Array.from({ length: MAX_RECENT }, (_, i) => `tool-${i}`);
    const next = withVisit(full, 'new-tool');
    expect(next).toHaveLength(MAX_RECENT);
    expect(next[0]).toBe('new-tool');
    expect(next).not.toContain(`tool-${MAX_RECENT - 1}`);
  });
});

describe('withToggled', () => {
  it('adds a new favorite first and removes an existing one', () => {
    expect(withToggled(['merge-pdf'], 'crop-image')).toEqual(['crop-image', 'merge-pdf']);
    expect(withToggled(['crop-image', 'merge-pdf'], 'crop-image')).toEqual(['merge-pdf']);
  });
});

describe('in the browser', () => {
  beforeEach(() => localStorage.clear());
  it('remembers visits and clears them', () => {
    recordVisit('crop-image');
    recordVisit('merge-pdf');
    recordVisit('crop-image');
    expect(recentTools()).toEqual(['crop-image', 'merge-pdf']);
    clearRecent();
    expect(recentTools()).toEqual([]);
    expect(localStorage.getItem(RECENT_KEY)).toBeNull();
  });
  it('stars and unstars a tool', () => {
    expect(toggleFavorite('remove-background')).toBe(true);
    expect(favoriteTools()).toEqual(['remove-background']);
    expect(toggleFavorite('remove-background')).toBe(false);
    expect(favoriteTools()).toEqual([]);
  });
});
