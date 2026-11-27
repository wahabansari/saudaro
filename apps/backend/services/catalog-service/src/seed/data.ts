/**
 * Demo marketplace content for the catalog schema (exporters, products with quantity price tiers, documents,
 * reviews and the incoterm list). Header navigation and categories live in navigation.ts. The seed inserts
 * this only into an EMPTY catalog (see seed.ts) so it can never overwrite real data.
 */

export interface SeedIncoterm {
  code: string;
  name: string;
}

export const INCOTERMS: SeedIncoterm[] = [
  { code: 'EXW', name: 'EXW · Ex Works' },
  { code: 'FCA', name: 'FCA · Free Carrier' },
  { code: 'FAS', name: 'FAS · Free Alongside Ship' },
  { code: 'FOB', name: 'FOB · Free on Board' },
  { code: 'CFR', name: 'CFR · Cost and Freight' },
  { code: 'CIF', name: 'CIF · Cost, Insurance & Freight' },
  { code: 'CPT', name: 'CPT · Carriage Paid To' },
  { code: 'CIP', name: 'CIP · Carriage & Insurance Paid To' },
  { code: 'DAP', name: 'DAP · Delivered at Place' },
  { code: 'DPU', name: 'DPU · Delivered at Place Unloaded' },
  { code: 'DDP', name: 'DDP · Delivered Duty Paid' },
];

export type SupplierType = 'Manufacturer' | 'Trading company' | 'Group / multi-factory';

export interface SeedExporter {
  slug: string;
  name: string;
  city: string;
  countryCode: string;
  countryName: string;
  supplierType: SupplierType;
  yearsInBusiness: number;
  memberSince: number;
  verifiedLevels: number;
  rating: number;
  responseHours: number;
  completedDeals: number;
  about: string;
  region: string;
  focus: string[];
}

const PK = { countryCode: 'PK', countryName: 'Pakistan' } as const;

