'use client';

import { EmptyFeature } from './EmptyFeature';
import { useMarketplace } from '@/lib/marketplace/store';
import { shortDate } from '@/lib/marketplace/format';

export default function RFQs() {
  const rfqs = useMarketplace((state) => state.rfqs);
  return (
    <EmptyFeature
      surface="app"
      title="RFQs"
      description="Requests for quotation you posted, and the quotations they receive."
      icon="list"
      emptyTitle="You have not posted an RFQ yet"
      emptyText="Describe what you want to buy and exporters will send quotations."
      action={{ href: '/rfqs/new', label: 'Post an RFQ' }}
    >
      {rfqs.length > 0 ? (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '12px' }}>
          {rfqs.map((rfq) => (
            <li key={rfq.id}>
              <a className="sa-card sa-card--link" href={'/rfqs/' + rfq.id} style={{ display: 'grid', gap: '4px', textDecoration: 'none' }}>
                <span className="sa-mono sa-muted">{rfq.ref}</span>
                <strong>{rfq.product}</strong>
                <span className="sa-muted">{rfq.quantity} {rfq.unit} · {rfq.incoterm} {rfq.port} · {shortDate(rfq.createdAt)}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : undefined}
    </EmptyFeature>
  );
}
