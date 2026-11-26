'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { Icon } from '@/icons';
import { ProductCardView, VerificationBadge, exporterHref, formatNumber } from '@/components/catalog/ProductCardView';
import { fetchProduct } from '@/lib/catalog/api';
import type { PriceTier, ProductDetail, ProductDocument } from '@/lib/catalog/types';
import { useRemote } from '@/lib/catalog/useRemote';

const THUMBNAIL_COUNT = 4;
const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'documents', label: 'Documents' },
  { id: 'exporter', label: 'Exporter' },
  { id: 'payment', label: 'Shipping & payment' },
  { id: 'reviews', label: 'Reviews' },
] as const;

const initialsOf = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

/** "25–99 MT" for a bounded tier, "300+ MT" for the last one. */
const tierLabel = (tier: PriceTier, unit: string): string =>
  tier.maxQty === null
    ? `${formatNumber(tier.minQty)}+ ${unit}`
    : `${formatNumber(tier.minQty)}–${formatNumber(tier.maxQty)} ${unit}`;

const metaLabel = (label: string, value: string) => (
  <div key={label}>
    <div className="sa-muted" style={{ font: '400 11px/14px var(--font-sans)', textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: '3px' }}>
      {label}
    </div>
    <div className="sa-mono" style={{ font: '600 13px/18px var(--font-sans)' }}>{value}</div>
  </div>
);

function DocumentRow({ document }: { document: ProductDocument }) {
  const badge =
    document.status === 'valid' ? (
      <span className="sa-badge sa-badge--success"><Icon name="ok" size={20} />Valid</span>
    ) : document.status === 'expired' ? (
      <span className="sa-badge sa-badge--warning"><Icon name="warn" size={20} />{document.note ?? 'Expired'}</span>
    ) : (
      <span className="sa-badge sa-badge--outline"><Icon name="lock" size={20} />Pending</span>
    );
  return (
    <a className="sa-doc" href="#">
      <span className="sa-doc__icon"><Icon name="file" size={20} /></span>
      <span className="sa-doc__meta">
        <span className="sa-doc__name" style={{ display: 'block' }}>{document.name}</span>
        <span className="sa-doc__sub" style={{ display: 'block' }}>
          {[document.kind, document.sizeLabel, document.status === 'valid' ? document.note : null].filter(Boolean).join(' · ')}
        </span>
      </span>
      {badge}
      {document.status === 'valid' && <Icon name="download" size={20} />}
    </a>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="ic-row" role="img" aria-label={`${rating} out of 5`} style={{ color: 'var(--warning-text,#9A6700)' }}>
      {Array.from({ length: rating }, (_, index) => (
        <Icon key={index} name="star" size={20} />
      ))}
    </span>
  );
}

export function ProductBody() {
  const params = useParams<{ id: string }>();
  const slug = params.id;
  const { data: product, error, loading, reload } = useRemote<ProductDetail | null>(slug, (signal) => fetchProduct(slug, signal));

  if (error) {
    return (
      <div className="wrap" style={{ padding: '140px 0 96px' }}>
        <div className="sa-card" role="alert" style={{ textAlign: 'center' }}>
          <strong>This product could not be loaded.</strong>
          <p className="sa-muted" style={{ margin: '6px 0 12px' }}>{error}</p>
          <button type="button" className="sa-btn sa-btn--outline sa-btn--sm" onClick={reload}>Try again</button>
        </div>
      </div>
    );
  }
  if (loading && product === undefined) {
    return (
      <div className="wrap" style={{ padding: '140px 0 96px' }} aria-busy="true">
        <div className="sa-card" style={{ minHeight: '320px', opacity: 0.5 }} />
      </div>
    );
  }
  if (!product) {
    return (
      <div className="wrap" style={{ padding: '140px 0 96px' }}>
        <div className="sa-card" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '24px', margin: '0 0 8px' }}>Product not found</h1>
          <p className="sa-muted" style={{ margin: '0 0 16px' }}>This product is no longer listed or the link is wrong.</p>
          <a className="sa-btn" href="/catalog">Browse the catalog</a>
        </div>
      </div>
    );
  }
  return <ProductView product={product} />;
}

