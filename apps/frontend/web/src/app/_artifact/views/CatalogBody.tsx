'use client';

import { useMemo, useState } from 'react';
import { Icon } from '@/icons';
import { Combobox } from '@/components/ui/Combobox';

type Product = {
  slug: string;
  title: string;
  supplier: string;
  location: string;
  category: string;
  verifiedLevels: number | null;
  price: number;
  currency: string;
  unit: string;
  moq: number;
  moqUnit: string;
  incoterm: string;
  documents: number;
};

const PRODUCTS: Product[] = [
  { slug: 'basmati-rice-1121-steam', title: 'Basmati Rice 1121 Steam', supplier: 'Al Noor Foods', location: 'Lahore, Pakistan', category: 'Rice & Grains', verifiedLevels: 4, price: 1180, currency: 'USD', unit: 'MT', moq: 25, moqUnit: 'MT', incoterm: 'FOB', documents: 8 },
  { slug: 'himalayan-pink-salt-fine', title: 'Himalayan Pink Salt, fine', supplier: 'Khyber Minerals', location: 'Peshawar, Pakistan', category: 'Spices & Herbs', verifiedLevels: 3, price: 310, currency: 'USD', unit: 'MT', moq: 20, moqUnit: 'MT', incoterm: 'CIF', documents: 6 },
  { slug: 'cotton-denim-fabric-12oz', title: 'Cotton Denim Fabric 12oz', supplier: 'Faisal Textiles', location: 'Faisalabad, Pakistan', category: 'Textiles & Apparel', verifiedLevels: null, price: 4.2, currency: 'USD', unit: 'm', moq: 2000, moqUnit: 'm', incoterm: 'EXW', documents: 5 },
  { slug: 'surgical-nitrile-gloves', title: 'Surgical Nitrile Gloves', supplier: 'MedSupply Co', location: 'Karachi, Pakistan', category: 'Pharma & Medical Supplies', verifiedLevels: 4, price: 18, currency: 'USD', unit: 'box', moq: 500, moqUnit: 'boxes', incoterm: 'FOB', documents: 9 },
  { slug: 'sella-parboiled-rice', title: 'Sella Parboiled Rice', supplier: 'Al Noor Foods', location: 'Lahore, Pakistan', category: 'Rice & Grains', verifiedLevels: 4, price: 960, currency: 'USD', unit: 'MT', moq: 25, moqUnit: 'MT', incoterm: 'FOB', documents: 7 },
  { slug: 'red-chilli-powder-20k-shu', title: 'Red Chilli Powder, 20K SHU', supplier: 'Spice Route Exports', location: 'Multan, Pakistan', category: 'Spices & Herbs', verifiedLevels: null, price: 2150, currency: 'USD', unit: 'MT', moq: 5, moqUnit: 'MT', incoterm: 'FOB', documents: 4 },
  { slug: 'long-grain-white-rice-5', title: 'Long Grain White Rice 5%', supplier: 'Al Noor Foods', location: 'Lahore, Pakistan', category: 'Rice & Grains', verifiedLevels: 4, price: 890, currency: 'USD', unit: 'MT', moq: 25, moqUnit: 'MT', incoterm: 'CIF', documents: 8 },
  { slug: 'cumin-seeds-machine-cleaned', title: 'Cumin Seeds, machine cleaned', supplier: 'Spice Route Exports', location: 'Multan, Pakistan', category: 'Spices & Herbs', verifiedLevels: 2, price: 3400, currency: 'USD', unit: 'MT', moq: 2, moqUnit: 'MT', incoterm: 'FOB', documents: 5 },
  { slug: 'rock-salt-lamps-assorted', title: 'Rock Salt Lamps, assorted', supplier: 'Khyber Minerals', location: 'Peshawar, Pakistan', category: 'Furniture & Home Decor', verifiedLevels: 3, price: 1.1, currency: 'USD', unit: 'pc', moq: 5000, moqUnit: 'pcs', incoterm: 'FOB', documents: 3 },
  { slug: 'brown-basmati-rice-organic', title: 'Brown Basmati Rice, organic', supplier: 'Al Noor Foods', location: 'Lahore, Pakistan', category: 'Rice & Grains', verifiedLevels: 4, price: 1340, currency: 'USD', unit: 'MT', moq: 10, moqUnit: 'MT', incoterm: 'CIF', documents: 9 },
  { slug: 'turmeric-powder-3-curcumin', title: 'Turmeric Powder, 3% curcumin', supplier: 'Spice Route Exports', location: 'Multan, Pakistan', category: 'Spices & Herbs', verifiedLevels: 3, price: 1980, currency: 'USD', unit: 'MT', moq: 3, moqUnit: 'MT', incoterm: 'FOB', documents: 5 },
  { slug: 'woven-cotton-poplin-fabric', title: 'Woven Cotton Poplin Fabric', supplier: 'Faisal Textiles', location: 'Faisalabad, Pakistan', category: 'Textiles & Apparel', verifiedLevels: 4, price: 3.6, currency: 'USD', unit: 'm', moq: 1500, moqUnit: 'm', incoterm: 'FOB', documents: 6 },
];

