'use client';

import { EmptyFeature } from './EmptyFeature';

export default function Negotiation() {
  return (
    <EmptyFeature
      surface="app"
      title="Negotiation"
      description="Offers, counter-offers and messages for one quotation."
      icon="handshake"
      emptyTitle="No negotiation selected"
      emptyText="Open a quotation from your RFQs to negotiate its price and terms."
      action={{ href: '/rfqs', label: 'Go to my RFQs' }}
    />
  );
}
