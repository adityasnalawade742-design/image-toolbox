import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Archive, Printer, Upload } from 'lucide-react';
import { PdfToolLayout, Segmented } from '../../shared/PdfToolLayout';
import { useT } from '../../shared/I18nContext';
import { RangeField } from '../pdf/common';
import { canvasToBlob, downloadBlob } from '../../../lib/canvas/engine';
import { createUniqueNamer } from '../../../lib/storage/fileNames';
import { checkBarcode, SYMBOLOGIES, SYMBOLOGY_ORDER, type Symbology } from '../../../lib/barcode/symbologies';
import { useProblemText } from './BarcodeGeneratorWorkspace';
import type { Paper } from '../../../lib/qr/sheet';
import { colorProblem } from '../../../lib/qr/colors';
import { fitsInQr } from '../../../lib/qr/capacity';
import { twoDProblem } from '../../../lib/barcode/capacity';
import type { BarcodeStyle, CheckedCode } from '../../../lib/barcode/render';

type CodeType = 'qr' | Symbology;
const MAX_LINES = 1000;
const field = 'w-full min-h-[40px] px-2.5 border border-ink bg-paper-bright text-[15px] text-ink';

interface Line {
  /** 1-based line number in the text box */
  n: number;
  name: string;
  data: string;
  /** What to encode (checked and normalised for barcodes) */
  encode?: { bwipType: string; data: string; parse?: boolean };
  problem?: string | null;
}

/** A file name from what someone typed: letters, digits, dashes; nothing a file system objects to */
const safeName = (s: string) => s.replace(/[^\p{L}\p{N}._ -]+/gu, '-').replace(/^[-. ]+|[-. ]+$/g, '').slice(0, 60);

