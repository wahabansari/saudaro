'use client';

import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { DocumentTile } from '@/components/ui/DocumentTile';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/ui/PageHeader';
import { useAuth } from '@/hooks/useAuth';
import { listingsApi } from '@/lib/listings/api';
import { useMyDocuments } from '@/lib/listings/useMyDocuments';
import { useState } from 'react';

const TONE = { valid: 'success', pending: 'info', expired: 'warning' } as const;
const LABEL = { valid: 'Verified', pending: 'Awaiting review', expired: 'Expired' } as const;

export default function DocumentsPage() {
  const { refresh } = useAuth();
  const { documents, loading, error } = useMyDocuments();
  const [failure, setFailure] = useState<string | null>(null);

  async function download(id: string, name: string) {
    setFailure(null);
    try {
      await listingsApi(() => refresh()).download({ id, name });
    } catch (problem) {
      setFailure(problem instanceof Error ? problem.message : 'The download failed.');
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Documents" description="Every certificate and report you attached to a listing. Add or remove them from the listing's edit page." />
      {error && <Alert tone="danger" title="Your documents did not load">{error}</Alert>}
      {failure && <Alert tone="danger" title="Download failed">{failure}</Alert>}
      {!loading && !error && documents.length === 0 ? (
        <EmptyState icon="folder" title="No documents yet" description="Open one of your listings and upload a certificate to see it here."><Button href="/products">Go to my listings</Button></EmptyState>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {documents.map((document) => (
            <li key={document.id ?? document.name} className="flex flex-col gap-2">
              <DocumentTile icon="pdf" name={document.name} meta={`${document.listingTitle} · ${document.sizeLabel}`} status={LABEL[document.status]} tone={TONE[document.status]} />
              <div className="flex gap-2">
                {document.id && <Button size="sm" variant="secondary" onClick={() => download(document.id as string, document.name)}>Download</Button>}
                <Button size="sm" variant="ghost" href={`/products/${document.listingSlug}/edit`}>Manage</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
