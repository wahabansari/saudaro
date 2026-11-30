'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Alert } from '@/components/ui/Alert';
import { PageHeader } from '@/components/ui/PageHeader';
import { PageLoader } from '@/components/ui/PageLoader';
import { ListingForm, type Submission } from '@/components/listings/ListingForm';
import { useAuth } from '@/hooks/useAuth';
import { listingsApi, type Seller } from '@/lib/listings/api';

export default function NewListingPage() {
  const router = useRouter();
  const { refresh } = useAuth();
  const [seller, setSeller] = useState<Seller | null | undefined>(undefined);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    listingsApi(() => refresh())
      .seller()
      .then(setSeller)
      .catch((error: unknown) => setLoadError(error instanceof Error ? error.message : 'We could not load your store.'));
  }, [refresh]);

  async function save({ input }: Submission) {
    const created = await listingsApi(() => refresh()).create(input);
    // Documents are attached from the edit page, where the listing now exists.
    router.push(`/products/${created.slug}/edit?created=1`);
  }

  if (loadError) return <Alert tone="danger" title="This page did not load">{loadError}</Alert>;
  if (seller === undefined) return <PageLoader label="Loading" />;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Add a listing" description="Choose what you sell first. The questions below change to fit that product." />
      <ListingForm mode="create" seller={seller} onSubmit={save} />
    </div>
  );
}
