'use client';

import { Icon, toIconName } from '@/icons';
import { ProductCardView } from '@/components/catalog/ProductCardView';
import { useNavigation } from '@/components/nav/NavigationProvider';
import { fetchExporters, fetchProducts } from '@/lib/catalog/api';
import type { ExporterPage, ProductPage } from '@/lib/catalog/types';
import type { CSSProperties } from 'react';
import { useRemote } from '@/lib/catalog/useRemote';

/** The marquee shows the list three times so the loop never shows a gap. */
const initialsOf = (name: string) => name.split(/s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('');
const MARQUEE_REPEATS = 3;
const FEATURED_COUNT = 4;

/** The "source across N trade categories" band: every category from the catalog API. */
export function HomeCategoryBand() {
  const categories = useNavigation()?.categories ?? [];
  const loop = Array.from({ length: MARQUEE_REPEATS }, () => categories).flat();
  return (
    <div className="cat-band">
      <div className="lbl">{categories.length > 0 ? `Source across ${categories.length} trade categories` : 'Source across our trade categories'}</div>
      <div className="marquee">
        <div className="marquee__track">
          {loop.map((category, index) => (
            <a
              key={`${category.slug}-${index}`}
              className="cat-pill"
              href={`/catalog?category=${category.slug}`}
              style={{ color: 'inherit', textDecoration: 'none' }}
              {...(index >= categories.length ? { 'aria-hidden': true, tabIndex: -1 } : {})}
            >
              <i>
                <Icon name={toIconName(category.icon)} size={20} />
              </i>
              {category.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The first products of the catalog; the very first one carries the "Featured" ribbon. */
export function HomeFeaturedProducts() {
  const { data, error, reload } = useRemote<ProductPage>('featured', (signal) => fetchProducts({ limit: FEATURED_COUNT }, signal));
  if (error) {
    return (
      <div className="sa-card" role="alert" style={{ textAlign: 'center' }}>
        <p className="sa-muted" style={{ margin: '0 0 12px' }}>{error}</p>
        <button type="button" className="sa-btn sa-btn--outline sa-btn--sm" onClick={reload}>Try again</button>
      </div>
    );
  }
  const items = data?.items ?? [];
  if (data && items.length === 0) {
    return (
      <div className="sa-card" style={{ textAlign: 'center' }}>
        <p className="sa-muted" style={{ margin: '0 0 12px' }}>No products have been listed yet.</p>
        <a className="sa-btn sa-btn--sm" href="/products/new">Add the first listing</a>
      </div>
    );
  }
  return (
    <div className="grid-4" aria-busy={!data}>
      {items.map((product, index) =>
        index === 0 ? (
          <div key={product.slug} className="featured-wrap">
            <span className="featured-ribbon">
              <Icon name="star" size={20} />
              Featured
            </span>
            <ProductCardView product={product} />
          </div>
        ) : (
          <ProductCardView key={product.slug} product={product} />
        ),
      )}
    </div>
  );
}

const TOP_EXPORTERS_COUNT = 3;

/** The best-rated exporters in the catalog. Shows an invitation instead of sample companies when there are none yet. */
export function HomeTopExporters() {
  const { data, error } = useRemote<ExporterPage>('top-exporters', (signal) => fetchExporters({ sort: 'top-rated', limit: TOP_EXPORTERS_COUNT }, signal));
  const items = data?.items ?? [];
  if (error) return <p className="sa-muted" role="alert">{error}</p>;
  if (data && items.length === 0) {
    return (
      <div className="sa-card" style={{ textAlign: 'center' }}>
        <p className="sa-muted" style={{ margin: '0 0 12px' }}>No exporters have listed products yet.</p>
        <a className="sa-btn sa-btn--sm" href="/products/new">List your products</a>
      </div>
    );
  }
  return (
    <div className="gap5" style={{ '--n': String(Math.max(items.length, 1)) } as CSSProperties} aria-busy={!data}>
      {items.map((exporter) => (
        <a key={exporter.slug} href={`/exporters/${exporter.slug}`} className="sx-card flat exp-c" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span className="sa-avatar sa-avatar--sq" style={{ width: '52px', height: '52px', fontSize: '16px' }}>{initialsOf(exporter.name)}</span>
            {exporter.verifiedLevels !== null && exporter.verifiedLevels > 0 && (
              <span className="sa-badge sa-badge--success ic-row"><Icon name="shield" size={20} />Verified · {exporter.verifiedLevels} levels</span>
            )}
          </div>
          <div>
            <h3 className="bc-title" style={{ margin: '14px 0 2px' }}>{exporter.name}</h3>
            <span className="sa-muted" style={{ font: '400 14px/20px var(--font-sans)' }}>{exporter.city}, {exporter.countryName}</span>
          </div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {exporter.focus.slice(0, 3).map((tag) => <span key={tag} className="sa-badge sa-badge--outline">{tag}</span>)}
          </div>
        </a>
      ))}
    </div>
  );
}
