'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Icon } from '@/icons';
import { Combobox } from '@/components/ui/Combobox';
import { VerificationBadge, exporterHref } from '@/components/catalog/ProductCardView';
import { fetchExporters } from '@/lib/catalog/api';
import type { ExporterCard, ExporterPage, ExporterSort } from '@/lib/catalog/types';
import { useRemote } from '@/lib/catalog/useRemote';

const PAGE_SIZE = 24;
const SEARCH_DEBOUNCE_MS = 300;
const NO_CARDS: ExporterCard[] = [];

const SORTS: { value: ExporterSort; label: string }[] = [
  { value: 'best', label: 'Sort: Best document readiness' },
  { value: 'top-rated', label: 'Sort: Top rated' },
  { value: 'fastest', label: 'Sort: Fastest reply' },
  { value: 'newest', label: 'Sort: Newest' },
];

const isSort = (value: string | null): value is ExporterSort => SORTS.some((sort) => sort.value === value);

const initialsOf = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

function useDebounced<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

function ExporterCardView({ exporter }: { exporter: ExporterCard }) {
  return (
    <a href={exporterHref(exporter.slug)} className="sx-card flat pg-card" style={{ textDecoration: 'none', gap: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span className="sa-avatar sa-avatar--sq" style={{ width: '48px', height: '48px', fontSize: '15px' }}>{initialsOf(exporter.name)}</span>
        <VerificationBadge levels={exporter.verifiedLevels} />
      </div>
      <div>
        <h3 className="bc-title" style={{ margin: '6px 0 2px' }}>{exporter.name}</h3>
        <span className="ic-row sa-muted" style={{ font: '400 14px/20px var(--font-sans)' }}>
          <Icon name="pin" size={20} />
          {[exporter.city, exporter.region].filter(Boolean).join(', ')}
        </span>
      </div>
      <div className="pg-pill-row">
        {exporter.focus.map((tag) => (
          <span key={tag} className="sa-badge sa-badge--outline">{tag}</span>
        ))}
      </div>
      <div className="sa-muted" style={{ font: '400 13px/20px var(--font-sans)' }}>{exporter.certifications.join(' · ')}</div>
      <div style={{ display: 'flex', gap: '18px', borderTop: '1px solid var(--grey-100)', paddingTop: '12px', font: '500 13px/18px var(--font-sans)' }}>
        <span className="ic-row">
          <Icon name="star" size={20} />
          {exporter.rating.toFixed(1)}
        </span>
        <span className="ic-row">
          <Icon name="clock" size={20} />
          {`≤ ${exporter.responseHours} hr reply`}
        </span>
      </div>
    </a>
  );
}

/** The verified-exporter figure of the page header, from the same API as the directory. */
export function VerifiedExporterStat() {
  const { data } = useRemote<ExporterPage>('stat', (signal) => fetchExporters({ limit: 1 }, signal));
  return (
    <div className="pg-stat">
      <b>{data ? data.verifiedTotal.toLocaleString('en-US') : '–'}</b>
      <span>Verified exporters</span>
    </div>
  );
}

/** Search, region filter, sort and the exporter cards. Reads ?region= and ?sort= (the header and region cards link there). */
export function ExportersDirectory() {
  return (
    <Suspense fallback={null}>
      <Directory />
    </Suspense>
  );
}

function Directory() {
  const params = useSearchParams();
  const regionParam = params.get('region') ?? '';
  const sortParam = params.get('sort');

  const [query, setQuery] = useState(params.get('q') ?? '');
  const [region, setRegion] = useState(regionParam);
  const [sort, setSort] = useState<ExporterSort>(isSort(sortParam) ? sortParam : 'best');
  const [more, setMore] = useState<{ key: string; items: ExporterCard[] }>({ key: '', items: [] });
  const [loadingMore, setLoadingMore] = useState(false);
  const [moreError, setMoreError] = useState<string | null>(null);

  // Links such as /exporters?region=Sindh change the filter even when the page is already open.
  const firstParams = useRef(true);
  useEffect(() => {
    if (firstParams.current) {
      firstParams.current = false;
      return;
    }
    setRegion(regionParam);
    if (isSort(sortParam)) setSort(sortParam);
  }, [regionParam, sortParam]);

  const search = useDebounced(query.trim(), SEARCH_DEBOUNCE_MS);
  const filter = { ...(search ? { search } : {}), ...(region ? { region } : {}), sort };
  const key = JSON.stringify(filter);
  const page = useRemote<ExporterPage>(key, (signal) => fetchExporters({ ...filter, limit: PAGE_SIZE }, signal));

  const first = page.data;
  const extra = more.key === key ? more.items : NO_CARDS;
  const items = first ? [...first.items, ...extra] : NO_CARDS;
  const total = first?.total ?? 0;

  const loadMore = async () => {
    setLoadingMore(true);
    setMoreError(null);
    try {
      const next = await fetchExporters({ ...filter, limit: PAGE_SIZE, offset: items.length });
      setMore({ key, items: [...extra, ...next.items] });
    } catch (cause) {
      setMoreError(cause instanceof Error ? cause.message : 'Could not load more exporters.');
    } finally {
      setLoadingMore(false);
    }
  };

  const regions = first?.regions ?? [];
  return (
    <div id="directory" className="wrap">
      <div className="pg-row" style={{ marginBottom: '10px', gap: '12px' }}>
        <div className="sa-inputwrap" style={{ flex: 1, minWidth: '260px' }}>
          <Icon name="search" size={20} />
          <input
            className="sa-input sa-input--icon"
            placeholder="Search exporters, products or certifications"
            aria-label="Search exporters"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="pg-pill-row">
          <button type="button" className="sa-tag" aria-pressed={region === ''} onClick={() => setRegion('')}>All regions</button>
          {regions.map((item) => (
            <button key={item.name} type="button" className="sa-tag" aria-pressed={region === item.name} onClick={() => setRegion(item.name)}>
              {item.name}
            </button>
          ))}
        </div>
        <div style={{ minWidth: '240px' }}>
          <Combobox
            key={sort}
            label="Sort exporters"
            className="w-[260px] [&>label]:sr-only"
            options={SORTS}
            defaultValue={sort}
            onChange={(value) => setSort(value as ExporterSort)}
          />
        </div>
      </div>
      {page.error && !first ? (
        <div className="sa-card" role="alert" style={{ textAlign: 'center' }}>
          <strong>The directory could not be loaded.</strong>
          <p className="sa-muted" style={{ margin: '6px 0 12px' }}>{page.error}</p>
          <button type="button" className="sa-btn sa-btn--outline sa-btn--sm" onClick={page.reload}>Try again</button>
        </div>
      ) : !first ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '10px' }} aria-busy="true">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="sx-card flat pg-card" style={{ minHeight: '220px', opacity: 0.5 }} />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="sa-card" style={{ textAlign: 'center' }}>
          <strong>No exporters match these filters.</strong>
          <p className="sa-muted" style={{ margin: '6px 0 12px' }}>Clear the search or choose another region.</p>
          <button type="button" className="sa-btn sa-btn--outline sa-btn--sm" onClick={() => { setQuery(''); setRegion(''); }}>Clear filters</button>
        </div>
      ) : (
        <>
          <p className="sa-muted" role="status" style={{ font: '400 14px/20px var(--font-sans)', margin: '0 0 10px' }}>
            {`${total.toLocaleString('en-US')} ${total === 1 ? 'exporter' : 'exporters'}`}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '10px' }}>
            {items.map((exporter) => (
              <ExporterCardView key={exporter.slug} exporter={exporter} />
            ))}
          </div>
          {items.length < total && (
            <div style={{ display: 'grid', justifyItems: 'center', gap: '8px', marginTop: '24px' }}>
              <button type="button" className="sa-btn sa-btn--outline" disabled={loadingMore} onClick={loadMore}>
                {loadingMore ? 'Loading…' : 'Load more exporters'}
              </button>
              {moreError && <span role="alert" className="sa-muted">{moreError}</span>}
            </div>
          )}
        </>
      )}
    </div>
  );
}
