'use client';

import { EmptyFeature } from './EmptyFeature';

export default function TrendingRFQs() {
  return (
    <EmptyFeature
      title="Trending RFQs"
      description="Open requests from buyers that exporters are quoting on."
      icon="list"
      emptyTitle="No open RFQs yet"
      emptyText="When buyers post requests for quotation they appear here for exporters to answer."
      action={{ href: '/rfqs/new', label: 'Post an RFQ' }}
    />
  );
}