function ProductView({ product }: { product: ProductDetail }) {
  const [selectedThumb, setSelectedThumb] = useState(0);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('overview');
  const { exporter } = product;
  const sameExporter = product.related.some((item) => item.supplierSlug === exporter.slug);

  const goTo = (id: (typeof TABS)[number]['id']) => {
    setTab(id);
    document.getElementById(`product-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div className="mesh-hero page-band" style={{ paddingBottom: '24px!important' }}>
        <div className="mesh">
          <i />
          <i />
          <i />
        </div>
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="wrap" style={{ paddingTop: '24px' }}>
            <ol className="sa-crumb">
              <li><a href="/">Home</a></li>
              <li><a href="/catalog">Catalog</a></li>
              <li><a href={`/catalog?category=${product.categorySlug}`}>{product.categoryName}</a></li>
              <li aria-current="page">{product.title}</li>
            </ol>
          </nav>
        </div>
      </div>
      <div className="wrap" style={{ padding: '32px 0 0' }}>
        <div className="grid-2" style={{ gap: '40px', alignItems: 'stretch' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '72px 1fr', gap: '10px', height: '100%' }}>
            <div style={{ display: 'grid', gap: '8px', alignContent: 'start' }}>
              {Array.from({ length: THUMBNAIL_COUNT }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Photo ${index + 1}`}
                  aria-pressed={selectedThumb === index}
                  onClick={() => setSelectedThumb(index)}
                  style={{ width: '72px', height: '72px', borderRadius: '10px', background: 'var(--grey-100)', border: `2px solid ${selectedThumb === index ? 'var(--action)' : 'var(--grey-200)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--grey-400)', cursor: 'pointer', padding: 0 }}
                >
                  <Icon name="package" size={20} />
                </button>
              ))}
            </div>
            <div style={{ height: '100%', minHeight: '300px', maxHeight: '420px', borderRadius: '14px', background: 'var(--grey-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--grey-400)' }}>
              <Icon name="package" size={20} style={{ width: '72px', height: '72px' }} />
            </div>
          </div>
          <div style={{ display: 'grid', gap: '14px' }}>
            <div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <VerificationBadge levels={exporter.verifiedLevels} />
                {product.sampleAvailable && (
                  <span className="sa-badge sa-badge--info"><Icon name="ok" size={20} />Sample available</span>
                )}
              </div>
              <h1 style={{ fontSize: '28px', margin: '0 0 6px' }}>{product.title}</h1>
              <a href={exporterHref(exporter.slug)} className="ic-row" style={{ color: 'var(--link)', textDecoration: 'none', font: '500 14px/20px var(--font-sans)' }}>
                <Icon name="building" size={20} />
                {`${exporter.name} · ${product.location}`}
              </a>
            </div>
            <div className="sa-card" style={{ display: 'grid', gap: '3px', padding: '16px' }}>
              <div className="sa-mono" style={{ font: '700 26px/32px var(--font-mono)' }}>
                {`${product.currency} ${formatNumber(product.price)}`}
                <span style={{ font: '400 15px/22px var(--font-sans)', color: 'var(--grey-500)' }}>{` / ${product.unit}`}</span>
              </div>
              <span className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>
                {product.priceTiers.length > 1 ? 'Price breaks apply by order volume.' : 'Price for the minimum order quantity.'}
              </span>
              <div style={{ marginTop: '10px' }}>
                <div className="sa-muted" style={{ font: '600 11px/14px var(--font-sans)', textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: '8px' }}>
                  Price by quantity
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(Math.max(product.priceTiers.length, 1), 3)}, 1fr)`, gap: '8px' }}>
                  {product.priceTiers.map((tier, index) => (
                    <div
                      key={tier.minQty}
                      style={{ border: `1px solid ${index === 0 ? 'var(--action)' : 'var(--grey-200)'}`, background: index === 0 ? 'var(--action-soft)' : '#fff', borderRadius: '10px', padding: '10px 12px', display: 'grid', gap: '2px' }}
                    >
                      <span className="sa-muted" style={{ font: '500 12px/16px var(--font-sans)' }}>{tierLabel(tier, product.moqUnit)}</span>
                      <b className="sa-mono" style={{ font: '700 15px/22px var(--font-mono)' }}>{`${product.currency} ${formatNumber(tier.unitPrice)}`}</b>
                      <span className="sa-muted" style={{ font: '400 11px/14px var(--font-sans)' }}>{`per ${product.unit}`}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="sa-divider" style={{ margin: '10px 0 2px' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px 10px', marginTop: '2px' }}>
                {metaLabel('MOQ', `${formatNumber(product.moq)} ${product.moqUnit}`)}
                {metaLabel('Incoterm', [product.incoterm, product.incotermPlace].filter(Boolean).join(' '))}
                {metaLabel('HS code', product.hsCode)}
                {metaLabel('Lead time', `${product.leadTimeMinDays}–${product.leadTimeMaxDays} days`)}
                {metaLabel('Packing', product.packing)}
                {metaLabel('Response', `≤ ${exporter.responseHours} hrs`)}
              </div>
            </div>
            <div className="btn-row">
              <a className="sa-btn sa-btn--lg" href="/rfqs/new">
                <Icon name="send" size={20} />
                Request quotation
              </a>
              <a className="sa-btn sa-btn--outline sa-btn--lg" href="/negotiation">
                <Icon name="msg" size={20} />
                Ask a question
              </a>
              <button
                type="button"
                className="sa-iconbtn sa-iconbtn--outline"
                style={{ width: 'var(--control-lg)', height: 'var(--control-lg)' }}
                aria-label="Save product"
                aria-pressed={saved}
                onClick={() => setSaved((value) => !value)}
              >
                <Icon name="heart" size={20} />
              </button>
            </div>
          </div>
        </div>
        <div className="sa-tabs" role="tablist" style={{ marginTop: '48px' }}>
          {TABS.map((item) => (
            <button key={item.id} type="button" className="sa-tab" role="tab" aria-selected={tab === item.id} onClick={() => goTo(item.id)}>
              {item.label}
              {item.id === 'documents' && <>{' '}<span className="sa-badge sa-badge--pill">{product.documentsCount}</span></>}
              {item.id === 'reviews' && <>{' '}<span className="sa-badge sa-badge--pill">{product.reviewCount}</span></>}
            </button>
          ))}
        </div>
        <div id="product-overview" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.35fr) minmax(0,1fr)', gap: '48px', marginTop: '28px', alignItems: 'start', scrollMarginTop: '88px' }}>
          <div>
            <h3 style={{ margin: '0 0 12px' }}>Description</h3>
            <p style={{ font: '400 16px/26px var(--font-sans)', color: 'var(--grey-700)', margin: '0 0 24px' }}>{product.description}</p>
            {product.specifications.length > 0 && (
              <>
                <h3 style={{ margin: '0 0 12px' }}>Specifications</h3>
                <table className="sa-table">
                  <tbody>
                    {product.specifications.map((spec) => (
                      <tr key={spec.label}>
                        <td>{spec.label}</td>
                        <td className="num sa-mono">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </div>
          <div style={{ display: 'grid', gap: '5px', position: 'sticky', top: '88px' }}>
            <div id="product-payment" className="sa-card" style={{ scrollMarginTop: '88px' }}>
              {product.certifications.length > 0 && (
                <>
                  <h3 style={{ font: '600 17px/24px var(--font-sans)', margin: '0 0 14px' }}>Certifications</h3>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {product.certifications.map((label) => (
                      <span key={label} className="sa-tag"><Icon name="verified" size={20} />{label}</span>
                    ))}
                  </div>
                  <div className="sa-divider" />
                </>
              )}
              <h3 style={{ font: '600 17px/24px var(--font-sans)', margin: '0 0 6px' }}>Payment terms</h3>
              <p className="sa-muted" style={{ margin: '0', font: '400 14px/20px var(--font-sans)' }}>{product.paymentTerms}</p>
            </div>
            <div id="product-documents" className="sa-card" style={{ scrollMarginTop: '88px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <h3 style={{ font: '600 17px/24px var(--font-sans)', margin: '0' }}>All documents</h3>
                <span className="sa-badge sa-badge--pill">{product.documents.length}</span>
              </div>
              {product.documents.length === 0 ? (
                <p className="sa-muted" style={{ margin: 0 }}>No documents have been uploaded for this product yet.</p>
              ) : (
                <div style={{ display: 'grid', gap: '8px' }}>
                  {product.documents.map((document) => (
                    <DocumentRow key={document.name} document={document} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div id="product-exporter" className="sa-card" style={{ marginTop: '28px', display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', scrollMarginTop: '88px' }}>
          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <span className="sa-avatar sa-avatar--sq sa-avatar--lg">{initialsOf(exporter.name)}</span>
            <div>
              <h3 style={{ font: '600 17px/24px var(--font-sans)', margin: '0' }}>{exporter.name}</h3>
              <span className="sa-muted ic-row" style={{ font: '400 14px/20px var(--font-sans)' }}>
                <Icon name="pin" size={20} />
                {`${exporter.city}, ${exporter.countryName} · ${exporter.supplierType} · ${exporter.yearsInBusiness} years`}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
            <span className="ic-row" style={{ font: '500 14px/20px var(--font-sans)' }}>
              <Icon name="star" size={20} />
              {`${exporter.rating.toFixed(1)} average rating`}
            </span>
            <span className="ic-row" style={{ font: '500 14px/20px var(--font-sans)' }}>
              <Icon name="clock" size={20} />
              {`≤ ${exporter.responseHours} hr response time`}
            </span>
            <span className="ic-row" style={{ font: '500 14px/20px var(--font-sans)' }}>
              <Icon name="shield" size={20} />
              {exporter.verifiedLevels === null ? 'Pending review' : `${exporter.verifiedLevels}-level verified`}
            </span>
          </div>
          <a className="sa-btn sa-btn--outline" href={exporterHref(exporter.slug)}>
            View profile
            <Icon name="arrow-right" size={20} />
          </a>
        </div>
        {product.reviews.length > 0 && (
          <div id="product-reviews" style={{ marginTop: '28px', display: 'grid', gap: '16px', scrollMarginTop: '88px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: '0' }}>Buyer reviews</h3>
              <span className="sa-muted ic-row" style={{ font: '500 14px/20px var(--font-sans)' }}>
                <Icon name="star" size={20} />
                {`${exporter.rating.toFixed(1)} out of 5 · ${product.reviewCount} ${product.reviewCount === 1 ? 'review' : 'reviews'}`}
              </span>
            </div>
            <div className="grid-3">
              {product.reviews.map((review, index) => (
                <div key={index} className="sa-card" style={{ display: 'grid', gap: '8px' }}>
                  <Stars rating={review.rating} />
                  <p style={{ margin: '0', font: '400 14px/22px var(--font-sans)', color: 'var(--grey-700)' }}>{review.body}</p>
                  <span className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>{`${review.buyerType} · ${review.buyerCountry}`}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {product.related.length > 0 && (
        <section style={{ padding: '32px 0 64px', background: 'transparent' }}>
          <div className="wrap">
            <h2 style={{ margin: '0 0 20px' }}>{sameExporter ? `More from ${exporter.name}` : 'Related products'}</h2>
            <div className="grid-4">
              {product.related.map((item) => (
                <ProductCardView key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
