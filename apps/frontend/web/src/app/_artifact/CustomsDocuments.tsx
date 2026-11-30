'use client';

import { EmptyFeature } from './EmptyFeature';

export default function CustomsDocuments() {
  return (
    <EmptyFeature
      surface="app"
      title="Customs documents"
      description="The documents each shipment needs to clear customs."
      icon="file"
      emptyTitle="No customs documents yet"
      emptyText="Documents for a shipment are prepared here once you have a confirmed deal."
      action={{ href: '/rfqs', label: 'Go to my RFQs' }}
    />
  );
}