export const EXPORTERS: SeedExporter[] = [
  { slug: 'al-noor-foods', region: 'Punjab', focus: ['Rice & Grains','Spices'], name: 'Al Noor Foods', city: 'Lahore', ...PK, supplierType: 'Manufacturer', yearsInBusiness: 11, memberSince: 2019, verifiedLevels: 4, rating: 4.8, responseHours: 4, completedDeals: 214, about: 'Exporter of basmati rice and specialty grains since 2014, shipping to 18 countries with full phytosanitary and halal certification on every lot.' },
  { slug: 'indus-rice-mills', region: 'Punjab', focus: ['Rice & Grains','Wheat'], name: 'Indus Rice Mills', city: 'Sheikhupura', ...PK, supplierType: 'Manufacturer', yearsInBusiness: 18, memberSince: 2018, verifiedLevels: 4, rating: 4.7, responseHours: 6, completedDeals: 341, about: 'Family-run rice mill with its own paddy procurement, polishing and sorting lines. Bulk and retail packing for the Gulf, East Africa and Europe.' },
  { slug: 'spice-route-exports', region: 'Punjab', focus: ['Spices','Herbs'], name: 'Spice Route Exports', city: 'Multan', ...PK, supplierType: 'Trading company', yearsInBusiness: 6, memberSince: 2021, verifiedLevels: 3, rating: 4.5, responseHours: 8, completedDeals: 96, about: 'Sourcing and grading of whole and ground spices from growers in Punjab and Sindh, with lab reports for every shipment.' },
  { slug: 'khyber-minerals', region: 'Khyber Pakhtunkhwa', focus: ['Rock salt','Minerals'], name: 'Khyber Minerals', city: 'Peshawar', ...PK, supplierType: 'Manufacturer', yearsInBusiness: 8, memberSince: 2020, verifiedLevels: 3, rating: 4.6, responseHours: 12, completedDeals: 74, about: 'Miner and processor of Himalayan rock salt, supplying food-grade, bath and decorative grades in bulk and consumer packs.' },
  { slug: 'faisal-textiles', region: 'Punjab', focus: ['Denim','Knitwear'], name: 'Faisal Textiles', city: 'Faisalabad', ...PK, supplierType: 'Group / multi-factory', yearsInBusiness: 15, memberSince: 2022, verifiedLevels: 0, rating: 4.4, responseHours: 24, completedDeals: 58, about: 'Vertically integrated textile group: spinning, weaving, dyeing and finishing under one roof.' },
  { slug: 'crescent-weavers', region: 'Punjab', focus: ['Woven fabric','Home textiles'], name: 'Crescent Weavers', city: 'Faisalabad', ...PK, supplierType: 'Group / multi-factory', yearsInBusiness: 21, memberSince: 2017, verifiedLevels: 4, rating: 4.9, responseHours: 3, completedDeals: 402, about: 'Woven cotton specialist with OEKO-TEX and BCI certified production and a strong export record to the EU.' },
  { slug: 'medsupply-co', region: 'Sindh', focus: ['Medical consumables','PPE'], name: 'MedSupply Co', city: 'Karachi', ...PK, supplierType: 'Trading company', yearsInBusiness: 4, memberSince: 2023, verifiedLevels: 4, rating: 4.6, responseHours: 5, completedDeals: 63, about: 'Medical consumables and surgical supplies for hospitals and distributors, CE and ISO 13485 documented.' },
  { slug: 'karachi-leather-works', region: 'Sindh', focus: ['Finished leather','Safety footwear'], name: 'Karachi Leather Works', city: 'Karachi', ...PK, supplierType: 'Manufacturer', yearsInBusiness: 13, memberSince: 2019, verifiedLevels: 3, rating: 4.5, responseHours: 10, completedDeals: 120, about: 'Tannery and finished leather goods manufacturer, LWG audited, supplying brands and wholesalers worldwide.' },
  { slug: 'punjab-build-supply', region: 'Punjab', focus: ['Tiles','Cement'], name: 'Punjab Build Supply', city: 'Gujranwala', ...PK, supplierType: 'Trading company', yearsInBusiness: 9, memberSince: 2021, verifiedLevels: 2, rating: 4.3, responseHours: 16, completedDeals: 47, about: 'Construction materials and ceramics sourced from vetted factories, consolidated into container loads.' },
  { slug: 'faisalabad-textile-mills', region: 'Punjab', focus: ['Woven fabric','Home textiles'], name: 'Faisalabad Textile Mills', city: 'Faisalabad', ...PK, supplierType: 'Group / multi-factory', yearsInBusiness: 19, memberSince: 2018, verifiedLevels: 4, rating: 4.7, responseHours: 8, completedDeals: 188, about: 'Spinning, weaving and finishing group supplying branded home textiles and fabric rolls, OEKO-TEX and GOTS certified.' },
  { slug: 'sialkot-surgical-works', region: 'Punjab', focus: ['Surgical instruments'], name: 'Sialkot Surgical Works', city: 'Sialkot', ...PK, supplierType: 'Manufacturer', yearsInBusiness: 22, memberSince: 2019, verifiedLevels: 3, rating: 4.7, responseHours: 5, completedDeals: 156, about: 'Stainless steel surgical and dental instrument maker, ISO 13485 certified, shipping to distributors in the Gulf and Europe.' },
  { slug: 'kasur-leather-co', region: 'Punjab', focus: ['Finished leather','Footwear'], name: 'Kasur Leather Co', city: 'Kasur', ...PK, supplierType: 'Manufacturer', yearsInBusiness: 17, memberSince: 2020, verifiedLevels: 3, rating: 4.5, responseHours: 10, completedDeals: 98, about: 'Tannery and footwear unit, LWG audited, supplying finished leather and leather footwear to brands and wholesalers.' },
  { slug: 'multan-agro-exports', region: 'Punjab', focus: ['Mangoes','Citrus'], name: 'Multan Agro Exports', city: 'Multan', ...PK, supplierType: 'Trading company', yearsInBusiness: 9, memberSince: 2021, verifiedLevels: 3, rating: 4.6, responseHours: 6, completedDeals: 82, about: 'Fresh fruit exporter working with certified orchards, GlobalG.A.P. and phytosanitary documented for every consignment.' },
  { slug: 'harvest-lane-ltd', region: 'Punjab', focus: ['Dehydrated vegetables'], name: 'Harvest Lane Ltd', city: 'Lahore', ...PK, supplierType: 'Manufacturer', yearsInBusiness: 12, memberSince: 2019, verifiedLevels: 4, rating: 4.8, responseHours: 4, completedDeals: 143, about: 'Dehydrated onion, garlic and vegetable flakes for food manufacturers, ISO 22000 and HACCP certified.' },
  { slug: 'indus-pack-and-print', region: 'Sindh', focus: ['Packaging','Labels'], name: 'Indus Pack & Print', city: 'Karachi', ...PK, supplierType: 'Manufacturer', yearsInBusiness: 10, memberSince: 2022, verifiedLevels: 2, rating: 4.4, responseHours: 12, completedDeals: 51, about: 'Corrugated packaging, printed cartons and labels for export shipments, with private-label printing.' },
];

