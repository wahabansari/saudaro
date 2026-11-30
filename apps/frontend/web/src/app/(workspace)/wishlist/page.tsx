'use client';

import { useEffect, useState } from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProductCardView } from '@/components/catalog/ProductCardView';
import { fetchProducts } from '@/lib/catalog/api';
import type { ProductCard } from '@/lib/catalog/types';
import { toggleWishlist, useMarketplace } from '@/lib/marketplace/store';

export default function WishlistPage() {
  const wishlist = useMarketplace((state) => state.wishlist);
  const [products, setProducts] = useState<ProductCard[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const key = wishlist.join(',');

  useEffect(() => {
    if (key === '') {
      setProducts([]);
      return;
    }
    const controller = new AbortController();
    fetchProducts({ slugs: key.split(','), limit: 48 }, controller.signal)
      .then((page) => {
        setProducts(page.items);
        setError(null);
      })
      .catch((cause: unknown) => {
        if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : 'We could not load your wishlist.');
      });
    return () => controller.abort();
  }, [key]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="My wishlist" description="Products you saved to come back to." actions={<Button variant="secondary" href="/catalog">Browse the catalog</Button>} />
      {error && <Alert tone="danger" title="Your wishlist did not load">{error}</Alert>}
      {products !== null && products.length === 0 && !error ? (
        <EmptyState icon="star" title="Nothing saved yet" description="Open a product and choose Save to keep it here.">
          <Button href="/catalog">Find products</Button>
        </EmptyState>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {(products ?? []).map((product) => (
            <li key={product.slug} className="flex flex-col gap-2">
              <ProductCardView product={product} />
              <div><Button size="sm" variant="ghost" onClick={() => toggleWishlist(product.slug)}>Remove from wishlist</Button></div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
