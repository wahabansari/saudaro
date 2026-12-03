import { useSyncExternalStore } from 'react';
import { generateId } from '@/lib/utils';
import { EMPTY_STATE } from './seed';
import type {
  Deal,
  MarketplaceState,
  NewQuotationInput,
  NewRfqInput,
  Quotation,
  Rfq,
} from './types';

const STORAGE_PREFIX = 'saudaro_marketplace_v2:';
const TERMINAL_QUOTATION_STATUSES = ['accepted', 'rejected'];

let state: MarketplaceState = EMPTY_STATE;
let storageKey: string | null = null;
const listeners = new Set<() => void>();

const now = () => new Date().toISOString();

function emit(next: MarketplaceState) {
  state = next;
  try {
    if (storageKey) localStorage.setItem(storageKey, JSON.stringify(next));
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

/** Loads this account's working data (kept per user, so two accounts in one browser never share it). */
export function hydrateMarketplace(userId: string, email: string) {
  storageKey = `${STORAGE_PREFIX}${userId}`;
  let loaded: MarketplaceState = EMPTY_STATE;
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) loaded = { ...EMPTY_STATE, ...(JSON.parse(raw) as Partial<MarketplaceState>) };
  } catch {
    // Corrupted or blocked storage: start empty.
  }
  const pending = loaded.profile.name === '' ? takeSignupDetails(email) : null;
  state = {
    ...loaded,
    profile: {
      ...loaded.profile,
      email: loaded.profile.email || email,
      name: pending?.name || loaded.profile.name,
      companyName: pending?.companyName || loaded.profile.companyName,
    },
  };
  if (pending) emit(state); // keep the details from sign-up
  else listeners.forEach((listener) => listener());
}

const PENDING_PREFIX = 'saudaro_signup:';

/** Keeps the name and company typed at sign-up until the account's first sign-in fills the profile with them. */
export function rememberSignupDetails(email: string, name: string, companyName: string) {
  try {
    localStorage.setItem(`${PENDING_PREFIX}${email.trim().toLowerCase()}`, JSON.stringify({ name: name.trim(), companyName: companyName.trim() }));
  } catch {
    // Storage is blocked: the profile simply starts empty.
  }
}

function takeSignupDetails(email: string): { name: string; companyName: string } | null {
  try {
    const key = `${PENDING_PREFIX}${email.toLowerCase()}`;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    localStorage.removeItem(key);
    return JSON.parse(raw) as { name: string; companyName: string };
  } catch {
    return null;
  }
}

/** Forgets the signed-in account's data from memory (it stays saved under that account for next time). */
export function resetMarketplace() {
  storageKey = null;
  state = EMPTY_STATE;
  listeners.forEach((listener) => listener());
}

/** Reads a slice of the marketplace state. Selectors must return existing references, not new objects. */
export function useMarketplace<T>(select: (current: MarketplaceState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => select(state),
    () => select(EMPTY_STATE),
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

export function saveRfqDraft(values: Record<string, string>): void {
  emit({ ...state, rfqDraft: values });
}

export function discardRfqDraft(): void {
  emit({ ...state, rfqDraft: null });
}

/** The buyer closes their own RFQ: it stops taking quotations. */
export function closeRfq(rfqId: string): void {
  const rfq = state.rfqs.find((item) => item.id === rfqId);
  if (!rfq?.mine) throw new Error('Only the buyer can close this RFQ.');
  if (rfq.status === 'awarded' || rfq.status === 'closed') throw new Error('This RFQ is already finished.');
  emit({ ...state, rfqs: state.rfqs.map((item) => (item.id === rfqId ? { ...item, status: 'closed' as const } : item)) });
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

export function toggleWishlist(slug: string): void {
  const saved = state.wishlist.includes(slug);
  emit({ ...state, wishlist: saved ? state.wishlist.filter((item) => item !== slug) : [slug, ...state.wishlist] });
}

export function submitVerification(): void {
  emit({ ...state, verificationSubmitted: true });
}

export function updateProfile(patch: Pick<MarketplaceState['profile'], 'name' | 'jobTitle' | 'companyName'>): void {
  emit({ ...state, profile: { ...state.profile, ...patch } });
}

export function setPreference(key: string, value: boolean): void {
  emit({ ...state, prefs: { ...state.prefs, [key]: value } });
}