const CATEGORIES = [
  'Rice & Grains', 'Spices & Herbs', 'Textiles & Apparel', 'Leather & Footwear', 'Pharma & Medical Supplies',
  'Construction Materials', 'Industrial Machinery', 'Chemicals', 'Packaging & Printing', 'Furniture & Home Decor',
  'Beauty & Personal Care', 'Consumer Electronics', 'Automotive & Transportation', 'Sports & Entertainment',
  'Toys & Hobbies', 'Jewelry & Accessories', 'Metals & Minerals', 'Agriculture & Fresh Produce',
  'Energy & Renewables', 'Office & Stationery',
];
const VISIBLE_CATEGORY_COUNT = 8;
const INCOTERMS = ['Any', 'FOB', 'CIF', 'CFR', 'EXW', 'DAP'];
const SORT_OPTIONS = ['Best match', 'Price: low to high', 'Price: high to low', 'MOQ: low to high'];
const DEFAULT_SORT = 'Best match';

type Filters = {
  query: string;
  categories: string[];
  incoterm: string;
  verifiedOnly: boolean;
  priceMin: string;
  priceMax: string;
  moqMax: string;
};

const NO_FILTERS: Filters = { query: '', categories: [], incoterm: 'Any', verifiedOnly: false, priceMin: '', priceMax: '', moqMax: '' };

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function matches(product: Product, filters: Filters) {
  const needle = filters.query.trim().toLowerCase();
  if (needle && !`${product.title} ${product.supplier}`.toLowerCase().includes(needle)) return false;
  if (filters.categories.length && !filters.categories.includes(product.category)) return false;
  if (filters.incoterm !== 'Any' && product.incoterm !== filters.incoterm) return false;
  if (filters.verifiedOnly && product.verifiedLevels === null) return false;
  if (filters.priceMin && product.price < Number(filters.priceMin)) return false;
  if (filters.priceMax && product.price > Number(filters.priceMax)) return false;
  if (filters.moqMax && product.moq > Number(filters.moqMax)) return false;
  return true;
}

function sortProducts(list: Product[], sort: string) {
  if (sort === 'Price: low to high') return [...list].sort((a, b) => a.price - b.price);
  if (sort === 'Price: high to low') return [...list].sort((a, b) => b.price - a.price);
  if (sort === 'MOQ: low to high') return [...list].sort((a, b) => a.moq - b.moq);
  return list;
}

