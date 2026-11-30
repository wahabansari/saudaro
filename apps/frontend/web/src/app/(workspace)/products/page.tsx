'use client';

import Link from 'next/link';
import { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { DataGrid, type ColumnDef } from '@/components/ui/DataGrid';
import { PageHeader } from '@/components/ui/PageHeader';
import { useAuth } from '@/hooks/useAuth';
import { listingsApi, type MyProduct } from '@/lib/listings/api';
import { money } from '@/lib/marketplace/format';

type Load = { state: 'loading' } | { state: 'error'; message: string } | { state: 'ready'; items: MyProduct[] };

export default function MyListingsPage() {
  return (
    <Suspense fallback={null}>
      <MyListings />
    </Suspense>
  );
}

function MyListings() {
  const { refresh } = useAuth();
  const params = useSearchParams();
  const [load, setLoad] = useState<Load>({ state: 'loading' });
  const [notice, setNotice] = useState<{ tone: 'success' | 'danger'; title: string; text: string } | null>(null);

  const reload = useCallback(async () => {
    try {
      const items = await listingsApi(() => refresh()).myProducts();
      setLoad({ state: 'ready', items });
    } catch (error) {
      setLoad({ state: 'error', message: error instanceof Error ? error.message : 'We could not load your listings.' });
    }
  }, [refresh]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const deleted = params.get('deleted');
  const created = params.get('created');

  const toggle = useCallback(
    async (product: MyProduct) => {
      const next = product.status === 'active' ? 'draft' : 'active';
      try {
        await listingsApi(() => refresh()).setStatus(product.slug, next);
        setNotice({ tone: 'success', title: next === 'active' ? 'Listing published' : 'Listing hidden', text: next === 'active' ? `${product.title} is now visible in the catalog.` : `${product.title} is saved as a draft and no longer visible to buyers.` });
        await reload();
      } catch (error) {
        setNotice({ tone: 'danger', title: 'Could not update the listing', text: error instanceof Error ? error.message : 'Try again.' });
      }
    },
    [refresh, reload],
  );

  const columns = useMemo<ColumnDef<MyProduct>[]>(
    () => [
      { accessorKey: 'title', header: 'Product', size: 300, cell: (cell) => <Link className="sa-link font-medium" href={`/catalog/${cell.row.original.slug}`}>{cell.row.original.title}</Link>, meta: { filter: 'text' } },
      { accessorKey: 'categoryName', header: 'Category', size: 190, meta: { filter: 'text' } },
      { accessorKey: 'status', header: 'Status', size: 120, cell: (cell) => <span className={`sa-badge ${cell.row.original.status === 'active' ? 'sa-badge--success' : 'sa-badge--outline'}`}>{cell.row.original.status === 'active' ? 'Published' : 'Draft'}</span>, meta: { filter: 'enum' } },
      { accessorKey: 'price', header: 'Price', size: 170, cell: (cell) => `${money(cell.row.original.price, cell.row.original.currency)} / ${cell.row.original.unit}`, meta: { filter: 'number', align: 'right' } },
      { accessorKey: 'moq', header: 'Minimum order', size: 150, cell: (cell) => `${cell.row.original.moq} ${cell.row.original.moqUnit}`, meta: { filter: 'number', align: 'right' } },
      { accessorKey: 'documentsCount', header: 'Documents', size: 110, meta: { filter: 'number', align: 'right' } },
      {
        id: 'actions',
        header: 'Actions',
        size: 240,
        enableSorting: false,
        cell: (cell) => (
          <span className="flex gap-2">
            <Button size="sm" variant="secondary" href={`/products/${cell.row.original.slug}/edit`}>Edit</Button>
            <Button size="sm" variant="ghost" onClick={() => toggle(cell.row.original)}>{cell.row.original.status === 'active' ? 'Unpublish' : 'Publish'}</Button>
          </span>
        ),
      },
    ],
    [toggle],
  );

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="My listings" description="Everything you sell. Open a title to see the page buyers see." actions={<Button href="/products/new">Add a listing</Button>} />
      {created && <Alert tone="success" title="Listing created">It is saved to your account. Open it to review the page buyers will see.</Alert>}
      {deleted && <Alert tone="success" title="Listing deleted">The listing and its documents were removed.</Alert>}
      {notice && <Alert tone={notice.tone} title={notice.title}>{notice.text}</Alert>}
      {load.state === 'error' && <Alert tone="danger" title="Your listings did not load">{load.message}</Alert>}
      <DataGrid
        title="My listings"
        columns={columns}
        data={load.state === 'ready' ? load.items : []}
        getRowId={(row) => row.slug}
        searchPlaceholder="Search your listings"
        empty={{ title: load.state === 'loading' ? 'Loading your listings' : 'No listings yet', description: load.state === 'loading' ? 'One moment.' : 'Choose what you sell and add your first listing. It shows here and in the catalog.' }}
      />
    </div>
  );
}
