import { describe, it, expect } from 'vitest';
import { twoDProblem, SAFE_2D_BYTES } from '../capacity';
import { barcodeSvg } from '../render';

// The renderer the bulk generator uses
const render = (bwipType: string) => (data: string) => barcodeSvg({ bwipType, data }, { scale: 1, heightMm: 15, showText: false, bar: '#000000', background: '#ffffff' });

describe('twoDProblem', () => {
  it('passes ordinary lines without rendering them', () => {
    expect(twoDProblem('https://example.com/ticket/42')).toBeNull();
    expect(twoDProblem('é'.repeat(SAFE_2D_BYTES / 2), render('pdf417'))).toBeNull();
  });
  it('explains why non-Latin text too big for the code fails', () => {
    // 600 Korean characters are 1,800 bytes: within the 1,500-character limit, over what Data Matrix and PDF417 hold
    expect(twoDProblem('한'.repeat(600), render('datamatrix'))).toMatch(/capacity|too long/i);
    expect(twoDProblem('한'.repeat(600), render('pdf417'))).toMatch(/too long/i);
    expect(twoDProblem('한'.repeat(600), render('azteccode'))).toBeNull();
  });
  it('lets long plain text through, which packs tighter than bytes', () => {
    expect(twoDProblem('a'.repeat(1500), render('pdf417'))).toBeNull();
  });
  it('gives long lines the benefit of the doubt until the renderer is loaded', () => {
    expect(twoDProblem('한'.repeat(600))).toBeNull();
  });
});
