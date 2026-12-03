'use client';

import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Icon, toIconName } from '@/icons';
import { ProductCardView, formatNumber } from '@/components/catalog/ProductCardView';
import { Combobox } from '@/components/ui/Combobox';
import { fetchCatalogFilters, fetchProducts } from '@/lib/catalog/api';
import type { CatalogFilters, ProductCard, ProductFilter, ProductPage, ProductSort } from '@/lib/catalog/types';
import { useRemote } from '@/lib/catalog/useRemote';

const PAGE_SIZE = 24;
const VISIBLE_CATEGORY_COUNT = 9;
const SEARCH_DEBOUNCE_MS = 300;
const MOVE_MS = 420;
const ENTER_MS = 380;
const EXIT_MS = 220;
const ENTER_STAGGER_MS = 30;
const ENTER_STAGGER_MAX_MS = 240;
const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
const NO_CARDS: ProductCard[] = [];

const SORT_OPTIONS: { value: ProductSort; label: string }[] = [
  { value: 'relevance', label: 'Best match' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'moq-asc', label: 'MOQ: low to high' },
];
const SKELETON_COUNT = 6;

const YEARS_OPTIONS = [
  { label: 'Any', years: 0 },
  { label: '1+ years', years: 1 },
  { label: '3+ years', years: 3 },
  { label: '5+ years', years: 5 },
];

interface Filters {
  query: string;
  categories: string[];
  subcategories: string[];
  incoterm: string;
  verifiedOnly: boolean;
  sampleOnly: boolean;
  documentsOnly: boolean;
  priceMin: string;
  priceMax: string;
  moqMin: string;
  moqMax: string;
  supplierTypes: string[];
  years: number;
  sort: ProductSort;
}

const NO_FILTERS: Filters = {
  query: '',
  categories: [],
  subcategories: [],
  incoterm: '',
  verifiedOnly: false,
  sampleOnly: false,
  documentsOnly: false,
  priceMin: '',
  priceMax: '',
  moqMin: '',
  moqMax: '',
  supplierTypes: [],
  years: 0,
  sort: 'relevance',
};

const toggle = <T,>(list: T[], value: T): T[] =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

const amount = (text: string): number | undefined => {
  const value = Number(text);
  return text.trim() !== '' && Number.isFinite(value) && value >= 0 ? value : undefined;
};

/** The API filter for the current sidebar state (empty fields are left out). */
function toApiFilter(filters: Filters): ProductFilter {
  const filter: ProductFilter = {};
  const search = filters.query.trim();
  if (search) filter.search = search;
  if (filters.categories.length) filter.categories = filters.categories;
  if (filters.subcategories.length) filter.subcategories = filters.subcategories;
  if (filters.incoterm) filter.incoterm = filters.incoterm;
  if (filters.verifiedOnly) filter.verifiedOnly = true;
  if (filters.sampleOnly) filter.sampleOnly = true;
  if (filters.documentsOnly) filter.documentsOnly = true;
  const ranges = { priceMin: filters.priceMin, priceMax: filters.priceMax, moqMin: filters.moqMin, moqMax: filters.moqMax };
  for (const [key, text] of Object.entries(ranges)) {
    const value = amount(text);
    if (value !== undefined) filter[key as 'priceMin' | 'priceMax' | 'moqMin' | 'moqMax'] = value;
  }
  if (filters.supplierTypes.length) filter.supplierTypes = filters.supplierTypes;
  if (filters.years > 0) filter.minYears = filters.years;
  if (filters.sort !== 'relevance') filter.sort = filters.sort;
  return filter;
}

/** Text typed in the sidebar reaches the API only after the user pauses. */
function useDebounced<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

interface CardBox {
  left: number;
  top: number;
  width: number;
  height: number;
  /** A copy of the card, kept so it can fade out after the real one has left the list. */
  node: HTMLElement;
}

/**
 * Animates the result grid when the list changes: cards that stay slide to their new position, cards that
 * leave fade out where they were (as a copy in the ghost layer), and new cards slide up into place. The grid
 * itself never jumps. Positions are measured against the wrapper, so scrolling does not matter.
 */
