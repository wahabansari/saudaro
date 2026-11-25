'use client';

import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DataGrid, type ColumnDef } from '@/components/ui/DataGrid';
import { PageHeader } from '@/components/ui/PageHeader';
import { RFQ_STATUS_LABEL, RFQ_STATUS_TONE, shortDate } from '@/lib/marketplace/format';
import { useMarketplace } from '@/lib/marketplace/store';
import type { Rfq } from '@/lib/marketplace/types';

const columns: ColumnDef<Rfq>[] = [
  { accessorKey: 'ref', header: 'RFQ ref', size: 140, meta: { filter: 'text', sticky: 'left' } },
  { accessorKey: 'product', header: 'Product', size: 260, meta: { filter: 'text' } },
  { accessorKey: 'hsCode', header: 'HS code', size: 110, meta: { filter: 'text' } },
  {
    accessorKey: 'quantity',
    header: 'Quantity',
    size: 140,
    cell: (cell) => `${cell.row.original.quantity.toLocaleString('en-US')} ${cell.row.original.unit}`,
    meta: { filter: 'number', align: 'right' },
  },
  { accessorKey: 'incoterm', header: 'Incoterm', size: 120, meta: { filter: 'enum' } },
  { accessorKey: 'port', header: 'Destination port', size: 230, meta: { filter: 'enum' } },
  {
    accessorKey: 'status',
    header: 'Status',
    size: 150,
    cell: (cell) => (
      <Badge tone={RFQ_STATUS_TONE[cell.row.original.status]}>{RFQ_STATUS_LABEL[cell.row.original.status]}</Badge>
    ),
    meta: { filter: 'enum' },
  },
  {
    accessorKey: 'deadline',
    header: 'Deadline',
    size: 140,
    cell: (cell) => shortDate(cell.row.original.deadline),
    meta: { filter: 'date' },
  },
];

export default function RfqsPage() {
  const router = useRouter();
  const rfqs = useMarketplace((state) => state.rfqs);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="RFQs"
        description="Requests for quotation you published, and the buyer requests you can quote on."
        actions={<Button href="/rfqs/new">New RFQ</Button>}
      />
      <DataGrid
        title="RFQs"
        columns={columns}
        data={rfqs}
        getRowId={(row) => row.id}
        searchPlaceholder="Search RFQs"
        empty={{ title: 'No RFQs yet', description: 'Publish an RFQ to start receiving quotations.' }}
        rowActions={(row) => [
          { label: 'Open RFQ', icon: 'external', onSelect: () => router.push(`/rfqs/${row.id}`) },
        ]}
      />
    </div>
  );
}