export interface SeedProduct {
  slug: string;
  title: string;
  description: string;
  category: string;
  subcategory: string | null;
  exporter: string;
  hsCode: string;
  kind: 'rice' | 'spice' | 'salt' | null;
  unit: string;
  moq: number;
  moqUnit: string;
  incoterm: string;
  incotermPlace: string;
  leadTime: [number, number];
  packing: string;
  sample: boolean;
  /** Unit prices for the three quantity tiers: MOQ+, 4x MOQ+, 12x MOQ+. */
  prices: [number, number, number];
  /** Number of product documents (taken in order from DOCUMENT_TEMPLATES). */
  documents: number;
  /** Lower sorts first. */
  position: number;
}

const p = (
  position: number,
  slug: string,
  title: string,
  category: string,
  subcategory: string | null,
  exporter: string,
  hsCode: string,
  kind: SeedProduct['kind'],
  unit: string,
  moq: number,
  moqUnit: string,
  incoterm: string,
  incotermPlace: string,
  leadTime: [number, number],
  packing: string,
  sample: boolean,
  prices: [number, number, number],
  documents: number,
  description: string,
): SeedProduct => ({
  position, slug, title, description, category, subcategory, exporter, hsCode, kind, unit, moq, moqUnit, incoterm,
  incotermPlace, leadTime, packing, sample, prices, documents,
});