/** Many QR codes or barcodes at once, one per line, saved together in a ZIP */
export function BulkCodesWorkspace({ defaultType = 'qr' }: { defaultType?: CodeType }) {
  const t = useT();
  const problemText = useProblemText();
  const [type, setType] = useState<CodeType>(defaultType);
  const [text, setText] = useState('');
  const [named, setNamed] = useState(false);
  const [format, setFormat] = useState<'png' | 'svg'>('png');
  const [qrSize, setQrSize] = useState(512);
  // The same choices as the single QR generator; the defaults are what bulk codes always used
  const [dark, setDark] = useState('#000000');
  const [light, setLight] = useState('#ffffff');
  const [level, setLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M');
  const [margin, setMargin] = useState(4);
  const [scale, setScale] = useState(3);
  const [heightMm, setHeightMm] = useState(15);
  const [showText, setShowText] = useState(true);
  const [paper, setPaper] = useState<Paper>('a4');
  // US Letter where it is the usual paper; set after the first render so the page matches what was built
  useEffect(() => {
    if (/^en-(US|CA)|^es-(MX|US)|^fil/.test(navigator.language)) setPaper('letter');
  }, []);
  const [perRow, setPerRow] = useState(4);
  const [busy, setBusy] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  // The QR library, loaded with the page's QR type: it says exactly whether a very long line fits in one code, so a
  // line that doesn't is marked before anything is made, instead of stopping the whole batch
  const [qrCreate, setQrCreate] = useState<Parameters<typeof fitsInQr>[2]>();
  useEffect(() => {
    if (type !== 'qr' || qrCreate) return;
    import('qrcode').then(({ default: QRCode }) => setQrCreate(() => QRCode.create)).catch(() => {});
  }, [type, qrCreate]);
  // The same for 2D barcodes, whose limit is in bytes: the barcode renderer tries a very long line once
  const [svgOf, setSvgOf] = useState<(code: CheckedCode) => unknown>();
  useEffect(() => {
    if (type === 'qr' || svgOf) return;
    const style: BarcodeStyle = { scale: 1, heightMm: 15, showText: false, bar: '#000000', background: '#ffffff' };
    import('../../../lib/barcode/render').then(({ barcodeSvg }) => setSvgOf(() => (code: CheckedCode) => barcodeSvg(code, style))).catch(() => {});
  }, [type, svgOf]);

  const lines = useMemo<Line[]>(() => {
    const out: Line[] = [];
    text.split(/\r?\n/).forEach((raw, i) => {
      if (!raw.trim() || out.length >= MAX_LINES) return;
      let name = '';
      let data = raw.trim();
      if (named) {
        // The name runs up to the first comma or tab; the rest is the code's content
        const m = raw.match(/^([^,\t]*)[,\t](.*)$/);
        if (m) {
          name = m[1].trim().replace(/^"|"$/g, '');
          data = m[2].trim().replace(/^"(.*)"$/, '$1');
        }
      }
      if (type === 'qr') {
        const problem = !data ? t('ctl.bulkcode.emptyLine') : fitsInQr(data, level, qrCreate) ? null : t('ctl.qr.tooLong');
        out.push({ n: i + 1, name, data, encode: problem ? undefined : { bwipType: 'qr', data }, problem });
      } else {
        const c = checkBarcode(type, data);
        const code = c.ok ? { bwipType: c.bwipType, data: c.data, parse: c.parse } : undefined;
        const tooBig = code && SYMBOLOGIES[type].twoD ? twoDProblem(code.data, svgOf && ((d) => svgOf({ ...code, data: d }))) : null;
        const problem = tooBig ? t('ctl.barcode.errEncode', { type: SYMBOLOGIES[type].label, detail: tooBig }) : c.ok ? null : problemText(c, type) || t('ctl.bulkcode.emptyLine');
        out.push({ n: i + 1, name, data, encode: problem ? undefined : code, problem });
      }
    });
    return out;
    // problemText and t only translate
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, named, type, level, qrCreate, svgOf]);
  const good = lines.filter((l) => l.encode);
  const bad = lines.filter((l) => !l.encode);
  const tooMany = text.split(/\r?\n/).filter((l) => l.trim()).length > MAX_LINES;

  const loadFile = async (file: File) => {
    try {
      setText((await file.text()).replace(/^﻿/, ''));
      setError(null);
    } catch {
      setError(t('ws.errDecode'));
    }
  };

  const run = async () => {
    if (!good.length) return;
    setError(null);
    setStatus('');
    try {
      const [{ default: JSZip }, { default: QRCode }, r] = await Promise.all([import('jszip'), import('qrcode'), type === 'qr' ? null : import('../../../lib/barcode/render')]);
      const zip = new JSZip();
      const unique = createUniqueNamer();
      const style = { scale, heightMm, showText, bar: '#000000', background: '#ffffff' };
      const canvas = document.createElement('canvas');
      const width = String(good.length).length;
      for (let i = 0; i < good.length; i++) {
        const l = good[i];
        if (i % 10 === 0) {
          setBusy(t('ctl.bulkcode.making', { n: i + 1, total: good.length }));
          // Let the page update between batches
          await new Promise((res) => setTimeout(res, 0));
        }
        const base = safeName(l.name) || `${String(i + 1).padStart(width, '0')}-${safeName(l.data).slice(0, 30) || 'code'}`;
        const name = unique(`${base}.${format}`);
        if (type === 'qr') {
          const qr = { errorCorrectionLevel: level, margin, width: qrSize, color: { dark, light } };
          if (format === 'svg') zip.file(name, await QRCode.toString(l.encode!.data, { type: 'svg', ...qr }));
          else {
            await QRCode.toCanvas(canvas, l.encode!.data, qr);
            zip.file(name, await canvasToBlob(canvas, 'image/png'));
          }
        } else if (format === 'svg') zip.file(name, r!.barcodeSvg(l.encode!, style));
        else {
          r!.drawBarcode(canvas, l.encode!, style);
          zip.file(name, await canvasToBlob(canvas, 'image/png'));
        }
      }
      setBusy(t('ctl.bulkcode.zipping'));
      const blob = await zip.generateAsync({ type: 'blob' });
      const zipName = `${type === 'qr' ? 'qr-codes' : `barcodes-${type}`}.zip`;
      downloadBlob(blob, zipName);
      setStatus(t('ctl.bulkcode.done', { n: good.length, name: zipName }));
    } catch {
      setError(t('ws.errExport'));
    } finally {
      setBusy(null);
    }
  };

  /** Every code on A4 or Letter pages, with its name (or content) underneath, ready to print and cut */
  const printSheet = async () => {
    if (!good.length) return;
    setError(null);
    setStatus('');
    try {
      const [{ default: QRCode }, r, { codeSheet, cellPixels, cellWidth }] = await Promise.all([import('qrcode'), type === 'qr' ? null : import('../../../lib/barcode/render'), import('../../../lib/qr/sheet')]);
      // Barcodes already print their digits underneath, so they get a label only when they were given a name
      const style = { scale: 4, heightMm, showText, bar: '#000000', background: '#ffffff' };
      const px = cellPixels(paper, perRow);
      const total = good.length;
      // Barcodes wider than a column are shrunk to fit it: count them, and the widest, to say so afterwards
      const column = cellWidth(paper, perRow);
      let shrunk = 0;
      let widest = 0;
      async function* cells() {
        for (let i = 0; i < total; i++) {
          const l = good[i];
          if (i % 10 === 0) {
            setBusy(t('ctl.bulkcode.making', { n: i + 1, total }));
            await new Promise((res) => setTimeout(res, 0));
          }
          const code = document.createElement('canvas');
          if (type === 'qr') await QRCode.toCanvas(code, l.encode!.data, { errorCorrectionLevel: level, margin, width: px, color: { dark, light } });
          else r!.drawBarcode(code, l.encode!, style);
          // bwip-js draws at 72 dpi times the scale, so this is the barcode's true printed width
          const widthPt = type === 'qr' ? undefined : code.width / style.scale;
          if (widthPt && widthPt > column + 0.5) {
            shrunk++;
            widest = Math.max(widest, widthPt);
          }
          yield { code, label: l.name || (type === 'qr' ? l.data : ''), widthPt };
        }
      }
      const bytes = await codeSheet(cells(), paper, perRow);
      const name = `${type === 'qr' ? 'qr-codes' : `barcodes-${type}`}-sheet.pdf`;
      downloadBlob(new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }), name);
      if (shrunk) {
        // Thinner bars than the standard size can stop scanners reading them: say how many, and what fits
        let fits = 0;
        for (let c = perRow - 1; c >= 1 && !fits; c--) if (cellWidth(paper, c) >= widest) fits = c;
        const percent = Math.round((column / widest) * 100);
        setError(fits ? t('ctl.bulkcode.shrunk', { n: shrunk, percent, perRow: fits }) : t('ctl.bulkcode.shrunkNoFit', { n: shrunk, percent }));
      }
      setStatus(t('ctl.pdf.done', { name }));
    } catch {
      setError(t('ws.errExport'));
    } finally {
      setBusy(null);
    }
  };

  const panel = (
    <>
      <div className="space-y-1">
        <label htmlFor="bulk-type" className="block text-[14px] text-ink">
          {t('ctl.barcode.type')}
        </label>
        <select id="bulk-type" value={type} onChange={(e) => setType(e.target.value as CodeType)} className={field}>
          <option value="qr">{t('ctl.bulkcode.qr')}</option>
          {SYMBOLOGY_ORDER.map((s) => (
            <option key={s} value={s}>
              {SYMBOLOGIES[s].label}
            </option>
          ))}
        </select>
      </div>
      <Segmented
        label={t('ctl.bulkcode.format')}
        value={format}
        options={[
          { value: 'png', label: 'PNG' },
          { value: 'svg', label: 'SVG' },
        ]}
        onChange={setFormat}
      />
      {type === 'qr' ? (
        <>
          <RangeField id="bulk-qr-size" label={t('ctl.qr.size')} value={qrSize} min={128} max={2048} step={64} unit=" px" onChange={setQrSize} />
          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1 text-[14px] text-ink">
              <span className="block">{t('ctl.qr.dark')}</span>
              <input type="color" value={dark} onChange={(e) => setDark(e.target.value)} className="w-full h-10 border border-ink rounded-md cursor-pointer bg-paper-bright" />
            </label>
            <label className="space-y-1 text-[14px] text-ink">
              <span className="block">{t('ctl.qr.light')}</span>
              <input type="color" value={light} onChange={(e) => setLight(e.target.value)} className="w-full h-10 border border-ink rounded-md cursor-pointer bg-paper-bright" />
            </label>
          </div>
          {colorProblem(dark, light) && <p className="text-[13px] text-accent-yellow leading-relaxed">{t(colorProblem(dark, light) === 'inverted' ? 'ctl.qr.inverted' : 'ctl.qr.lowContrast')}</p>}
          <Segmented label={t('ctl.qr.correction')} value={level} options={(['L', 'M', 'Q', 'H'] as const).map((l) => ({ value: l, label: l }))} onChange={setLevel} />
          <RangeField id="bulk-qr-margin" label={t('ctl.qr.margin')} value={margin} min={0} max={8} onChange={setMargin} />
        </>
      ) : (
        <>
          <RangeField id="bulk-scale" label={t('ctl.barcode.barWidth')} value={scale} min={1} max={8} unit=" px" onChange={setScale} />
          {!SYMBOLOGIES[type].twoD && (
            <>
              <RangeField id="bulk-height" label={t('ctl.barcode.height')} value={heightMm} min={5} max={40} unit=" mm" onChange={setHeightMm} />
              <label className="flex items-center gap-2 min-h-[40px] text-[15px] text-ink cursor-pointer">
                <input type="checkbox" checked={showText} onChange={(e) => setShowText(e.target.checked)} className="w-5 h-5" />
                {t('ctl.barcode.showText')}
              </label>
            </>
          )}
        </>
      )}
      <div className="pt-4 border-t border-ink space-y-3">
        <span className="slug block">{t('ctl.bulkcode.sheet')}</span>
        <Segmented
          label={t('ctl.bulkcode.paper')}
          value={paper}
          onChange={setPaper}
          options={[
            { value: 'a4', label: 'A4' },
            { value: 'letter', label: t('ctl.bulkcode.letter') },
          ]}
        />
        <RangeField id="bulk-per-row" label={t('ctl.bulkcode.perRow')} value={perRow} min={1} max={8} onChange={setPerRow} />
        <button type="button" onClick={printSheet} disabled={!good.length || !!busy} className="btn-rule w-full disabled:opacity-40">
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>{t('ctl.bulkcode.sheetDownload')}</span>
        </button>
      </div>
    </>
  );

  return (
    <PdfToolLayout
      icon={Archive}
      panel={panel}
      actionLabel={t('ctl.bulkcode.download', { n: good.length })}
      onAction={run}
      actionDisabled={!good.length || !!busy}
      busy={!!busy}
      status={busy || status}
      error={error}
    >
      <input
        ref={fileRef}
        type="file"
        accept=".csv,.txt,text/csv,text/plain"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.[0]) loadFile(e.target.files[0]);
          e.target.value = '';
        }}
      />
      <div className="space-y-2">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <label htmlFor="bulk-lines" className="block text-[15px] font-semibold text-ink">
            {t('ctl.bulkcode.lines', { max: MAX_LINES })}
          </label>
          <button type="button" onClick={() => fileRef.current?.click()} className="btn-rule min-h-[40px] text-[14px]">
            <Upload className="w-4 h-4" aria-hidden="true" />
            {t('ctl.bulkcode.loadFile')}
          </button>
        </div>
        <textarea
          id="bulk-lines"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={12}
          spellCheck={false}
          placeholder={
            type === 'qr'
              ? named
                ? 'menu, https://example.com/menu\nwifi, WIFI:T:WPA;S:Cafe;P:secret;;'
                : 'https://example.com/a\nhttps://example.com/b'
              : named
                ? `${t('ctl.bulkcode.exampleName')}, ${SYMBOLOGIES[type].example}`
                : SYMBOLOGIES[type].example
          }
          className={`${field} py-2 font-code text-[14px] resize-y`}
          aria-describedby="bulk-summary"
        />
        <label className="flex items-center gap-2 min-h-[40px] text-[15px] text-ink cursor-pointer">
          <input type="checkbox" checked={named} onChange={(e) => setNamed(e.target.checked)} className="w-5 h-5" />
          {t('ctl.bulkcode.named')}
        </label>
        <div id="bulk-summary" className="text-[14px] space-y-1" aria-live="polite">
          {lines.length > 0 && (
            <p className="text-ink" data-measure>
              {t('ctl.bulkcode.summary', { good: good.length, bad: bad.length })}
            </p>
          )}
          {tooMany && <p className="text-accent-yellow">{t('ctl.bulkcode.tooMany', { max: MAX_LINES })}</p>}
          {bad.length > 0 && (
            <ul className="text-accent-red space-y-0.5">
              {bad.slice(0, 10).map((l) => (
                <li key={l.n}>{t('ctl.bulkcode.lineProblem', { n: l.n, problem: l.problem || '' })}</li>
              ))}
              {bad.length > 10 && <li>{t('ctl.bulkcode.more', { n: bad.length - 10 })}</li>}
            </ul>
          )}
        </div>
      </div>
    </PdfToolLayout>
  );
}
