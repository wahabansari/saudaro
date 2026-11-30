'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import * as D from '@radix-ui/react-dialog';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { PageLoader } from '@/components/ui/PageLoader';
import { DocumentsManager } from '@/components/listings/DocumentsManager';
import { ListingForm, type Submission } from '@/components/listings/ListingForm';
import { useAuth } from '@/hooks/useAuth';
import { listingsApi, type OwnerProduct, type Seller } from '@/lib/listings/api';

export default function EditListingPage() {
  return (
    <Suspense fallback={<PageLoader label="Loading" />}>
      <EditListing />
    </Suspense>
  );
}

function EditListing() {
  const { id: slug } = useParams<{ id: string }>();
  const router = useRouter();
  const justCreated = useSearchParams().get('created') === '1';
  const { refresh } = useAuth();
  const [product, setProduct] = useState<OwnerProduct | null>(null);
  const [seller, setSeller] = useState<Seller | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    const api = listingsApi(() => refresh());
    try {
      const [detail, mine] = await Promise.all([api.product(slug), api.seller()]);
      if (!detail.isOwner) throw new Error('This listing belongs to another account.');
      setProduct(detail);
      setSeller(mine);
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : 'We could not load this listing.');
    }
  }, [refresh, slug]);

  useEffect(() => {
    void load();
  }, [load]);

  async function save({ input, publish }: Submission) {
    const api = listingsApi(() => refresh());
    const { seller: _ignored, ...rest } = input;
    await api.update(slug, { ...rest, status: publish ? 'active' : 'draft' });
    setSaved(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    await load();
  }

  async function remove() {
    setDeleting(true);
    try {
      await listingsApi(() => refresh()).remove(slug);
      router.replace('/products?deleted=1');
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : 'The listing could not be deleted.');
      setConfirmDelete(false);
      setDeleting(false);
    }
  }

  if (error) return <Alert tone="danger" title="This listing could not be opened">{error}</Alert>;
  if (!product) return <PageLoader label="Loading your listing" />;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={product.title}
        description={product.status === 'active' ? 'Published. Changes go live as soon as you save.' : 'Draft. Only you can see it until you publish.'}
        actions={<Button variant="secondary" href={`/catalog/${product.slug}`}>View listing</Button>}
      />
      {justCreated && <Alert tone="success" title="Listing created">It is in My listings. Add your certificates and test reports below.</Alert>}
      {saved && <Alert tone="success" title="Changes saved">Your listing is up to date.</Alert>}

      <ListingForm mode="edit" initial={product} seller={seller} onSubmit={save} />

      <Card className="flex flex-col gap-4">
        <div>
          <h2 className="text-h4">Documents</h2>
          <p className="text-sm text-grey-600">Certificates, lab reports and other PDFs for this listing.</p>
        </div>
        <DocumentsManager slug={product.slug} documents={product.documents} onChanged={load} />
      </Card>

      <Card className="flex flex-col gap-3">
        <h2 className="text-h4">Delete this listing</h2>
        <p className="text-sm text-grey-600">Removes the listing and every document attached to it. This cannot be undone.</p>
        <div><Button variant="danger-soft" onClick={() => setConfirmDelete(true)}>Delete listing</Button></div>
      </Card>

      <D.Root open={confirmDelete} onOpenChange={(open) => !open && !deleting && setConfirmDelete(false)}>
        <D.Portal>
          <D.Overlay className="sa-scrim fixed inset-0 z-modal">
            <D.Content className="sa-dialog">
              <D.Title>Delete {product.title}?</D.Title>
              <D.Description>The listing and its documents will be permanently removed.</D.Description>
              <div className="sa-dialog__actions">
                <D.Close asChild><Button variant="secondary" disabled={deleting}>Keep it</Button></D.Close>
                <Button variant="danger" loading={deleting} onClick={remove}>Delete listing</Button>
              </div>
            </D.Content>
          </D.Overlay>
        </D.Portal>
      </D.Root>
    </div>
  );
}