function useFlip<T extends HTMLElement>(dependency: unknown) {
  const wrapperRef = useRef<T>(null);
  const previous = useRef(new Map<string, CardBox>());

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const origin = wrapper.getBoundingClientRect();
    const next = new Map<string, CardBox>();
    let entering = 0;
    wrapper.querySelectorAll<HTMLElement>('[data-flip]').forEach((card) => {
      const key = card.dataset.flip ?? '';
      const rect = card.getBoundingClientRect();
      const box = { left: rect.left - origin.left, top: rect.top - origin.top, width: rect.width, height: rect.height };
      next.set(key, { ...box, node: card.cloneNode(true) as HTMLElement });
      if (reduce || previous.current.size === 0) return;
      const before = previous.current.get(key);
      if (before) {
        const dx = before.left - box.left;
        const dy = before.top - box.top;
        if (dx || dy) {
          card.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: MOVE_MS, easing: EASE_OUT });
        }
      } else {
        const delay = Math.min(entering * ENTER_STAGGER_MS, ENTER_STAGGER_MAX_MS);
        entering += 1;
        card.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], {
          duration: ENTER_MS,
          delay,
          easing: EASE_OUT,
          fill: 'backwards',
        });
      }
    });

    const ghosts = wrapper.querySelector<HTMLElement>('[data-ghosts]');
    if (ghosts && !reduce) {
      previous.current.forEach((old, key) => {
        if (next.has(key)) return;
        const ghost = old.node;
        ghost.removeAttribute('data-flip');
        ghost.setAttribute('aria-hidden', 'true');
        ghost.setAttribute('tabindex', '-1');
        Object.assign(ghost.style, {
          position: 'absolute',
          left: `${old.left}px`,
          top: `${old.top}px`,
          width: `${old.width}px`,
          height: `${old.height}px`,
          margin: '0',
        });
        ghosts.appendChild(ghost);
        const exit = ghost.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.96)' }], {
          duration: EXIT_MS,
          easing: 'ease-out',
          fill: 'forwards',
        });
        exit.onfinish = () => ghost.remove();
        // Animations pause in a background tab; the copy must still go away.
        window.setTimeout(() => ghost.remove(), EXIT_MS + 200);
      });
    }
    previous.current = next;
  }, [dependency]);

  return wrapperRef;
}

const unslug = (slug: string): string => slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

export function CatalogBody() {
  // useSearchParams needs a Suspense boundary so the rest of the page can be prerendered.
  return (
    <Suspense fallback={null}>
      <CatalogView />
    </Suspense>
  );
}

