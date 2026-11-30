import { createHash } from 'node:crypto';
import { inflateSync } from 'node:zlib';
import { MAX_DOCUMENT_BYTES } from '@saudaro/api-contracts';

/**
 * Inspects an uploaded document before it is stored. Only PDF files are accepted, and a file is refused when it
 * could run code or open something outside itself: scripts, automatic actions, launch actions, embedded files,
 * form submission, external links and encryption (which hides the content from this check). Compressed streams
 * are inflated and searched too, so the keywords cannot hide inside them.
 */

export type PdfInspection =
  | { ok: true; sha256: string; size: number }
  | { ok: false; reason: string; code: 'EMPTY' | 'TOO_LARGE' | 'NOT_PDF' | 'ENCRYPTED' | 'ACTIVE_CONTENT' | 'CORRUPT' };

/** PDF names that execute code, trigger actions, embed files or reach outside the document. */
const FORBIDDEN: { name: string; why: string }[] = [
  { name: 'JavaScript', why: 'scripts' },
  { name: 'JS', why: 'scripts' },
  { name: 'OpenAction', why: 'automatic actions' },
  { name: 'AA', why: 'automatic actions' },
  { name: 'Launch', why: 'launch actions' },
  { name: 'EmbeddedFile', why: 'embedded files' },
  { name: 'EmbeddedFiles', why: 'embedded files' },
  { name: 'RichMedia', why: 'embedded media' },
  { name: 'Movie', why: 'embedded media' },
  { name: 'Sound', why: 'embedded media' },
  { name: 'SubmitForm', why: 'form submission' },
  { name: 'ImportData', why: 'form data import' },
  { name: 'GoToR', why: 'links to other files' },
  { name: 'GoToE', why: 'links to embedded files' },
  { name: 'XFA', why: 'dynamic forms' },
  { name: 'URI', why: 'external links' },
];

/** Total decompressed bytes examined; a stream bomb cannot make the inspection expensive. */
const MAX_INFLATED_TOTAL = 40 * 1024 * 1024;
const MAX_INFLATED_PER_STREAM = 8 * 1024 * 1024;
const TAIL_BYTES = 2048;

/** PDF lets any character of a name be written as #xx; undo that so /J#61vaScript is seen as /JavaScript. */
const decodeNames = (text: string): string => text.replace(/#([0-9A-Fa-f]{2})/g, (_m, hex: string) => String.fromCharCode(parseInt(hex, 16)));

const forbiddenRegexes = FORBIDDEN.map((item) => ({ ...item, rx: new RegExp(`/${item.name}(?![A-Za-z0-9_.-])`) }));

function findForbidden(text: string): string | null {
  const decoded = decodeNames(text);
  for (const item of forbiddenRegexes) if (item.rx.test(decoded)) return item.why;
  return null;
}

/** The decompressed text of every Flate stream, up to the limits above. */
function inflatedStreams(latin1: string, bytes: Buffer): string[] {
  const out: string[] = [];
  let total = 0;
  let from = 0;
  for (;;) {
    const start = latin1.indexOf('stream', from);
    if (start < 0) break;
    const end = latin1.indexOf('endstream', start + 6);
    if (end < 0) break;
    from = end + 9;
    if (latin1.slice(start - 3, start) === 'end') continue; // the "stream" inside "endstream"
    let begin = start + 6;
    if (bytes[begin] === 0x0d) begin += 1;
    if (bytes[begin] === 0x0a) begin += 1;
    try {
      const inflated = inflateSync(bytes.subarray(begin, end), { maxOutputLength: MAX_INFLATED_PER_STREAM });
      total += inflated.length;
      if (total > MAX_INFLATED_TOTAL) break;
      out.push(inflated.toString('latin1'));
    } catch {
      // Not a Flate stream (images, fonts, already plain): the raw text was searched above.
    }
  }
  return out;
}

export function inspectPdf(bytes: Buffer): PdfInspection {
  if (bytes.length === 0) return { ok: false, code: 'EMPTY', reason: 'The file is empty.' };
  if (bytes.length > MAX_DOCUMENT_BYTES) return { ok: false, code: 'TOO_LARGE', reason: 'The file is larger than 10 MB.' };
  if (bytes.subarray(0, 5).toString('latin1') !== '%PDF-') {
    return { ok: false, code: 'NOT_PDF', reason: 'The file is not a PDF (its content does not start like one).' };
  }
  const latin1 = bytes.toString('latin1');
  if (!latin1.slice(-TAIL_BYTES).includes('%%EOF')) {
    return { ok: false, code: 'CORRUPT', reason: 'The PDF is incomplete or damaged.' };
  }
  if (/\/Encrypt(?![A-Za-z0-9])/.test(decodeNames(latin1))) {
    return { ok: false, code: 'ENCRYPTED', reason: 'Encrypted PDFs cannot be checked. Upload an unprotected copy.' };
  }
  const found = findForbidden(latin1) ?? inflatedStreams(latin1, bytes).map(findForbidden).find(Boolean) ?? null;
  if (found) {
    return { ok: false, code: 'ACTIVE_CONTENT', reason: `The PDF contains ${found}, which is not allowed. Export a plain copy without them.` };
  }
  return { ok: true, sha256: createHash('sha256').update(bytes).digest('hex'), size: bytes.length };
}

/** A safe display name: no path, no control or markup characters, always ending in .pdf. */
export function safeFileName(raw: string | undefined): string {
  const base = (raw ?? '').split(/[\\/]/).pop() ?? '';
  const cleaned = base
    .normalize('NFKC')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f<>:"|?*\\/]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120);
  const stem = cleaned.replace(/\.pdf$/i, '').trim();
  return `${stem || 'document'}.pdf`;
}
