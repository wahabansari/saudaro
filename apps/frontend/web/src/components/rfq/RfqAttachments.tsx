'use client';

import { useState } from 'react';
import * as D from '@radix-ui/react-dialog';
import { MAX_DOCUMENT_BYTES } from '@saudaro/api-contracts';
import { Icon } from '@/icons';
import { Button } from '@/components/ui/Button';
import { FileUpload } from '@/components/ui/FileUpload';
import { formatBytes, precheckPdf } from '@/lib/files/pdf-precheck';

export const MAX_RFQ_FILES = 5;

type Refused = { id: number; name: string; reason: string };

type ListProps = {
  files: File[];
  onRemove: (file: File) => void;
  refused?: Refused[];
  onDismiss?: (id: number) => void;
};

const fileKey = (file: File) => `${file.name}-${file.size}-${file.lastModified}`;

/** One list of the files: the attached ones (each with a cross to remove it) and the refused ones with the reason. */
export function RfqFileList({ files, onRemove, refused = [], onDismiss }: ListProps) {
  if (files.length === 0 && refused.length === 0) return null;
  return (
    <ul className="rfq-files" aria-label="Attached files" aria-live="polite">
      {files.map((file) => (
        <li key={fileKey(file)}>
          <Icon name="file" size={20} />
          <span className="rfq-files__name" title={file.name}>{file.name}</span>
          <span className="rfq-files__meta">{formatBytes(file.size)}</span>
          <button type="button" className="sa-iconbtn sa-iconbtn--sm" aria-label={`Remove ${file.name}`} onClick={() => onRemove(file)}>
            <Icon name="x" size={16} />
          </button>
        </li>
      ))}
      {refused.map((row) => (
        <li key={row.id} data-refused="true">
          <Icon name="alert" size={20} />
          <span className="rfq-files__name" title={row.name}>{row.name}</span>
          <span className="rfq-files__meta">{row.reason}</span>
          {onDismiss && (
            <button type="button" className="sa-iconbtn sa-iconbtn--sm" aria-label={`Dismiss ${row.name}`} onClick={() => onDismiss(row.id)}>
              <Icon name="x" size={16} />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

type Props = {
  files: File[];
  onChange: (files: File[]) => void;
};

/** "Attach files" on the RFQ form: a dialog that checks every PDF before it is kept. */
export function RfqAttachments({ files, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [refused, setRefused] = useState<Refused[]>([]);

  async function handleFiles(picked: File[]) {
    setBusy(true);
    const kept = [...files];
    const rejected: Refused[] = [];
    for (const file of picked) {
      const id = Date.now() + Math.random();
      if (kept.length >= MAX_RFQ_FILES) {
        rejected.push({ id, name: file.name, reason: `Up to ${MAX_RFQ_FILES} files per RFQ.` });
        continue;
      }
      if (kept.some((existing) => existing.name === file.name && existing.size === file.size)) {
        rejected.push({ id, name: file.name, reason: 'Already attached.' });
        continue;
      }
      const problem = await precheckPdf(file);
      if (problem) {
        rejected.push({ id, name: file.name, reason: problem });
        continue;
      }
      kept.push(file);
    }
    setBusy(false);
    setRefused(rejected);
    onChange(kept);
  }

  const remove = (file: File) => onChange(files.filter((item) => item !== file));
  const changeOpen = (next: boolean) => {
    setOpen(next);
    if (!next) setRefused([]);
  };

  return (
    <>
      <button className="sa-btn sa-btn--outline" type="button" onClick={() => changeOpen(true)}>
        <Icon name="paperclip" size={20} />
        {files.length === 0 ? 'Attach files' : `Attached files (${files.length}/${MAX_RFQ_FILES})`}
      </button>

      <D.Root open={open} onOpenChange={changeOpen}>
        <D.Portal>
          <D.Overlay className="sa-scrim fixed inset-0 z-modal">
            <D.Content className="sa-dialog" style={{ maxWidth: '560px', width: 'calc(100vw - 32px)' }}>
              <D.Title>Attach specification sheets</D.Title>
              <D.Description>
                {`PDF only, up to ${MAX_DOCUMENT_BYTES / 1024 / 1024} MB each and ${MAX_RFQ_FILES} files. Files that carry scripts, links or hidden content are refused.`}
              </D.Description>
              <div style={{ display: 'grid', gap: '12px', marginTop: '12px', maxHeight: '60vh', overflowY: 'auto' }}>
                <FileUpload accept="application/pdf,.pdf" multiple inputLabel="Choose PDF files" hint={busy ? 'Checking files…' : 'PDF only'} onFiles={handleFiles} />
                <RfqFileList files={files} onRemove={remove} refused={refused} onDismiss={(id) => setRefused((rows) => rows.filter((row) => row.id !== id))} />
              </div>
              <div className="sa-dialog__actions">
                <D.Close asChild><Button>Done</Button></D.Close>
              </div>
            </D.Content>
          </D.Overlay>
        </D.Portal>
      </D.Root>
    </>
  );
}