export const PRODUCTS: SeedProduct[] = [
  p(1, 'basmati-rice-1121-steam', 'Basmati Rice 1121 Steam', 'rice-and-grains', 'Basmati rice', 'al-noor-foods', '1006.30', 'rice', 'MT', 25, 'MT', 'FOB', 'Karachi', [12, 18], '24 MT / 20ft', true, [1180, 1120, 1060], 8, 'Extra-long grain 1121 basmati, steam processed, average grain length 8.3 mm after cooking. Sortex cleaned and packed in PP or jute bags.'),
  p(2, 'himalayan-pink-salt-fine', 'Himalayan Pink Salt, fine', 'metals-and-minerals', 'Rock & pink salt', 'khyber-minerals', '2501.00', 'salt', 'MT', 20, 'MT', 'CIF', 'Jebel Ali', [10, 15], '25 kg PP bags, 26 MT / 20ft', true, [310, 295, 280], 6, 'Food-grade fine Himalayan pink salt, 0.5 to 1 mm, washed and dried.'),
  p(3, 'cotton-denim-fabric-12oz', 'Cotton Denim Fabric 12oz', 'textiles-and-apparel', 'Woven fabric', 'faisal-textiles', '5209.42', null, 'm', 2000, 'm', 'EXW', 'Faisalabad', [20, 30], 'Rolls of 100 m', false, [4.2, 4.0, 3.8], 5, '100% cotton right-hand twill denim, 12 oz, 58 inch width, rigid.'),
  p(4, 'surgical-nitrile-gloves', 'Surgical Nitrile Gloves', 'pharma-and-medical-supplies', 'PPE & consumables', 'medsupply-co', '4015.12', null, 'box', 500, 'boxes', 'FOB', 'Karachi', [14, 21], '100 gloves per box, 10 boxes per carton', true, [18, 16.5, 15], 9, 'Powder-free, sterile nitrile examination and surgical gloves, AQL 1.5, CE marked.'),
  p(5, 'sella-parboiled-rice', 'Sella Parboiled Rice', 'rice-and-grains', 'Parboiled rice', 'al-noor-foods', '1006.30', 'rice', 'MT', 25, 'MT', 'FOB', 'Karachi', [12, 18], '24 MT / 20ft', true, [960, 925, 890], 7, 'Golden sella basmati, parboiled for firm, non-sticky grains.'),
  p(6, 'red-chilli-powder-20k-shu', 'Red Chilli Powder, 20K SHU', 'spices-and-herbs', 'Chilli & paprika', 'spice-route-exports', '0904.22', 'spice', 'MT', 5, 'MT', 'FOB', 'Karachi', [10, 14], '25 kg PP bags', false, [2150, 2050, 1950], 4, 'Ground dried red chilli, 20,000 SHU, steam sterilised, 60 mesh.'),
  p(7, 'long-grain-white-rice-5', 'Long Grain White Rice 5%', 'rice-and-grains', 'Parboiled rice', 'al-noor-foods', '1006.30', 'rice', 'MT', 25, 'MT', 'CIF', 'Jeddah', [12, 18], '50 kg PP bags', true, [890, 860, 830], 8, 'Long grain white rice, 5% broken, double polished, ideal for the African and Gulf markets.'),
  p(8, 'cumin-seeds-machine-cleaned', 'Cumin Seeds, machine cleaned', 'spices-and-herbs', 'Cumin & coriander', 'spice-route-exports', '0909.31', 'spice', 'MT', 2, 'MT', 'FOB', 'Karachi', [7, 12], '25 kg PP bags', true, [3400, 3300, 3180], 5, 'Whole cumin seeds, 99% purity, machine cleaned and sorted.'),
  p(9, 'rock-salt-lamps-assorted', 'Rock Salt Lamps, assorted', 'metals-and-minerals', 'Rock & pink salt', 'khyber-minerals', '2501.00', 'salt', 'pc', 5000, 'pcs', 'FOB', 'Karachi', [25, 35], 'Individually boxed, 6 pcs per carton', false, [1.1, 1.0, 0.92], 3, 'Hand-carved Himalayan rock salt lamps, 2 to 3 kg, with cord and bulb.'),
  p(10, 'brown-basmati-rice-organic', 'Brown Basmati Rice, organic', 'rice-and-grains', 'Basmati rice', 'al-noor-foods', '1006.20', 'rice', 'MT', 10, 'MT', 'CIF', 'Rotterdam', [14, 20], '25 kg PP bags', true, [1340, 1290, 1240], 9, 'Organic certified whole-grain brown basmati, EU and NOP compliant.'),
  p(11, 'turmeric-powder-3-curcumin', 'Turmeric Powder, 3% curcumin', 'spices-and-herbs', 'Turmeric', 'spice-route-exports', '0910.30', 'spice', 'MT', 3, 'MT', 'FOB', 'Karachi', [10, 14], '25 kg PP bags', true, [1980, 1900, 1820], 5, 'Ground turmeric, 3% curcumin, lead-chromate free, with lab report per lot.'),
  p(12, 'woven-cotton-poplin-fabric', 'Woven Cotton Poplin Fabric', 'textiles-and-apparel', 'Woven fabric', 'crescent-weavers', '5208.21', null, 'm', 1500, 'm', 'FOB', 'Karachi', [18, 25], 'Rolls of 80 m', false, [3.6, 3.4, 3.2], 6, 'Combed cotton poplin, 40x40, 133x72, 63 inch width, bleached and dyed shades.'),
  p(13, 'basmati-386-sella', 'Basmati 386, Sella', 'rice-and-grains', 'Basmati rice', 'al-noor-foods', '1006.30', 'rice', 'MT', 25, 'MT', 'FOB', 'Karachi', [12, 18], '24 MT / 20ft', true, [1020, 985, 950], 6, 'Basmati 386 sella with excellent elongation and aroma.'),
  p(14, 'super-kernel-basmati-rice', 'Super Kernel Basmati Rice', 'rice-and-grains', 'Basmati rice', 'indus-rice-mills', '1006.30', 'rice', 'MT', 25, 'MT', 'FOB', 'Karachi', [10, 16], '25 kg and 50 kg bags', true, [1090, 1050, 1010], 7, 'Aged super kernel basmati, average pre-cooked length 7.2 mm.'),
  p(15, 'irri-6-white-rice', 'IRRI-6 White Rice 15%', 'rice-and-grains', 'Parboiled rice', 'indus-rice-mills', '1006.30', 'rice', 'MT', 50, 'MT', 'FOB', 'Karachi', [10, 14], '50 kg PP bags', false, [520, 500, 480], 5, 'Bulk IRRI-6 long grain rice, 15% broken, for institutional buyers.'),
  p(16, 'whole-wheat-grain', 'Milling Wheat, 12% protein', 'rice-and-grains', 'Wheat & maize', 'indus-rice-mills', '1001.99', null, 'MT', 100, 'MT', 'CIF', 'Mombasa', [15, 25], 'Bulk or 50 kg bags', false, [310, 298, 286], 4, 'Milling wheat, 12% protein, moisture 12.5% max, phytosanitary certified.'),
  p(17, 'black-pepper-whole', 'Black Pepper, whole', 'spices-and-herbs', 'Chilli & paprika', 'spice-route-exports', '0904.11', 'spice', 'MT', 2, 'MT', 'FOB', 'Karachi', [8, 12], '25 kg PP bags', true, [6200, 6000, 5800], 4, 'Whole black pepper, 550 g/l, machine cleaned.'),
  p(18, 'coriander-powder-fine', 'Coriander Powder, fine', 'spices-and-herbs', 'Cumin & coriander', 'spice-route-exports', '0909.21', 'spice', 'MT', 3, 'MT', 'FOB', 'Karachi', [8, 12], '25 kg PP bags', false, [1250, 1200, 1150], 3, 'Ground coriander, 80 mesh, steam sterilised.'),
  p(19, 'bath-salt-coarse-pink', 'Pink Bath Salt, coarse', 'metals-and-minerals', 'Rock & pink salt', 'khyber-minerals', '2501.00', 'salt', 'MT', 20, 'MT', 'FOB', 'Karachi', [10, 15], '1 kg and 25 kg packs', true, [340, 325, 310], 4, 'Coarse 2 to 5 mm pink salt for bath and spa products.'),
  p(20, 'cotton-bed-sheet-set', 'Cotton Bed Sheet Set, 300TC', 'textiles-and-apparel', 'Home textiles', 'crescent-weavers', '6302.21', null, 'set', 1000, 'sets', 'FOB', 'Karachi', [25, 35], 'Individually poly-bagged', true, [14.5, 13.8, 13], 5, 'Queen size 300 thread count cotton sateen sheet set, 4 pieces.'),
  p(21, 'knitted-polo-shirt', 'Knitted Polo Shirt, pique', 'textiles-and-apparel', 'Knitwear', 'faisal-textiles', '6105.10', null, 'pc', 3000, 'pcs', 'FOB', 'Karachi', [30, 40], 'Poly-bagged, 50 pcs per carton', true, [3.9, 3.6, 3.3], 4, 'Combed cotton pique polo, 200 gsm, embroidery and print options.'),
  p(22, 'finished-cowhide-leather', 'Finished Cowhide Leather', 'leather-and-footwear', 'Finished leather', 'karachi-leather-works', '4107.12', null, 'sqft', 5000, 'sqft', 'FOB', 'Karachi', [20, 30], 'Bundles of 20 hides', true, [1.9, 1.75, 1.6], 5, 'Full-grain finished cowhide, 1.2 to 1.4 mm, LWG audited tannery.'),
  p(23, 'safety-leather-boots', 'Safety Leather Boots, S3', 'leather-and-footwear', 'Safety footwear', 'karachi-leather-works', '6403.40', null, 'pair', 500, 'pairs', 'FOB', 'Karachi', [25, 35], 'One pair per box, 10 pairs per carton', true, [21, 19.5, 18], 6, 'S3 steel toe-cap safety boots, oil and slip resistant outsole.'),
  p(24, 'surgical-face-masks-3ply', '3-Ply Surgical Face Masks', 'pharma-and-medical-supplies', 'PPE & consumables', 'medsupply-co', '6307.90', null, 'box', 1000, 'boxes', 'FOB', 'Karachi', [10, 15], '50 masks per box, 40 boxes per carton', true, [1.4, 1.25, 1.1], 6, 'Type IIR disposable surgical masks, BFE above 98%, EN 14683.'),
  p(25, 'porcelain-floor-tiles-600', 'Porcelain Floor Tiles 600x600', 'construction-materials', 'Tiles & marble', 'punjab-build-supply', '6907.21', null, 'sqm', 2000, 'sqm', 'FOB', 'Karachi', [20, 30], '4 tiles per carton, 1,500 sqm / 20ft', true, [7.8, 7.4, 7], 4, 'Polished porcelain tiles, 600x600 mm, 9 mm, grade AAA.'),
  p(26, 'portland-cement-opc-43', 'Portland Cement OPC 43', 'construction-materials', 'Cement & clinker', 'punjab-build-supply', '2523.29', null, 'MT', 500, 'MT', 'FOB', 'Karachi', [15, 25], '50 kg bags or bulk', false, [62, 59, 56], 3, 'Ordinary Portland cement grade 43 to ASTM C150.'),
];

