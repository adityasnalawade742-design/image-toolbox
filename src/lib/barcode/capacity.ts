/**
 * Whether a text fits in a 2D barcode. The length limit in symbologies.ts counts characters, but these codes hold
 * bytes: PDF417 at most 1,110, Data Matrix 1,556 and Aztec 1,914 of arbitrary text (plain letters and digits pack
 * tighter). Korean, Japanese or accented text uses 2 or 3 bytes a character, so it can be within the character limit
 * and still too big for the code. Lines up to SAFE_2D_BYTES fit every 2D code; longer ones are rendered to find out.
 */
export const SAFE_2D_BYTES = 1000;

const encoder = new TextEncoder();

/** The barcode library's reason, without its internal code (bwipp.pdf417dataTooLong#23301: …) */
export const bwipDetail = (err: unknown) => String((err as Error)?.message || err).replace(/^bwipp?\.[\w#]+:\s*/, '');

/**
 * Why `data` can't be made into the 2D code that `render` draws, or null when it can. Without `render` (still
 * loading), long text is let through for now.
 */
export function twoDProblem(data: string, render?: (data: string) => unknown): string | null {
  if (data.length * 3 <= SAFE_2D_BYTES || encoder.encode(data).length <= SAFE_2D_BYTES || !render) return null;
  try {
    render(data);
    return null;
  } catch (err) {
    return bwipDetail(err);
  }
}
