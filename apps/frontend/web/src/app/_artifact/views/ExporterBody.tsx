'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { Icon } from '@/icons';
import { ProductCardView, VerificationBadge, formatNumber } from '@/components/catalog/ProductCardView';
import { fetchExporter } from '@/lib/catalog/api';
import type { ExporterProfile, ProductDocument } from '@/lib/catalog/types';
import { useRemote } from '@/lib/catalog/useRemote';

const TABS = ['Products', 'Documents', 'Reviews'] as const;
type Tab = (typeof TABS)[number];

const DOCUMENT_TONE = { valid: 'success', expired: 'warning', pending: 'info' } as const;
const DOCUMENT_LABEL = { valid: 'Valid', expired: 'Expired', pending: 'Pending review' } as const;

const initialsOf = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

const documentMeta = (document: ProductDocument): string =>
  [document.kind, document.sizeLabel, document.note].filter(Boolean).join(' · ');

export function ExporterBody() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const { data: exporter, error, loading, reload } = useRemote<ExporterProfile | null>(slug, (signal) => fetchExporter(slug, signal));

  if (error) {
    return (
      <div className="wrap" style={{ padding: '140px 0 96px' }}>
        <div className="sa-card" role="alert" style={{ textAlign: 'center' }}>
          <strong>This exporter could not be loaded.</strong>
          <p className="sa-muted" style={{ margin: '6px 0 12px' }}>{error}</p>
          <button type="button" className="sa-btn sa-btn--outline sa-btn--sm" onClick={reload}>Try again</button>
        </div>
      </div>
    );
  }
  if (loading && exporter === undefined) {
    return (
      <div className="wrap" style={{ padding: '140px 0 96px' }} aria-busy="true">
        <div className="sa-card" style={{ minHeight: '240px', opacity: 0.5 }} />
      </div>
    );
  }
  if (!exporter) {
    return (
      <div className="wrap" style={{ padding: '140px 0 96px' }}>
        <div className="sa-card" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '24px', margin: '0 0 8px' }}>Exporter not found</h1>
          <p className="sa-muted" style={{ margin: '0 0 16px' }}>This exporter is not listed or the link is wrong.</p>
          <a className="sa-btn" href="/catalog">Browse the catalog</a>
        </div>
      </div>
    );
  }
  return <ExporterView exporter={exporter} />;
}

function ExporterView({ exporter }: { exporter: ExporterProfile }) {
  const [tab, setTab] = useState<Tab>('Products');
  // The reply time is a default until the seller has completed a deal, so it is not shown before then.
  const stats: [string, string][] = [
    [formatNumber(exporter.productCount), 'Products listed'],
    ...(exporter.completedDeals > 0 ? ([[`${exporter.responseHours} hrs`, 'Reply time']] as [string, string][]) : []),
    [formatNumber(exporter.completedDeals), 'Completed deals'],
  ];

  return (
    <>
      <div className="mesh-hero page-band" style={{ padding: '32px 0 28px' }}>
        <div className="mesh">
          <i />
          <i />
          <i />
        </div>
        <nav aria-label="Breadcrumb" className="wrap" style={{ marginBottom: '16px' }}>
          <ol className="sa-crumb">
            <li><a href="/">Home</a></li>
            <li><a href="/catalog">Exporters</a></li>
            <li aria-current="page">{exporter.name}</li>
          </ol>
        </nav>
        <div className="wrap" style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <span className="sa-avatar sa-avatar--sq" style={{ width: '64px', height: '64px', fontSize: '20px' }}>{initialsOf(exporter.name)}</span>
            <div>
              <div className="ic-row" style={{ gap: '10px' }}>
                <h1 style={{ fontSize: '24px', margin: 0 }}>{exporter.name}</h1>
                <VerificationBadge levels={exporter.verifiedLevels} />
              </div>
              <span className="sa-muted ic-row" style={{ font: '400 14px/20px var(--font-sans)', marginTop: '4px' }}>
                <Icon name="pin" size={16} />
                {`${exporter.city}, ${exporter.countryName} · Member since ${exporter.memberSince} · ${exporter.supplierType}`}
              </span>
            </div>
          </div>
          <div style={{ display: 'grid', gap: '10px', justifyItems: 'end' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <a className="sa-btn" href="/rfqs/new"><Icon name="send" size={20} />Request quotation</a>
            </div>
            <div style={{ display: 'flex', gap: '24px' }}>
              {stats.map(([value, label]) => (
                <div key={label} className="hero-stat" style={{ textAlign: 'right' }}>
                  <b style={{ fontSize: '20px' }}>{value}</b>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap" style={{ paddingBottom: '64px' }}>
        {exporter.about && (
          <p style={{ maxWidth: '760px', margin: '24px 0 0', font: '400 16px/26px var(--font-sans)', color: 'var(--grey-700)' }}>{exporter.about}</p>
        )}
        {exporter.certifications.length > 0 && (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
            {exporter.certifications.map((label) => (
              <span key={label} className="sa-tag"><Icon name="verified" size={20} />{label}</span>
            ))}
          </div>
        )}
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
          {tab === 'Products' &&
            (exporter.products.length === 0 ? (
              <p className="sa-muted">This exporter has no active products yet.</p>
            ) : (
              <>
                <p className="sa-muted" style={{ font: '400 14px/20px var(--font-sans)', margin: '8px 0 12px' }}>
                  {`${exporter.products.length} ${exporter.products.length === 1 ? 'product' : 'products'}`}
                </p>
                <div className="grid-4">
                  {exporter.products.map((product) => (
                    <ProductCardView key={product.slug} product={product} compact />
                  ))}
                </div>
              </>
            ))}
          {tab === 'Documents' &&
            (exporter.documents.length === 0 ? (
              <p className="sa-muted">No company documents have been uploaded yet.</p>
            ) : (
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '8px', maxWidth: '760px' }}>
                {exporter.documents.map((document) => (
                  <li key={document.name} className="sa-card !p-3" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <div>
                      <strong style={{ font: '600 14px/20px var(--font-sans)' }}>{document.name}</strong>
                      <div className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>{documentMeta(document)}</div>
                    </div>
                    <span className={`sa-badge sa-badge--${DOCUMENT_TONE[document.status]}`}>{DOCUMENT_LABEL[document.status]}</span>
                  </li>
                ))}
              </ul>
            ))}
          {tab === 'Reviews' &&
            (exporter.reviews.length === 0 ? (
              <p className="sa-muted">No buyer reviews yet.</p>
            ) : (
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '8px', maxWidth: '760px' }}>
                {exporter.reviews.map((review, index) => (
                  <li key={index} className="sa-card !p-3">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                      <strong style={{ font: '600 14px/20px var(--font-sans)' }}>{review.buyerType}</strong>
                      <span className="sa-mono" style={{ font: '600 14px/20px var(--font-mono)' }}>{`${review.rating} / 5`}</span>
                    </div>
                    <div className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>{review.buyerCountry}</div>
                    <p style={{ margin: '6px 0 0', font: '400 14px/22px var(--font-sans)' }}>{review.body}</p>
                  </li>
                ))}
              </ul>
            ))}
        </div>
      </div>
    </>
  );
}