export interface SeedDocument {
  name: string;
  kind: string;
  sizeLabel: string;
  status: 'valid' | 'expired' | 'pending';
  note: string | null;
}

/** Product documents, handed out in order (the first N for a product that has N documents). */
export const DOCUMENT_TEMPLATES: SeedDocument[] = [
  { name: 'ISO-22000-certificate-2026.pdf', kind: 'Certificate', sizeLabel: '1.2 MB', status: 'valid', note: 'Valid until 14 Mar 2027' },
  { name: 'Certificate-of-origin-template.pdf', kind: 'Certificate of origin', sizeLabel: '210 KB', status: 'valid', note: null },
  { name: 'Packing-list-template.pdf', kind: 'Packing list', sizeLabel: '180 KB', status: 'valid', note: 'Sample' },
  { name: 'Commercial-invoice-sample.pdf', kind: 'Commercial invoice', sizeLabel: '240 KB', status: 'valid', note: 'Sample' },
  { name: 'Phytosanitary-2025.pdf', kind: 'Phytosanitary certificate', sizeLabel: '880 KB', status: 'expired', note: 'Expired 01 Jan 2026' },
  { name: 'Lab-analysis-report.pdf', kind: 'Lab report', sizeLabel: '640 KB', status: 'valid', note: null },
  { name: 'Halal-certificate.pdf', kind: 'Certificate', sizeLabel: '510 KB', status: 'valid', note: null },
  { name: 'Fumigation-certificate.pdf', kind: 'Certificate', sizeLabel: '330 KB', status: 'pending', note: 'Awaiting review' },
  { name: 'Bill-of-lading-sample.pdf', kind: 'Bill of lading', sizeLabel: '190 KB', status: 'valid', note: 'Sample' },
];

