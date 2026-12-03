/**
 * Whether a text fits in one QR code. The largest QR code (version 40) holds 2,953 bytes at error correction L, and
 * less at higher levels, which keep more of the code for repairs. Text longer than that can still fit when it is
 * digits or capital letters, which pack tighter, so long lines get the QR library's exact answer.
 */
export type QrLevel = 'L' | 'M' | 'Q' | 'H';

/** Bytes a version 40 QR code holds in byte mode, per error correction level */
export const BYTE_CAPACITY: Record<QrLevel, number> = { L: 2953, M: 2331, Q: 1663, H: 1273 };

type Create = (data: string, opts: { errorCorrectionLevel: QrLevel }) => unknown;

const encoder = new TextEncoder();

/**
 * True when `data` fits in a QR code at `level`. Anything within the byte capacity always fits; for longer text,
 * `create` (the qrcode library's) decides. Without it (still loading), long text is let through for now.
 */
export function fitsInQr(data: string, level: QrLevel, create?: Create): boolean {
  // Most lines are far shorter than the capacity even at 3 bytes per character: no need to encode them
  if (data.length * 3 <= BYTE_CAPACITY[level] || encoder.encode(data).length <= BYTE_CAPACITY[level]) return true;
  if (!create) return true;
  try {
    create(data, { errorCorrectionLevel: level });
    return true;
  } catch {
    return false;
  }
}
