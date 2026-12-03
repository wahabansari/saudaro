import type { MarketplaceState } from './types';

/**
 * What a new account starts with: nothing. There is no sample content; every RFQ, quotation and profile entry
 * is something the signed-in user created.
 */
export const EMPTY_STATE: MarketplaceState = {
  rfqs: [],
  quotations: [],
  deals: [],
  wishlist: [],
  profile: { name: '', jobTitle: '', companyName: '', email: '' },
  prefs: { 'rfq-updates': true, 'new-quotations': true, messages: true, 'deal-updates': true, marketing: false },
  verificationSubmitted: false,
  rfqDraft: null,
};
