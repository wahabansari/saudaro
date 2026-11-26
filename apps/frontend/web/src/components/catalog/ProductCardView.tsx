import { Icon } from '@/icons';
import type { ProductCard } from '@/lib/catalog/types';

/** 1,180 or 4.2: whole numbers without decimals, others with up to two. */
export const formatNumber = (value: number): string => value.toLocaleString('en-US', { maximumFractionDigits: 2 });

export const formatPrice = (currency: string, price: number, unit: string): string =>
  `${currency} ${formatNumber(price)} / ${unit}`;

/** Slug of the exporter page and product page for a card. */
export const productHref = (slug: string): string => `/catalog/${slug}`;
export const exporterHref = (slug: string): string => `/exporters/${slug}`;

export function VerificationBadge({ levels }: { levels: number | null }) {
  return levels === null ? (
    <span className="sa-badge sa-badge--warning">Pending review</span>
  ) : (
    <span className="sa-badge sa-badge--success ic-row">
      <Icon name="shield" size={20} />
      {`Verified · ${levels} ${levels === 1 ? 'level' : 'levels'}`}
    </span>
  );
}

interface ProductCardViewProps {
  product: ProductCard;
  /** Marks the card for the catalog grid's slide animation (see useFlip). */
  flip?: boolean;
  /** Hides the exporter line (exporter pages, where it is the same for every card). */
  compact?: boolean;
}

/** The product card used by every product grid: catalog, exporter page, related products and the home page. */
export function ProductCardView({ product, flip = false, compact = false }: ProductCardViewProps) {
  return (
    <a
      {...(flip ? { 'data-flip': product.slug } : {})}
      href={productHref(product.slug)}
      className={`sa-card sa-card--flush sa-card--link pc${product.kind ? ` k-${product.kind}` : ''}`}
      style={{ padding: '0', textDecoration: 'none' }}
    >
      <div className="sa-card__media">
        <Icon name="package" size={20} />
      </div>
      <div className="sa-card__body">
        <VerificationBadge levels={product.verifiedLevels} />
        <h3 style={{ font: '600 16px/22px var(--font-sans)', margin: '0' }}>{product.title}</h3>
        {!compact && (
          <span className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>
            {`${product.supplierName} · ${product.location}`}
          </span>
        )}
        <div className="sa-mono" style={{ font: '600 15px/22px var(--font-mono)' }}>
          {`From ${formatPrice(product.currency, product.price, product.unit)}`}
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <span className="sa-badge sa-badge--outline sa-mono">{`MOQ ${formatNumber(product.moq)} ${product.moqUnit}`}</span>
          <span className="sa-badge sa-badge--outline sa-mono">{product.incoterm}</span>
          <span className="sa-badge sa-badge--info">
            <Icon name="file" size={20} />
            {`${product.documentsCount} ${product.documentsCount === 1 ? 'document' : 'documents'}`}
          </span>
        </div>
      </div>
    </a>
  );
}
