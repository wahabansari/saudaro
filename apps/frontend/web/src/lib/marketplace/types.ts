export const INCOTERMS = ['EXW', 'FOB', 'CFR', 'CIF', 'DAP'] as const;
export type Incoterm = (typeof INCOTERMS)[number];

export const UNITS = ['MT', 'KG', 'pcs'] as const;
export type Unit = (typeof UNITS)[number];

export const CURRENCIES = ['USD', 'EUR', 'SAR', 'AED'] as const;
export type Currency = (typeof CURRENCIES)[number];

export type RfqStatus = 'open' | 'quoted' | 'negotiating' | 'awarded' | 'closed';
export type QuotationStatus = 'submitted' | 'countered' | 'accepted' | 'rejected';
export type DocumentStatus = 'verified' | 'pending' | 'rejected';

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

export type Product = {
  id: string;
  title: string;
  seller: string;
  price: number;
  currency: Currency;
  unit: Unit;
  moq: number;
  incoterm: Incoterm;
  documents: number;
  saved: boolean;
};

export type Exporter = {
  slug: string;
  name: string;
  initials: string;
  location: string;
  verification: string;
  tags: string[];
  stats: [value: string, label: string][];
  readiness: number;
};

export type Document = {
  id: string;
  name: string;
  status: DocumentStatus;
  uploadedAt: string;
  size: string;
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
};

export type MarketplaceState = {
  rfqs: Rfq[];
  quotations: Quotation[];
  products: Product[];
  documents: Document[];
  deals: Deal[];
  profile: Profile;
  prefs: Record<string, boolean>;
  verificationSubmitted: boolean;
};

export type NewRfqInput = Pick<Rfq, 'product' | 'hsCode' | 'quantity' | 'unit' | 'incoterm' | 'port' | 'deadline' | 'notes'>;

export type NewQuotationInput = Pick<Quotation, 'price' | 'currency' | 'unit' | 'incoterm' | 'leadDays'>;

export type NewProductInput = Pick<Product, 'title' | 'seller' | 'price' | 'currency' | 'unit' | 'moq' | 'incoterm'>;
