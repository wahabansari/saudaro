'use client';

import { useMemo, useState } from 'react';
import { Icon } from '@/icons';
import { Combobox } from '@/components/ui/Combobox';

type Product = { slug: string; title: string; price: number; currency: string; unit: string; moq: number; moqUnit: string; incoterm: string; documents: number };

const PRODUCTS: Product[] = [
  { slug: 'basmati-rice-1121-steam', title: 'Basmati Rice 1121 Steam', price: 1180, currency: 'USD', unit: 'MT', moq: 25, moqUnit: 'MT', incoterm: 'FOB', documents: 8 },
  { slug: 'sella-parboiled-rice', title: 'Sella Parboiled Rice', price: 960, currency: 'USD', unit: 'MT', moq: 25, moqUnit: 'MT', incoterm: 'FOB', documents: 7 },
  { slug: 'long-grain-white-rice-5', title: 'Long Grain White Rice 5%', price: 890, currency: 'USD', unit: 'MT', moq: 25, moqUnit: 'MT', incoterm: 'CIF', documents: 8 },
  { slug: 'brown-basmati-rice-organic', title: 'Brown Basmati Rice, organic', price: 1340, currency: 'USD', unit: 'MT', moq: 10, moqUnit: 'MT', incoterm: 'CIF', documents: 9 },
];

const SORT_OPTIONS = ['Best match', 'Price: low to high', 'Price: high to low', 'MOQ: low to high'];
const DEFAULT_SORT = 'Best match';
const TABS = ['Products', 'Documents', 'Reviews'] as const;
type Tab = (typeof TABS)[number];

const DOCUMENTS = [
  { name: 'ISO-22000-certificate-2026.pdf', meta: 'Certificate · 1.2 MB · 14 Mar 2026', status: 'Valid', tone: 'success' },
  { name: 'Commercial-invoice-sample.pdf', meta: 'Commercial invoice · 240 KB · sample', status: 'Verified importers', tone: 'info' },
  { name: 'Phytosanitary-2025.pdf', meta: 'Certificate · 880 KB', status: 'Expired 01 Jan 2026', tone: 'warning' },
] as const;

const REVIEWS = [
  { buyer: 'Gulf Foods Trading LLC', country: 'United Arab Emirates', text: 'Quality matched the sample and the documents arrived before the vessel.', score: '4.9' },
  { buyer: 'Van Dijk Foods BV', country: 'Netherlands', text: 'Clear communication on lead time. Would order again for the next season.', score: '4.7' },
];

function sortProducts(list: Product[], sort: string) {
  if (sort === 'Price: low to high') return [...list].sort((a, b) => a.price - b.price);
  if (sort === 'Price: high to low') return [...list].sort((a, b) => b.price - a.price);
  if (sort === 'MOQ: low to high') return [...list].sort((a, b) => a.moq - b.moq);
  return list;
}