export function CatalogBody() {
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [sort, setSort] = useState(DEFAULT_SORT);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [showAllCategories, setShowAllCategories] = useState(false);

  const update = (patch: Partial<Filters>) => setFilters((current) => ({ ...current, ...patch }));
  const visible = useMemo(
    () => sortProducts(PRODUCTS.filter((product) => matches(product, filters)), sort),
    [filters, sort],
  );
  const categoryList = showAllCategories ? CATEGORIES : CATEGORIES.slice(0, VISIBLE_CATEGORY_COUNT);
  const activeChips = [
    ...filters.categories.map((value) => ({
      key: `c-${value}`,
      label: value,
      clear: () => update({ categories: filters.categories.filter((item) => item !== value) }),
    })),
    ...(filters.incoterm !== 'Any' ? [{ key: 'incoterm', label: filters.incoterm, clear: () => update({ incoterm: 'Any' }) }] : []),
    ...(filters.verifiedOnly ? [{ key: 'verified', label: 'Verified only', clear: () => update({ verifiedOnly: false }) }] : []),
  ];

  return (
    <>
      <div style={{ padding: '24px 0 20px', background: '#fff', borderBottom: '1px solid var(--grey-200)' }}>
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="sa-crumb">
                <li><a href="/">Home</a></li>
                <li aria-current="page">Catalog</li>
              </ol>
            </nav>
            <h1 style={{ fontSize: '30px', marginTop: '6px' }}>Catalog</h1>
            <p className="sa-muted" style={{ margin: '4px 0 0', font: '400 15px/22px var(--font-sans)' }}>
              {`${PRODUCTS.length} products shown from verified exporters.`}
            </p>
          </div>
          <a className="sa-btn" href="/rfqs/new">
            <Icon name="plus" size={20} />
            Post an RFQ
          </a>
        </div>
      </div>
      <div className="chip-scroll wrap" style={{ padding: '12px 24px' }}>
        {CATEGORIES.slice(0, 12).map((category) => (
          <button
            key={category}
            type="button"
            className="sa-tag"
            aria-pressed={filters.categories.includes(category)}
            onClick={() => update({ categories: toggle(filters.categories, category) })}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,260px) minmax(0,1fr)', gap: '24px', padding: '16px 0 64px' }}>
        <aside style={{ display: 'grid', gap: '14px', alignSelf: 'start', position: 'sticky', top: '24px' }}>
          <div className="sa-card !p-4">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <strong>Filters</strong>
              <button type="button" className="sa-btn sa-btn--text sa-btn--sm" onClick={() => setFilters(NO_FILTERS)}>Clear all</button>
            </div>
            <div className="sa-field" style={{ marginBottom: '12px' }}>
              <label className="sa-label" htmlFor="catalog-search">Search</label>
              <div className="sa-inputwrap">
                <Icon name="search" size={20} />
                <input
                  id="catalog-search"
                  className="sa-input sa-input--icon"
                  placeholder="Search products or supplier"
                  value={filters.query}
                  onChange={(event) => update({ query: event.target.value })}
                />
              </div>
            </div>
            <div className="chk-list" style={{ display: 'grid', gap: '2px' }}>
              <strong style={{ font: '600 14px/20px var(--font-sans)', marginBottom: '4px' }}>Category</strong>
              {categoryList.map((category) => (
                <label key={category} className="sa-check">
                  <input type="checkbox" checked={filters.categories.includes(category)} onChange={() => update({ categories: toggle(filters.categories, category) })} />
                  <span className="sa-check__box"><Icon name="check" size={20} /></span>
                  {category}
                </label>
              ))}
              <button type="button" className="sa-btn sa-btn--text sa-btn--sm" style={{ justifySelf: 'start' }} onClick={() => setShowAllCategories((open) => !open)}>
                {showAllCategories ? 'Show fewer categories' : `+${CATEGORIES.length - VISIBLE_CATEGORY_COUNT} more categories`}
              </button>
            </div>
          </div>
          <div className="sa-card !p-4">
            <strong style={{ display: 'block', marginBottom: '8px' }}>Incoterm</strong>
            <div className="chk-list" style={{ display: 'grid', gap: '2px' }}>
              {INCOTERMS.map((term) => (
                <label key={term} className="sa-radio">
                  <input type="radio" name="incoterm" checked={filters.incoterm === term} onChange={() => update({ incoterm: term })} />
                  <span className="sa-radio__dot" />
                  {term}
                </label>
              ))}
            </div>
          </div>
          <div className="sa-card !p-4 chk-list" style={{ display: 'grid', gap: '10px' }}>
            <label className="sa-check">
              <input type="checkbox" checked={filters.verifiedOnly} onChange={(event) => update({ verifiedOnly: event.target.checked })} />
              <span className="sa-check__box"><Icon name="check" size={20} /></span>
              Verified exporters only
            </label>
            <div className="sa-field">
              <label className="sa-label" htmlFor="price-min">Price (USD)</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <input id="price-min" className="sa-input" inputMode="decimal" placeholder="Min" value={filters.priceMin} onChange={(event) => update({ priceMin: event.target.value })} />
                <input className="sa-input" inputMode="decimal" placeholder="Max" aria-label="Maximum price" value={filters.priceMax} onChange={(event) => update({ priceMax: event.target.value })} />
              </div>
            </div>
            <div className="sa-field">
              <label className="sa-label" htmlFor="moq-max">Maximum MOQ</label>
              <input id="moq-max" className="sa-input" inputMode="numeric" placeholder="Any" value={filters.moqMax} onChange={(event) => update({ moqMax: event.target.value })} />
            </div>
          </div>
        </aside>
        <section aria-label="Results" style={{ display: 'grid', gap: '14px', minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {activeChips.map((chip) => (
                <button key={chip.key} type="button" className="sa-chip" aria-pressed="true" onClick={chip.clear}>
                  <Icon name="x" size={16} />
                  {chip.label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span className="sa-muted" style={{ font: '400 14px/20px var(--font-sans)' }}>{`${visible.length} results`}</span>
              <Combobox
                label="Sort by"
                className="w-[190px] [&>label]:sr-only"
                options={SORT_OPTIONS.map((option) => ({ value: option, label: option }))}
                defaultValue={DEFAULT_SORT}
                onChange={setSort}
              />
              <div className="sa-btngroup" role="group" aria-label="View">
                <button type="button" className="sa-btn sa-btn--outline sa-btn--sm" aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')}>
                  <Icon name="columns" size={20} />
                </button>
                <button type="button" className="sa-btn sa-btn--outline sa-btn--sm" aria-label="List view" aria-pressed={view === 'list'} onClick={() => setView('list')}>
                  <Icon name="rows" size={20} />
                </button>
              </div>
            </div>
          </div>
          {visible.length === 0 ? (
            <div className="sa-card" style={{ textAlign: 'center' }}>
              <strong>No products match these filters.</strong>
              <p className="sa-muted" style={{ margin: '6px 0 12px' }}>Clear a filter or search for something else.</p>
              <button type="button" className="sa-btn sa-btn--outline sa-btn--sm" onClick={() => setFilters(NO_FILTERS)}>Clear all filters</button>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: view === 'grid' ? 'repeat(auto-fill, minmax(230px, 1fr))' : '1fr' }}>
              {visible.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <a href={`/catalog/${product.slug}`} className="sa-card sa-card--flush sa-card--link" style={{ padding: '0', textDecoration: 'none' }}>
      <div className="sa-card__media">
        <Icon name="package" size={20} />
      </div>
      <div className="sa-card__body">
        {product.verifiedLevels !== null ? (
          <span className="sa-badge sa-badge--success ic-row">
            <Icon name="shield" size={20} />
            {`Verified · ${product.verifiedLevels} levels`}
          </span>
        ) : (
          <span className="sa-badge sa-badge--warning">Pending review</span>
        )}
        <h3 style={{ font: '600 18px/26px var(--font-sans)', margin: '2px 0 0' }}>{product.title}</h3>
        <span className="sa-muted" style={{ font: '400 14px/20px var(--font-sans)' }}>{`${product.supplier} · ${product.location}`}</span>
        <div className="sa-mono" style={{ font: '600 16px/24px var(--font-mono)', marginTop: '2px' }}>
          {`From ${product.currency} ${product.price.toLocaleString('en-US', { maximumFractionDigits: 2 })} / ${product.unit}`}
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
          <span className="sa-badge sa-badge--outline sa-mono">{`MOQ ${product.moq.toLocaleString('en-US')} ${product.moqUnit}`}</span>
          <span className="sa-badge sa-badge--outline sa-mono">{product.incoterm}</span>
          <span className="sa-badge sa-badge--info">
            <Icon name="file" size={20} />
            {`${product.documents} documents`}
          </span>
        </div>
      </div>
    </a>
  );
}
