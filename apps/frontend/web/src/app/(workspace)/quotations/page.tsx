'use client';

import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { Badge } from '@/components/ui/Badge';
import { DataGrid, type ColumnDef } from '@/components/ui/DataGrid';
import { PageHeader } from '@/components/ui/PageHeader';
import { QUOTATION_STATUS_LABEL, QUOTATION_STATUS_TONE, money } from '@/lib/marketplace/format';
import { useMarketplace } from '@/lib/marketplace/store';
import type { Quotation } from '@/lib/marketplace/types';

type QuotationRow = Quotation & {
  ref: string;
  product: string;
  direction: 'Buying' | 'Selling';
  total: number;
};

const columns: ColumnDef<QuotationRow>[] = [
  { accessorKey: 'ref', header: 'RFQ ref', size: 140, meta: { filter: 'text', sticky: 'left' } },
  { accessorKey: 'product', header: 'Product', size: 250, meta: { filter: 'text' } },
  { accessorKey: 'company', header: 'Counterparty', size: 200, meta: { filter: 'text' } },
  { accessorKey: 'direction', header: 'Side', size: 120, meta: { filter: 'enum' } },
  {
    accessorKey: 'price',
    header: 'Price',
    size: 150,
    cell: (cell) => `${money(cell.row.original.price, cell.row.original.currency)} / ${cell.row.original.unit}`,
    meta: { filter: 'number', align: 'right' },
  },
  {
    accessorKey: 'total',
    header: 'Total value',
    size: 160,
    cell: (cell) => money(cell.row.original.total, cell.row.original.currency),
    meta: { filter: 'number', align: 'right' },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    size: 150,
    cell: (cell) => (
      <Badge tone={QUOTATION_STATUS_TONE[cell.row.original.status]}>
        {QUOTATION_STATUS_LABEL[cell.row.original.status]}
      </Badge>
    ),
    meta: { filter: 'enum' },
  },
];

export default function QuotationsPage() {
  const router = useRouter();
  const rfqs = useMarketplace((state) => state.rfqs);
  const quotations = useMarketplace((state) => state.quotations);

  const rows = useMemo<QuotationRow[]>(() => {
    const rfqById = new Map(rfqs.map((rfq) => [rfq.id, rfq] as const));
    return quotations.flatMap((quotation) => {
      const rfq = rfqById.get(quotation.rfqId);
      if (!rfq || (!quotation.mine && !rfq.mine)) return [];
      return [
        {
          ...quotation,
          ref: rfq.ref,
          product: rfq.product,
          direction: quotation.mine ? 'Selling' : 'Buying',
          total: quotation.price * rfq.quantity,
        },
      ];
    });
  }, [rfqs, quotations]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Quotations" description="Offers you sent as a seller and offers you received on your RFQs." />
      <DataGrid
        title="Quotations"
        columns={columns}
        data={rows}
        getRowId={(row) => row.id}
        searchPlaceholder="Search quotations"
        empty={{ title: 'No quotations yet', description: 'Quotations on your RFQs and your own offers appear here.' }}
        rowActions={(row) => [
          { label: 'Open negotiation', icon: 'external', onSelect: () => router.push(`/quotations/${row.id}`) },
        ]}
      />
    </div>
  );
}