export function ExporterBody() {
  const [tab, setTab] = useState<Tab>('Products');
  const [sort, setSort] = useState(DEFAULT_SORT);
  const sorted = useMemo(() => sortProducts(PRODUCTS, sort), [sort]);

  return (
    <>
      <nav aria-label="Breadcrumb" className="wrap" style={{ paddingTop: '20px' }}>
        <ol className="sa-crumb">
          <li><a href="/">Home</a></li>
          <li><a href="/catalog">Exporters</a></li>
          <li aria-current="page">Al Noor Foods</li>
        </ol>
      </nav>
      <div style={{ background: '#fff', borderBottom: '1px solid var(--grey-200)', marginTop: '16px' }}>
        <div className="wrap" style={{ padding: '22px 24px', display: 'flex', gap: '20px', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <span className="sa-avatar sa-avatar--sq" style={{ width: '64px', height: '64px', fontSize: '20px' }}>AN</span>
            <div>
              <div className="ic-row" style={{ gap: '10px' }}>
                <h1 style={{ fontSize: '24px', margin: 0 }}>Al Noor Foods</h1>
                <span className="sa-badge sa-badge--success ic-row"><Icon name="shield" size={16} />Verified · 4 levels</span>
              </div>
              <span className="sa-muted ic-row" style={{ font: '400 14px/20px var(--font-sans)', marginTop: '4px' }}>
                <Icon name="pin" size={16} />
                Lahore, Pakistan · Member since 2019 · Manufacturer
              </span>
            </div>
          </div>
          <div style={{ display: 'grid', gap: '10px', justifyItems: 'end' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <a className="sa-btn sa-btn--outline" href="/negotiation"><Icon name="msg" size={20} />Message</a>
              <a className="sa-btn" href="/rfqs/new"><Icon name="send" size={20} />Request quotation</a>
            </div>
            <div style={{ display: 'flex', gap: '24px' }}>
              {[['42', 'Products listed'], ['1.8 days', 'Reply time'], ['214', 'Completed deals']].map(([value, label]) => (
                <div key={label} className="hero-stat" style={{ textAlign: 'right' }}>
                  <b style={{ color: 'var(--ink)', fontSize: '20px' }}>{value}</b>
                  <span style={{ color: 'var(--grey-600)' }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap" style={{ paddingBottom: '64px' }}>
        <div className="sa-tabs" role="tablist" aria-label="Exporter sections" style={{ marginTop: '20px' }}>
          {TABS.map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              id={`tab-${name}`}
              aria-selected={tab === name}
              aria-controls={`panel-${name}`}
              className="sa-tab"
              onClick={() => setTab(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} style={{ paddingTop: '16px' }}>
          {tab === 'Products' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '8px 0 12px', flexWrap: 'wrap', gap: '10px' }}>
                <span className="sa-muted" style={{ font: '400 14px/20px var(--font-sans)' }}>{`${sorted.length} products`}</span>
                <Combobox
                  label="Sort by"
                  className="w-[190px] [&>label]:sr-only"
                  options={SORT_OPTIONS.map((option) => ({ value: option, label: option }))}
                  defaultValue={DEFAULT_SORT}
                  onChange={setSort}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {sorted.map((product) => (
                  <a key={product.slug} href={`/catalog/${product.slug}`} className="sa-card sa-card--flush sa-card--link" style={{ padding: '0', textDecoration: 'none' }}>
                    <div className="sa-card__media">
                      <Icon name="package" size={20} />
                    </div>
                    <div className="sa-card__body">
                      <h3 style={{ font: '600 18px/26px var(--font-sans)', margin: '2px 0 0' }}>{product.title}</h3>
                      <div className="sa-mono" style={{ font: '600 16px/24px var(--font-mono)', marginTop: '2px' }}>
                        {`From ${product.currency} ${product.price.toLocaleString('en-US')} / ${product.unit}`}
                      </div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
                        <span className="sa-badge sa-badge--outline sa-mono">{`MOQ ${product.moq} ${product.moqUnit}`}</span>
                        <span className="sa-badge sa-badge--outline sa-mono">{product.incoterm}</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </>
          )}
          {tab === 'Documents' && (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '8px', maxWidth: '760px' }}>
              {DOCUMENTS.map((document) => (
                <li key={document.name} className="sa-card !p-3" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <div>
                    <strong style={{ font: '600 14px/20px var(--font-sans)' }}>{document.name}</strong>
                    <div className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>{document.meta}</div>
                  </div>
                  <span className={`sa-badge sa-badge--${document.tone}`}>{document.status}</span>
                </li>
              ))}
            </ul>
          )}
          {tab === 'Reviews' && (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '8px', maxWidth: '760px' }}>
              {REVIEWS.map((review) => (
                <li key={review.buyer} className="sa-card !p-3">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                    <strong style={{ font: '600 14px/20px var(--font-sans)' }}>{review.buyer}</strong>
                    <span className="sa-mono" style={{ font: '600 14px/20px var(--font-mono)' }}>{`${review.score} / 5`}</span>
                  </div>
                  <div className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>{review.country}</div>
                  <p style={{ margin: '6px 0 0', font: '400 14px/22px var(--font-sans)' }}>{review.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
