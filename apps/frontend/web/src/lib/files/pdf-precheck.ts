import { MAX_DOCUMENT_BYTES } from '@saudaro/api-contracts';

/** PDF name tokens that run code, open files or embed other files. Any of them is a reason to refuse the file. */
const ACTIVE_CONTENT = ['/JavaScript', '/JS', '/Launch', '/OpenAction', '/AA', '/EmbeddedFile', '/RichMedia', '/SubmitForm', '/ImportData'];

/**
 * First line of defence in the browser: size, extension, the %PDF- header and a scan for active content.
 * The server repeats and extends these checks for anything it stores. Returns the reason for refusing, or null.
 */
export async function precheckPdf(file: File): Promise<string | null> {
  if (file.size === 0) return 'The file is empty.';
  if (file.size > MAX_DOCUMENT_BYTES) return `The file is larger than ${MAX_DOCUMENT_BYTES / 1024 / 1024} MB.`;
  if (!/\.pdf$/i.test(file.name)) return 'Only PDF files are accepted.';
  const bytes = await file.arrayBuffer();
  const head = new TextDecoder('latin1').decode(bytes.slice(0, 5));
  if (head !== '%PDF-') return 'This file is not a real PDF.';
  const text = new TextDecoder('latin1').decode(bytes);
  // A name token ends at whitespace or a delimiter, so "/JSON" or "/Javascripts" do not match.
  const found = ACTIVE_CONTENT.find((token) => new RegExp(`${token.replace('/', '\\/')}(?![A-Za-z0-9_.-])`).test(text));
  if (found) return 'This PDF contains scripts, links to launch programs or embedded files, so it was refused.';
  return null;
}

export const formatBytes = (size: number): string =>
  size >= 1024 * 1024 ? `${(size / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(size / 1024))} KB`;
