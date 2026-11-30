'use client';

import { EmptyFeature } from './EmptyFeature';

export default function CompareSuppliers() {
  return (
    <EmptyFeature
      title="Compare suppliers"
      description="Put quotations side by side on the same Incoterms rule and place."
      icon="dollar"
      emptyTitle="Nothing to compare yet"
      emptyText="Once exporters quote on your RFQ you can compare their prices, terms and documents here."
      action={{ href: '/rfqs/new', label: 'Post an RFQ' }}
    />
  );
}
