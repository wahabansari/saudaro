'use client';

import { DocumentTile } from '@/components/ui/DocumentTile';
import { EmptyState } from '@/components/ui/EmptyState';
import { FileUpload } from '@/components/ui/FileUpload';
import { PageHeader } from '@/components/ui/PageHeader';
import { DOCUMENT_STATUS_LABEL, DOCUMENT_STATUS_TONE, shortDate } from '@/lib/marketplace/format';
import { addDocument, useMarketplace } from '@/lib/marketplace/store';

function formatSize(bytes: number) {
  if (bytes >= 1_048_576) return `${(bytes / 1_048_576).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function DocumentsPage() {
  const documents = useMarketplace((state) => state.documents);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Documents"
        description="Licences, certificates and other files that support your verification and your trades."
      />
      <FileUpload
        hint="PDF, JPG or PNG files. Uploads are reviewed before they count toward verification."
        accept=".pdf,.jpg,.jpeg,.png"
        multiple
        inputLabel="Choose files"
        onFiles={(files) => files.forEach((file) => addDocument(file.name, formatSize(file.size)))}
      />
      {documents.length === 0 ? (
        <EmptyState icon="folder" title="No documents yet" description="Upload a trade licence to start verification." />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {documents.map((document) => (
            <li key={document.id}>
              <DocumentTile
                icon="pdf"
                name={document.name}
                meta={`${shortDate(document.uploadedAt)} · ${document.size}`}
                status={DOCUMENT_STATUS_LABEL[document.status]}
                tone={DOCUMENT_STATUS_TONE[document.status]}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
