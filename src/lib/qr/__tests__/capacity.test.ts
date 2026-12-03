import { describe, it, expect } from 'vitest';
import QRCode from 'qrcode';
import { fitsInQr, BYTE_CAPACITY } from '../capacity';

const create = (data: string, opts: { errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H' }) => QRCode.create(data, opts);

describe('fitsInQr', () => {
  it('accepts ordinary lines without needing the library', () => {
    expect(fitsInQr('https://example.com/products/42', 'H')).toBe(true);
    expect(fitsInQr('x'.repeat(BYTE_CAPACITY.M), 'M')).toBe(true);
  });
  it('refuses a line too long for any QR code at that level', () => {
    expect(fitsInQr('Long note: ' + 'x'.repeat(3500), 'L', create)).toBe(false);
    expect(fitsInQr('x'.repeat(BYTE_CAPACITY.H + 1), 'H', create)).toBe(false);
  });
  it('counts bytes, so accented and non-Latin text fills a code sooner', () => {
    // 1,000 characters of Korean are 3,000 bytes: over the 2,953 bytes a QR code holds even at level L
    expect(fitsInQr('한'.repeat(1000), 'L', create)).toBe(false);
  });
  it('lets long numbers through, which pack three digits to 10 bits', () => {
    expect(fitsInQr('7'.repeat(5000), 'L', create)).toBe(true);
  });
  it('gives long lines the benefit of the doubt until the library is loaded', () => {
    expect(fitsInQr('x'.repeat(5000), 'L')).toBe(true);
  });
});
