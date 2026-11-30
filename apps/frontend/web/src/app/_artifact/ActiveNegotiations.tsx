'use client';

import { EmptyFeature } from './EmptyFeature';

export default function ActiveNegotiations() {
  return (
    <EmptyFeature
      surface="app"
      title="Negotiations"
      description="Your open offers and counter-offers with exporters and importers."
      icon="msg"
      emptyTitle="No negotiations yet"
      emptyText="A negotiation starts when you send or receive a quotation on an RFQ."
      action={{ href: '/rfqs/new', label: 'Post an RFQ' }}
    />
  );
}
