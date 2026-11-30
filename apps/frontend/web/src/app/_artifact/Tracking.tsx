'use client';

import { EmptyFeature } from './EmptyFeature';

export default function Tracking() {
  return (
    <EmptyFeature
      surface="app"
      title="Tracking"
      description="Every confirmed deal, from production to customs clearance, in one place."
      icon="truck"
      emptyTitle="No shipments to track yet"
      emptyText="Shipments appear here once a quotation is accepted and becomes a deal."
      action={{ href: '/rfqs/new', label: 'Post an RFQ' }}
    />
  );
}
