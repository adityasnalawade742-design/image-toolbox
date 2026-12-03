import { describe, it, expect } from 'vitest';
import { docErrorCode } from '../docClient';

describe('docErrorCode', () => {
  it('reads a full Cloud Run as busy: it answers 429 in plain text when every instance is taken', () => {
    expect(docErrorCode(429)).toBe('busy');
    expect(docErrorCode(503)).toBe('busy');
  });
  it('keeps the error the Worker or the server named', () => {
    expect(docErrorCode(429, 'rate_limited')).toBe('rate_limited');
    expect(docErrorCode(503, 'offline')).toBe('offline');
    expect(docErrorCode(400, 'wrong_password')).toBe('wrong_password');
  });
  it('maps the rest by status', () => {
    expect(docErrorCode(413)).toBe('too_large');
    expect(docErrorCode(500)).toBe('failed');
    expect(docErrorCode(500, 'something_new')).toBe('failed');
  });
});
