'use client';

import { useState } from 'react';
import * as D from '@radix-ui/react-dialog';
import { DOCUMENT_KINDS, MAX_DOCUMENT_BYTES } from '@saudaro/api-contracts';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { FileUpload } from '@/components/ui/FileUpload';
import { Select } from '@/components/ui/Select';
import { useAuth } from '@/hooks/useAuth';
import type { ProductDocument } from '@/lib/catalog/types';
import { ListingsError, listingsApi } from '@/lib/listings/api';

type Upload = { id: number; name: string; state: 'checking' | 'uploading' | 'done' | 'rejected'; percent: number; message?: string };

const STATUS_LABEL: Record<ProductDocument['status'], string> = { valid: 'Verified', pending: 'Awaiting review', expired: 'Expired' };

/** First line of defence in the browser; the server repeats and extends every one of these checks. */
async function precheck(file: File): Promise<string | null> {
  if (file.size === 0) return 'The file is empty.';
  if (file.size > MAX_DOCUMENT_BYTES) return `The file is larger than ${MAX_DOCUMENT_BYTES / 1024 / 1024} MB.`;
  if (!/\.pdf$/i.test(file.name)) return 'Only PDF files are accepted.';
  const head = new TextDecoder('latin1').decode(await file.slice(0, 5).arrayBuffer());
  if (head !== '%PDF-') return 'This file is not a real PDF.';
  return null;
}

type Props = {
  slug: string;
  documents: ProductDocument[];
  /** Called after a document was added or removed so the page can reload the listing. */
  onChanged: () => void;
};

