export const INCOTERMS = ['EXW', 'FOB', 'CFR', 'CIF', 'DAP'] as const;
export type Incoterm = (typeof INCOTERMS)[number];

export const UNITS = ['MT', 'KG', 'pcs'] as const;
export type Unit = (typeof UNITS)[number];

export const CURRENCIES = ['USD', 'EUR', 'SAR', 'AED'] as const;
export type Currency = (typeof CURRENCIES)[number];

export type RfqStatus = 'open' | 'quoted' | 'negotiating' | 'awarded' | 'closed';
export type QuotationStatus = 'submitted' | 'countered' | 'accepted' | 'rejected';
export type DocumentStatus = 'verified' | 'pending' | 'rejected';

export type RfqAttachment = { id: string; name: string; size: number };

export type Rfq = {
  id: string;
  ref: string;
  product: string;
  hsCode: string;
  quantity: number;
  unit: Unit;
  incoterm: Incoterm;
  port: string;
  deadline: string;
  notes: string;
  /** Everything else the buyer filled in (category, payment terms, packing and so on), shown on the RFQ page. */
  details?: { label: string; value: string }[];
  requiredDocuments?: string[];
  attachments?: RfqAttachment[];
  /** The catalog product this RFQ was started from, when it was. */
  productSlug?: string;
  buyer: string;
  mine: boolean;
  status: RfqStatus;
  createdAt: string;
};

export type ThreadEntry =
  | { id: string; kind: 'message'; from: 'me' | 'them'; text: string; at: string }
  | { id: string; kind: 'offer'; from: 'me' | 'them'; price: number; previousPrice: number; at: string }
  | { id: string; kind: 'event'; text: string; at: string };

export type Quotation = {
  id: string;
  rfqId: string;
  company: string;
  price: number;
  currency: Currency;
  unit: Unit;
  incoterm: Incoterm;
  leadDays: number;
  status: QuotationStatus;
  mine: boolean;
  createdAt: string;
  thread: ThreadEntry[];
};

export type Deal = {
  id: string;
  ref: string;
  rfqId: string;
  quotationId: string;
  company: string;
  price: number;
  currency: Currency;
  createdAt: string;
};

export type Profile = {
  name: string;
  jobTitle: string;
  companyName: string;
  email: string;
};

export type MarketplaceState = {
  rfqs: Rfq[];
  quotations: Quotation[];
  deals: Deal[];
  /** Slugs of the catalog products this user saved. */
  wishlist: string[];
  profile: Profile;
  prefs: Record<string, boolean>;
  verificationSubmitted: boolean;
  /** The RFQ form as the buyer left it when they chose "Save as draft" (field name to value). */
  rfqDraft: Record<string, string> | null;
};

export type NewRfqInput = Pick<Rfq, 'product' | 'hsCode' | 'quantity' | 'unit' | 'incoterm' | 'port' | 'deadline' | 'notes'> &
  Partial<Pick<Rfq, 'details' | 'requiredDocuments' | 'attachments' | 'productSlug'>>;

export type NewQuotationInput = Pick<Quotation, 'price' | 'currency' | 'unit' | 'incoterm' | 'leadDays'>;