/** Company-level documents shown on every exporter profile. */
export const EXPORTER_DOCUMENTS: SeedDocument[] = [
  { name: 'ISO-22000-certificate-2026.pdf', kind: 'Certificate', sizeLabel: '1.2 MB', status: 'valid', note: 'Valid until 14 Mar 2027' },
  { name: 'Commercial-invoice-sample.pdf', kind: 'Commercial invoice', sizeLabel: '240 KB', status: 'valid', note: 'Sample' },
  { name: 'Phytosanitary-2025.pdf', kind: 'Certificate', sizeLabel: '880 KB', status: 'expired', note: 'Expired 01 Jan 2026' },
];

export interface SeedReview {
  buyerType: string;
  buyerCountry: string;
  rating: number;
  body: string;
}

export const REVIEWS: SeedReview[] = [
  { buyerType: 'Importer', buyerCountry: 'UAE', rating: 5, body: 'Consistent grain quality across three shipments. Documents matched every time.' },
  { buyerType: 'Importer', buyerCountry: 'UK', rating: 5, body: 'Fast replies and a clean negotiation thread. Samples arrived as described.' },
  { buyerType: 'Importer', buyerCountry: 'Kenya', rating: 5, body: 'Packing list and phytosanitary certificate were accurate on arrival.' },
  { buyerType: 'Distributor', buyerCountry: 'Netherlands', rating: 4, body: 'Clear communication on lead time. Would order again for the next season.' },
  { buyerType: 'Wholesaler', buyerCountry: 'Saudi Arabia', rating: 4, body: 'Good value at volume, shipment left one day later than planned.' },
  { buyerType: 'Importer', buyerCountry: 'Germany', rating: 5, body: 'Lab results matched the specification on every lot we tested.' },
];