export function DocumentsManager({ slug, documents, onChanged }: Props) {
  const { refresh } = useAuth();
  const api = listingsApi(() => refresh());
  const [kind, setKind] = useState<string>(DOCUMENT_KINDS[0]);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [notice, setNotice] = useState<{ tone: 'success' | 'danger'; title: string; text: string } | null>(null);
  const [removing, setRemoving] = useState<ProductDocument | null>(null);
  const [removeBusy, setRemoveBusy] = useState(false);

  const patch = (id: number, change: Partial<Upload>) => setUploads((rows) => rows.map((row) => (row.id === id ? { ...row, ...change } : row)));

  async function handleFiles(files: File[]) {
    setNotice(null);
    let accepted = 0;
    let rejected = 0;
    for (const file of files) {
      const id = Date.now() + Math.random();
      setUploads((rows) => [{ id, name: file.name, state: 'checking', percent: 0 }, ...rows]);
      const problem = await precheck(file);
      if (problem) {
        patch(id, { state: 'rejected', message: problem });
        rejected += 1;
        continue;
      }
      patch(id, { state: 'uploading' });
      try {
        await api.uploadDocument(slug, file, kind, (percent) => patch(id, { percent }));
        patch(id, { state: 'done', percent: 100, message: 'Uploaded. Our team will review it before buyers see it as verified.' });
        accepted += 1;
      } catch (error) {
        patch(id, { state: 'rejected', message: error instanceof Error ? error.message : 'The upload failed.' });
        rejected += 1;
      }
    }
    if (accepted > 0) onChanged();
    setNotice(
      rejected === 0
        ? { tone: 'success', title: accepted === 1 ? 'Document uploaded' : 'Documents uploaded', text: 'It is now listed below and waiting for review.' }
        : { tone: 'danger', title: accepted > 0 ? 'Some files were not uploaded' : 'Upload failed', text: 'Files that carry scripts, links or hidden content are refused for everyone’s safety. See the reason next to each file.' },
    );
  }

  async function confirmRemove() {
    if (!removing?.id) return;
    setRemoveBusy(true);
    try {
      await api.removeDocument(slug, removing.id);
      setNotice({ tone: 'success', title: 'Document removed', text: `${removing.name} was deleted.` });
      setRemoving(null);
      onChanged();
    } catch (error) {
      setNotice({ tone: 'danger', title: 'Could not remove the document', text: error instanceof Error ? error.message : 'Try again.' });
      setRemoving(null);
    } finally {
      setRemoveBusy(false);
    }
  }

  async function download(doc: ProductDocument) {
    if (!doc.id) return;
    try {
      await api.download({ id: doc.id, name: doc.name });
    } catch (error) {
      setNotice({ tone: 'danger', title: 'Download failed', text: error instanceof ListingsError ? error.message : 'Try again.' });
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {notice && <Alert tone={notice.tone} title={notice.title}>{notice.text}</Alert>}
      <div className="grid gap-4 md:grid-cols-[minmax(0,280px)_1fr]">
        <Select label="Document type" options={[...DOCUMENT_KINDS]} value={kind} onValueChange={setKind} hint="Applies to the files you add next." />
        <FileUpload accept="application/pdf,.pdf" multiple inputLabel="Choose PDF documents" hint="PDF only, up to 10 MB each. Files are inspected before they are stored." onFiles={handleFiles} />
      </div>

      {uploads.length > 0 && (
        <ul className="flex flex-col gap-2" aria-live="polite" aria-label="Upload status">
          {uploads.map((upload) => (
            <li key={upload.id} className="rounded-md border border-grey-200 bg-white p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong className="min-w-0 truncate">{upload.name}</strong>
                <span className={`sa-badge ${upload.state === 'done' ? 'sa-badge--success' : upload.state === 'rejected' ? 'sa-badge--warning' : 'sa-badge--outline'}`}>
                  {upload.state === 'checking' ? 'Checking file' : upload.state === 'uploading' ? `Uploading ${upload.percent}%` : upload.state === 'done' ? 'Uploaded' : 'Rejected'}
                </span>
              </div>
              {upload.state === 'uploading' && <progress className="mt-2 w-full" max={100} value={upload.percent} aria-label={`Uploading ${upload.name}`} />}
              {upload.message && <p className={`mt-1 text-sm ${upload.state === 'rejected' ? 'text-danger-text' : 'text-grey-600'}`}>{upload.message}</p>}
            </li>
          ))}
        </ul>
      )}

      {documents.length === 0 ? (
        <p className="text-sm text-grey-600">No documents yet. Certificates, lab reports and packing lists make buyers trust a listing.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {documents.map((doc) => (
            <li key={doc.id ?? doc.name} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-grey-200 bg-white p-3">
              <div className="min-w-0">
                <strong className="block truncate">{doc.name}</strong>
                <span className="text-sm text-grey-600">{[doc.kind, doc.sizeLabel].filter(Boolean).join(' · ')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`sa-badge ${doc.status === 'valid' ? 'sa-badge--success' : doc.status === 'expired' ? 'sa-badge--warning' : 'sa-badge--outline'}`}>{STATUS_LABEL[doc.status]}</span>
                {doc.id && <Button variant="secondary" size="sm" onClick={() => download(doc)}>Download</Button>}
                {doc.id && <Button variant="danger-soft" size="sm" onClick={() => setRemoving(doc)}>Remove</Button>}
              </div>
            </li>
          ))}
        </ul>
      )}

      <D.Root open={removing !== null} onOpenChange={(open) => !open && !removeBusy && setRemoving(null)}>
        <D.Portal>
          <D.Overlay className="sa-scrim fixed inset-0 z-modal">
            <D.Content className="sa-dialog">
              <D.Title>Remove this document?</D.Title>
              <D.Description>{removing?.name} will be deleted from this listing. Buyers will no longer see it, and this cannot be undone.</D.Description>
              <div className="sa-dialog__actions">
                <D.Close asChild><Button variant="secondary" disabled={removeBusy}>Keep it</Button></D.Close>
                <Button variant="danger" loading={removeBusy} onClick={confirmRemove}>Remove document</Button>
              </div>
            </D.Content>
          </D.Overlay>
        </D.Portal>
      </D.Root>
    </div>
  );
}
