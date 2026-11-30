'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import type { ProductDocument } from '@/lib/catalog/types';
import { listingsApi } from './api';

export interface MyDocument extends ProductDocument {
  listingSlug: string;
  listingTitle: string;
}

/** Every document the signed-in user has uploaded, gathered from their own listings. */
export function useMyDocuments(): { documents: MyDocument[]; loading: boolean; error: string | null; reload: () => void } {
  const { refresh } = useAuth();
  const [state, setState] = useState<{ documents: MyDocument[]; loading: boolean; error: string | null }>({ documents: [], loading: true, error: null });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const api = listingsApi(() => refresh());
    (async () => {
      try {
        const products = await api.myProducts();
        const withDocs = products.filter((p) => p.documentsCount > 0);
        const details = await Promise.all(withDocs.map((p) => api.product(p.slug)));
        const documents = details.flatMap((d) => d.documents.map((doc) => ({ ...doc, listingSlug: d.slug, listingTitle: d.title })));
        if (!cancelled) setState({ documents, loading: false, error: null });
      } catch (error) {
        if (!cancelled) setState({ documents: [], loading: false, error: error instanceof Error ? error.message : 'We could not load your documents.' });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [refresh, tick]);

  return { ...state, reload: () => setTick((n) => n + 1) };
}
