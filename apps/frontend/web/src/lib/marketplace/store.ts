import { useSyncExternalStore } from 'react';
import { generateId } from '@/lib/utils';
import { SEED_STATE, SELLER_COMPANY } from './seed';
import type {
  Deal,
  MarketplaceState,
  NewProductInput,
  NewQuotationInput,
  NewRfqInput,
  Product,
  Quotation,
  Rfq,
} from './types';

const STORAGE_KEY = 'saudaro_marketplace_v1';
const TERMINAL_QUOTATION_STATUSES = ['accepted', 'rejected'];

let state: MarketplaceState = SEED_STATE;
const listeners = new Set<() => void>();

const now = () => new Date().toISOString();

function emit(next: MarketplaceState) {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage is blocked or full: the in-memory state still works for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Loads the per-viewer copy of the marketplace state. Call once after mount so SSR and first render match. */
export function hydrateMarketplace() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      state = JSON.parse(raw) as MarketplaceState;
      listeners.forEach((listener) => listener());
    }
  } catch {
    // Corrupted or blocked storage: keep the seed state.
  }
}

/** Reads a slice of the marketplace state. Selectors must return existing references, not new objects. */
export function useMarketplace<T>(select: (current: MarketplaceState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => select(state),
    () => select(SEED_STATE),
  );
}

function findQuotation(quotationId: string): Quotation {
  const quotation = state.quotations.find((item) => item.id === quotationId);
  if (!quotation) throw new Error('This quotation no longer exists.');
  return quotation;
}

function findOpenQuotation(quotationId: string): Quotation {
  const quotation = findQuotation(quotationId);
  if (TERMINAL_QUOTATION_STATUSES.includes(quotation.status)) {
    throw new Error('This quotation is closed and can no longer be negotiated.');
  }
  return quotation;
}

function replaceQuotation(updated: Quotation): MarketplaceState {
  return {
    ...state,
    quotations: state.quotations.map((item) => (item.id === updated.id ? updated : item)),
  };
}

export function addRfq(input: NewRfqInput): Rfq {
  const rfq: Rfq = {
    ...input,
    id: generateId('rfq'),
    ref: `RFQ-2026-${String(state.rfqs.length + 1).padStart(4, '0')}`,
    buyer: state.profile.companyName,
    mine: true,
    status: 'open',
    createdAt: now(),
  };
  emit({ ...state, rfqs: [rfq, ...state.rfqs] });
  return rfq;
}

export function submitQuotation(rfqId: string, input: NewQuotationInput): Quotation {
  const rfq = state.rfqs.find((item) => item.id === rfqId);
  if (!rfq) throw new Error('This RFQ no longer exists.');
  if (rfq.mine) throw new Error('You cannot quote on your own RFQ.');
  if (rfq.status === 'awarded' || rfq.status === 'closed') {
    throw new Error('This RFQ is no longer accepting quotations.');
  }
  const timestamp = now();
  const quotation: Quotation = {
    ...input,
    id: generateId('qtn'),
    rfqId,
    company: state.profile.companyName,
    status: 'submitted',
    mine: true,
    createdAt: timestamp,
    thread: [{ id: generateId('evt'), kind: 'event', text: 'Quotation submitted', at: timestamp }],
  };
  const rfqs = state.rfqs.map((item) => (item.id === rfqId && item.status === 'open' ? { ...item, status: 'quoted' as const } : item));
  emit({ ...state, rfqs, quotations: [quotation, ...state.quotations] });
  return quotation;
}

export function counterOffer(quotationId: string, price: number): void {
  const quotation = findOpenQuotation(quotationId);
  const timestamp = now();
  const updated: Quotation = {
    ...quotation,
    price,
    status: 'countered',
    thread: [
      ...quotation.thread,
      { id: generateId('off'), kind: 'offer', from: 'me', price, previousPrice: quotation.price, at: timestamp },
    ],
  };
  emit(replaceQuotation(updated));
}

export function sendMessage(quotationId: string, text: string): void {
  const quotation = findOpenQuotation(quotationId);
  const message = { id: generateId('msg'), kind: 'message' as const, from: 'me' as const, text, at: now() };
  emit(replaceQuotation({ ...quotation, thread: [...quotation.thread, message] }));
}

export function acceptQuotation(quotationId: string): Deal {
  const quotation = findOpenQuotation(quotationId);
  const rfq = state.rfqs.find((item) => item.id === quotation.rfqId);
  if (!rfq?.mine) throw new Error('Only the buyer of this RFQ can accept a quotation.');
  const timestamp = now();
  const deal: Deal = {
    id: generateId('deal'),
    ref: `DEAL-2026-${String(state.deals.length + 31).padStart(4, '0')}`,
    rfqId: rfq.id,
    quotationId,
    company: quotation.company,
    price: quotation.price,
    currency: quotation.currency,
    createdAt: timestamp,
  };
  const accepted: Quotation = {
    ...quotation,
    status: 'accepted',
    thread: [...quotation.thread, { id: generateId('evt'), kind: 'event', text: 'Quotation accepted, deal created', at: timestamp }],
  };
  const quotations = state.quotations.map((item) => {
    if (item.id === accepted.id) return accepted;
    if (item.rfqId === rfq.id && !TERMINAL_QUOTATION_STATUSES.includes(item.status)) {
      return { ...item, status: 'rejected' as const };
    }
    return item;
  });
  const rfqs = state.rfqs.map((item) => (item.id === rfq.id ? { ...item, status: 'awarded' as const } : item));
  emit({ ...state, quotations, rfqs, deals: [deal, ...state.deals] });
  return deal;
}

export function rejectQuotation(quotationId: string): void {
  const quotation = findOpenQuotation(quotationId);
  const timestamp = now();
  emit(
    replaceQuotation({
      ...quotation,
      status: 'rejected',
      thread: [...quotation.thread, { id: generateId('evt'), kind: 'event', text: 'Quotation rejected', at: timestamp }],
    }),
  );
}

export function addProduct(input: NewProductInput): Product {
  const product: Product = { ...input, id: generateId('prod'), documents: 0, saved: false };
  emit({ ...state, products: [product, ...state.products] });
  return product;
}

export function toggleSaved(productId: string): void {
  const products = state.products.map((item) => (item.id === productId ? { ...item, saved: !item.saved } : item));
  emit({ ...state, products });
}

export function addDocument(name: string, size: string): void {
  const document = { id: generateId('doc'), name, status: 'pending' as const, uploadedAt: now(), size };
  emit({ ...state, documents: [document, ...state.documents] });
}

export function submitVerification(): void {
  emit({ ...state, verificationSubmitted: true });
}

export function updateProfile(profile: MarketplaceState['profile']): void {
  emit({ ...state, profile: { ...profile, companyName: profile.companyName || SELLER_COMPANY } });
}

export function setPreference(key: string, value: boolean): void {
  emit({ ...state, prefs: { ...state.prefs, [key]: value } });
}