/** Certification labels per exporter. */
export const CERTIFICATIONS: Record<string, string[]> = {
  'al-noor-foods': ['ISO 22000', 'Halal', 'HACCP', 'Phytosanitary'],
  'indus-rice-mills': ['ISO 22000', 'HACCP', 'Phytosanitary'],
  'spice-route-exports': ['HACCP', 'Halal', 'Lab tested'],
  'khyber-minerals': ['ISO 9001', 'Food grade'],
  'faisal-textiles': ['ISO 9001'],
  'crescent-weavers': ['OEKO-TEX', 'BCI', 'ISO 9001'],
  'medsupply-co': ['CE', 'ISO 13485'],
  'karachi-leather-works': ['LWG', 'ISO 14001'],
  'punjab-build-supply': ['ISO 9001'],
  'faisalabad-textile-mills': ['OEKO-TEX', 'GOTS'],
  'sialkot-surgical-works': ['ISO 13485'],
  'kasur-leather-co': ['LWG audit'],
  'multan-agro-exports': ['GlobalG.A.P.', 'Phyto'],
  'harvest-lane-ltd': ['ISO 22000', 'HACCP'],
  'indus-pack-and-print': ['ISO 9001'],
};

/** Standard terms offered by every exporter unless a product says otherwise. */
export const PAYMENT_TERMS = '30% advance, 70% against copy of bill of lading. LC at sight accepted above 100 units of MOQ.';

type Spec = [label: string, value: string];

/** Technical specification rows by category (the same rows apply to every product of the category). */
export const SPECIFICATIONS: Record<string, Spec[]> = {
  'rice-and-grains': [['Average grain length', '8.3 mm'], ['Broken (%)', '< 1%'], ['Moisture', '< 13%'], ['Admixture', '< 0.5%'], ['Shelf life', '24 months']],
  'spices-and-herbs': [['Moisture', '< 10%'], ['Purity', '99%'], ['Ash content', '< 7%'], ['Processing', 'Steam sterilised'], ['Shelf life', '18 months']],
  'metals-and-minerals': [['NaCl content', '> 98%'], ['Moisture', '< 0.5%'], ['Insoluble matter', '< 0.5%'], ['Colour', 'Natural pink'], ['Shelf life', 'Unlimited']],
  'textiles-and-apparel': [['Composition', '100% cotton'], ['Width', '58 to 63 inch'], ['Colour fastness', 'Grade 4'], ['Shrinkage', '< 3%'], ['Finish', 'Sanforised']],
  'leather-and-footwear': [['Material', 'Full-grain leather'], ['Thickness', '1.2 to 1.4 mm'], ['Finish', 'Pigmented'], ['Tannage', 'Chrome'], ['Audit', 'LWG']],
  'pharma-and-medical-supplies': [['Standard', 'CE / ISO 13485'], ['Sterility', 'Sterile'], ['Shelf life', '36 months'], ['Storage', 'Cool, dry place'], ['AQL', '1.5']],
  'construction-materials': [['Grade', 'AAA'], ['Standard', 'ISO / ASTM'], ['Water absorption', '< 0.5%'], ['Packing', 'Palletised'], ['Warranty', 'Manufacturing defects']],
};
