'use client';

import { Icon, toIconName } from '@/icons';
import { ProductCardView } from '@/components/catalog/ProductCardView';
import { useNavigation } from '@/components/nav/NavigationProvider';
import { fetchProducts } from '@/lib/catalog/api';
import type { ProductPage } from '@/lib/catalog/types';
import { useRemote } from '@/lib/catalog/useRemote';

/** The marquee shows the list three times so the loop never shows a gap. */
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