function CatalogView() {
  const params = useSearchParams();
  const categoryParam = params.get('category');
  const subParam = params.get('sub');
  const searchParam = params.get('q');
  const verifiedParam = params.get('verified') === '1';

  const [filters, setFilters] = useState<Filters>(() => ({
    ...NO_FILTERS,
    query: searchParam ?? '',
    categories: categoryParam ? [categoryParam] : [],
    subcategories: subParam ? [subParam] : [],
    verifiedOnly: verifiedParam,
  }));
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [more, setMore] = useState<{ key: string; items: ProductCard[] }>({ key: '', items: [] });
  const [loadingMore, setLoadingMore] = useState(false);
  const [moreError, setMoreError] = useState<string | null>(null);

  const update = (patch: Partial<Filters>) => setFilters((current) => ({ ...current, ...patch }));

  // The header menus link here with ?category= (and ?sub=); follow them when the page is already open.
  const firstParams = useRef(true);
  useEffect(() => {
    if (firstParams.current) {
      firstParams.current = false;
      return;
    }
    setFilters((current) => ({
      ...current,
      categories: categoryParam ? [categoryParam] : [],
      subcategories: subParam ? [subParam] : [],
      verifiedOnly: verifiedParam,
      query: searchParam ?? current.query,
    }));
  }, [categoryParam, subParam, searchParam, verifiedParam]);

  const applied = useDebounced(filters, SEARCH_DEBOUNCE_MS);
  const apiFilter = useMemo(() => toApiFilter(applied), [applied]);
  const key = JSON.stringify(apiFilter);

  const facets = useRemote<CatalogFilters>('filters', (signal) => fetchCatalogFilters(signal));
  const page = useRemote<ProductPage>(key, (signal) => fetchProducts({ ...apiFilter, limit: PAGE_SIZE }, signal));

  const firstPage = page.data;
  const extra = more.key === key ? more.items : NO_CARDS;
  const items = useMemo(() => (firstPage ? [...firstPage.items, ...extra] : []), [firstPage, extra]);
  const total = firstPage?.total ?? 0;
  const gridRef = useFlip<HTMLDivElement>(items);

  const loadMore = async () => {
    setLoadingMore(true);
    setMoreError(null);
    try {
      const next = await fetchProducts({ ...apiFilter, limit: PAGE_SIZE, offset: items.length });
      setMore({ key, items: [...extra, ...next.items] });
    } catch (cause) {
      setMoreError(cause instanceof Error ? cause.message : 'Could not load more products.');
    } finally {
      setLoadingMore(false);
    }
  };

  const categories = facets.data?.categories ?? [];
  const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? unslug(slug);
  const categoryList = showAllCategories ? categories : categories.slice(0, VISIBLE_CATEGORY_COUNT);
  const hiddenCategories = Math.max(0, categories.length - VISIBLE_CATEGORY_COUNT);
  const incotermName = (code: string) => facets.data?.incoterms.find((i) => i.code === code)?.name.split(' · ')[0] ?? code;
  const activeChips = [
    ...filters.categories.map((value) => ({ key: `c-${value}`, label: categoryName(value), clear: () => update({ categories: filters.categories.filter((item) => item !== value) }) })),
    ...filters.subcategories.map((value) => ({ key: `s-${value}`, label: unslug(value), clear: () => update({ subcategories: filters.subcategories.filter((item) => item !== value) }) })),
    ...(filters.incoterm ? [{ key: 'incoterm', label: incotermName(filters.incoterm), clear: () => update({ incoterm: '' }) }] : []),
    ...(filters.verifiedOnly ? [{ key: 'verified', label: 'Verified only', clear: () => update({ verifiedOnly: false }) }] : []),
    ...(filters.sampleOnly ? [{ key: 'sample', label: 'Sample available', clear: () => update({ sampleOnly: false }) }] : []),
    ...(filters.documentsOnly ? [{ key: 'documents', label: 'Documents on file', clear: () => update({ documentsOnly: false }) }] : []),
    ...filters.supplierTypes.map((value) => ({ key: `t-${value}`, label: value, clear: () => update({ supplierTypes: filters.supplierTypes.filter((item) => item !== value) }) })),
  ];

  return (
    <>
      <div className="mesh-hero page-band" style={{ padding: '32px 0 24px' }}>
        <div className="mesh">
          <i />
          <i />
          <i />
        </div>
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', flexWrap: 'wrap' }}>
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="sa-crumb">
                <li><a href="/">Home</a></li>
                <li aria-current="page">Catalog</li>
              </ol>
            </nav>
            <h1 style={{ fontSize: '34px', marginTop: '8px' }}>Catalog</h1>
            <p className="sa-muted" style={{ margin: '8px 0 0', font: '400 16px/24px var(--font-sans)' }}>
              {facets.data
                ? `${formatNumber(facets.data.totalProducts)} products from verified exporters across ${categories.length} categories.`
                : 'Products from verified exporters.'}
            </p>
          </div>
          <a className="sa-btn" href="/rfqs/new">
            <Icon name="plus" size={20} />
            Post an RFQ
          </a>
        </div>
      </div>
      <div className="chip-scroll wrap" style={{ padding: '16px 24px' }}>
        {categories.map((category) => (
          <button
            key={category.slug}
            type="button"
            className="sa-tag"
            aria-pressed={filters.categories.includes(category.slug)}
            onClick={() => update({ categories: toggle(filters.categories, category.slug), subcategories: [] })}
          >
            <Icon name={toIconName(category.icon)} size={20} />
            {category.name}
          </button>
        ))}
      </div>
      <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '32px', padding: '32px 0 80px' }}>
        <aside style={{ display: 'grid', gap: '20px', alignSelf: 'start', position: 'sticky', top: '24px' }}>
          <div className="sa-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <strong>Filters</strong>
              <button type="button" className="sa-btn sa-btn--text sa-btn--sm" onClick={() => setFilters((current) => ({ ...NO_FILTERS, sort: current.sort }))}>Clear all</button>
            </div>
            <div className="sa-field" style={{ marginBottom: '18px' }}>
              <label className="sa-label" htmlFor="catalog-search">Search</label>
              <div className="sa-inputwrap">
                <Icon name="search" size={20} />
                <input
                  id="catalog-search"
                  className="sa-input sa-input--icon"
                  placeholder="Search products or HS code"
                  value={filters.query}
                  onChange={(event) => update({ query: event.target.value })}
                />
              </div>
            </div>
            <div className="chk-list" style={{ display: 'grid', gap: '4px', marginBottom: '6px' }}>
              <strong style={{ font: '600 14px/20px var(--font-sans)', marginBottom: '6px' }}>Category</strong>
              {categoryList.map((category) => (
                <label key={category.slug} className="sa-check">
                  <input type="checkbox" checked={filters.categories.includes(category.slug)} onChange={() => update({ categories: toggle(filters.categories, category.slug), subcategories: [] })} />
                  <span className="sa-check__box"><Icon name="check" size={20} /></span>
                  {category.name}
                  <span className="sa-muted sa-mono" style={{ marginLeft: 'auto' }}>{category.productCount}</span>
                </label>
              ))}
            </div>
            {hiddenCategories > 0 && (
              <button type="button" className="sa-btn sa-btn--text sa-btn--sm" style={{ paddingLeft: 0, marginBottom: '16px' }} onClick={() => setShowAllCategories((open) => !open)}>
                {showAllCategories ? 'Show fewer categories' : `+${hiddenCategories} more categories`}
                <Icon name="chevron-down-duo" size={20} />
              </button>
            )}
            <div style={{ borderTop: '1px solid var(--grey-100)', margin: '0 0 16px' }} />
            <div className="chk-list" style={{ display: 'grid', gap: '4px', marginBottom: '16px' }}>
              <strong style={{ font: '600 14px/20px var(--font-sans)', marginBottom: '6px' }}>Incoterm</strong>
              <label className="sa-radio">
                <input type="radio" name="inc" checked={filters.incoterm === ''} onChange={() => update({ incoterm: '' })} />
                <span className="sa-radio__dot" />
                Any incoterm
              </label>
              {(facets.data?.incoterms ?? []).map((term) => (
                <label key={term.code} className="sa-radio">
                  <input type="radio" name="inc" checked={filters.incoterm === term.code} onChange={() => update({ incoterm: term.code })} />
                  <span className="sa-radio__dot" />
                  {term.name}
                  <span className="sa-muted sa-mono" style={{ marginLeft: 'auto' }}>{term.productCount}</span>
                </label>
              ))}
            </div>
            <div style={{ borderTop: '1px solid var(--grey-100)', margin: '0 0 16px' }} />
            <RangeField title="Price per unit (USD)" min={filters.priceMin} max={filters.priceMax} onMin={(value) => update({ priceMin: value })} onMax={(value) => update({ priceMax: value })} />
            <RangeField title="Minimum order quantity" min={filters.moqMin} max={filters.moqMax} onMin={(value) => update({ moqMin: value })} onMax={(value) => update({ moqMax: value })} />
            <div style={{ borderTop: '1px solid var(--grey-100)', margin: '0 0 16px' }} />
            <div className="chk-list" style={{ display: 'grid', gap: '4px', marginBottom: '16px' }}>
              <strong style={{ font: '600 14px/20px var(--font-sans)', marginBottom: '6px' }}>Supplier type</strong>
              {(facets.data?.supplierTypes ?? []).map((type) => (
                <label key={type.value} className="sa-check">
                  <input type="checkbox" checked={filters.supplierTypes.includes(type.value)} onChange={() => update({ supplierTypes: toggle(filters.supplierTypes, type.value) })} />
                  <span className="sa-check__box"><Icon name="check" size={20} /></span>
                  {type.value}
                  <span className="sa-muted sa-mono" style={{ marginLeft: 'auto' }}>{type.productCount}</span>
                </label>
              ))}
            </div>
            <div className="chk-list" style={{ display: 'grid', gap: '4px', marginBottom: '16px' }}>
              <strong style={{ font: '600 14px/20px var(--font-sans)', marginBottom: '6px' }}>Years in business</strong>
              {YEARS_OPTIONS.map((option) => (
                <label key={option.label} className="sa-radio">
                  <input type="radio" name="yrs" checked={filters.years === option.years} onChange={() => update({ years: option.years })} />
                  <span className="sa-radio__dot" />
                  {option.label}
                </label>
              ))}
            </div>
            <div style={{ display: 'grid', gap: '10px' }}>
              <strong style={{ font: '600 14px/20px var(--font-sans)' }}>Trust &amp; samples</strong>
              <label className="sa-switch">
                <input type="checkbox" role="switch" checked={filters.verifiedOnly} onChange={(event) => update({ verifiedOnly: event.target.checked })} />
                <span className="sa-switch__track" />
                Verified exporters only
              </label>
              <label className="sa-switch">
                <input type="checkbox" role="switch" checked={filters.sampleOnly} onChange={(event) => update({ sampleOnly: event.target.checked })} />
                <span className="sa-switch__track" />
                Sample available
              </label>
              <label className="sa-switch">
                <input type="checkbox" role="switch" checked={filters.documentsOnly} onChange={(event) => update({ documentsOnly: event.target.checked })} />
                <span className="sa-switch__track" />
                Trade documents on file
              </label>
            </div>
          </div>
          <div className="sa-card" style={{ background: 'var(--action-soft)', borderColor: 'var(--primary-200)' }}>
            <strong style={{ font: '600 15px/22px var(--font-sans)' }}>Can&rsquo;t find it?</strong>
            <p className="sa-muted" style={{ margin: '6px 0 14px', font: '400 14px/20px var(--font-sans)' }}>
              Post an RFQ and let verified exporters come to you.
            </p>
            <a className="sa-btn sa-btn--sm" href="/rfqs/new">Post an RFQ</a>
          </div>
        </aside>
        <section aria-label="Results" aria-busy={page.loading} style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {activeChips.map((chip) => (
                <button key={chip.key} type="button" className="sa-chip" aria-pressed="true" onClick={chip.clear}>
                  <Icon name="check" size={20} />
                  {chip.label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <span className="sa-muted" role="status" style={{ font: '400 14px/20px var(--font-sans)' }}>
                {firstPage ? `${formatNumber(total)} ${total === 1 ? 'result' : 'results'}` : page.loading ? 'Loading…' : ''}
              </span>
              <Combobox
                label="Sort by"
                className="w-[200px] [&>label]:sr-only"
                options={SORT_OPTIONS}
                defaultValue="relevance"
                onChange={(value) => update({ sort: value as ProductSort })}
              />
            </div>
          </div>
          {page.error && !firstPage ? (
            <div className="sa-card" role="alert" style={{ textAlign: 'center' }}>
              <strong>The catalog could not be loaded.</strong>
              <p className="sa-muted" style={{ margin: '6px 0 12px' }}>{page.error}</p>
              <button type="button" className="sa-btn sa-btn--outline sa-btn--sm" onClick={page.reload}>Try again</button>
            </div>
          ) : !firstPage ? (
            <div className="grid-3 bento-filter" aria-hidden="true">
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <div key={index} className="sa-card sa-card--flush pc" style={{ minHeight: '280px', opacity: 0.5 }} />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="sa-card" style={{ textAlign: 'center' }}>
              <strong>No products match these filters.</strong>
              <p className="sa-muted" style={{ margin: '6px 0 12px' }}>Clear a filter or search for something else.</p>
              <button type="button" className="sa-btn sa-btn--outline sa-btn--sm" onClick={() => setFilters((current) => ({ ...NO_FILTERS, sort: current.sort }))}>Clear all filters</button>
            </div>
          ) : (
            <>
              <div ref={gridRef} style={{ position: 'relative' }}>
                <div className="grid-3 bento-filter">
                  {items.map((product) => (
                    <ProductCardView key={product.slug} product={product} flip />
                  ))}
                </div>
                <div data-ghosts aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
              </div>
              {items.length < total && (
                <div style={{ display: 'grid', justifyItems: 'center', gap: '8px', marginTop: '28px' }}>
                  <button type="button" className="sa-btn sa-btn--outline" disabled={loadingMore} onClick={loadMore}>
                    {loadingMore ? 'Loading…' : `Show more (${formatNumber(total - items.length)} left)`}
                  </button>
                  {moreError && <span role="alert" className="sa-muted">{moreError}</span>}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}

function RangeField({
  title,
  min,
  max,
  onMin,
  onMax,
}: {
  title: string;
  min: string;
  max: string;
  onMin: (value: string) => void;
  onMax: (value: string) => void;
}) {
  return (
    <div style={{ display: 'grid', gap: '8px', marginBottom: '16px' }}>
      <strong style={{ font: '600 14px/20px var(--font-sans)', marginBottom: '2px' }}>{title}</strong>
      <div className="range-row">
        <input className="sa-input" inputMode="decimal" placeholder="Min" aria-label={`${title}, minimum`} value={min} onChange={(event) => onMin(event.target.value)} />
        <span className="sa-muted">&ndash;</span>
        <input className="sa-input" inputMode="decimal" placeholder="Max" aria-label={`${title}, maximum`} value={max} onChange={(event) => onMax(event.target.value)} />
      </div>
    </div>
  );
}
