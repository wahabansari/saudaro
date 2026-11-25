'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DataGrid, type ColumnDef } from '@/components/ui/DataGrid';
import { Input } from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';
import { Select } from '@/components/ui/Select';
import { money } from '@/lib/marketplace/format';
import { addProduct, toggleSaved, useMarketplace } from '@/lib/marketplace/store';
import {
  CURRENCIES,
  INCOTERMS,
  UNITS,
  type Currency,
  type Incoterm,
  type Product,
  type Unit,
} from '@/lib/marketplace/types';

const columns: ColumnDef<Product>[] = [
  { accessorKey: 'title', header: 'Product', size: 280, meta: { filter: 'text', sticky: 'left' } },
  { accessorKey: 'seller', header: 'Seller', size: 200, meta: { filter: 'text' } },
  {
    accessorKey: 'price',
    header: 'Price',
    size: 170,
    cell: (cell) => `${money(cell.row.original.price, cell.row.original.currency)} / ${cell.row.original.unit}`,
    meta: { filter: 'number', align: 'right' },
  },
  {
    accessorKey: 'moq',
    header: 'Minimum order',
    size: 150,
    cell: (cell) => `${cell.row.original.moq} ${cell.row.original.unit}`,
    meta: { filter: 'number', align: 'right' },
  },
  { accessorKey: 'incoterm', header: 'Incoterm', size: 120, meta: { filter: 'enum' } },
  { accessorKey: 'documents', header: 'Documents', size: 120, meta: { filter: 'number', align: 'right' } },
];

export default function ProductsPage() {
  const products = useMarketplace((state) => state.products);
  const [adding, setAdding] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Products"
        description="Products listed on SAUDARO. Save the ones you want to track."
        actions={
          <Button variant="secondary" onClick={() => setAdding((open) => !open)}>
            {adding ? 'Close form' : 'Add product'}
          </Button>
        }
      />
      {adding && <ProductForm onDone={() => setAdding(false)} />}
      <DataGrid
        title="Products"
        columns={columns}
        data={products}
        getRowId={(row) => row.id}
        searchPlaceholder="Search products"
        empty={{ title: 'No products yet', description: 'Add a product to list it in the catalog.' }}
        rowActions={(row) => [
          {
            label: row.saved ? 'Remove from saved' : 'Save product',
            icon: 'heart',
            onSelect: () => toggleSaved(row.id),
          },
        ]}
      />
    </div>
  );
}

const productSchema = z.object({
  title: z.string().trim().min(3, 'Enter the product name'),
  price: z.string().refine((value) => Number(value) > 0, 'Price must be greater than zero'),
  currency: z.enum(CURRENCIES),
  unit: z.enum(UNITS),
  moq: z
    .string()
    .refine((value) => Number.isInteger(Number(value)) && Number(value) > 0, 'Minimum order must be a whole number'),
  incoterm: z.enum(INCOTERMS),
});

type ProductFormData = z.infer<typeof productSchema>;

function ProductForm({ onDone }: { onDone: () => void }) {
  const companyName = useMarketplace((state) => state.profile.companyName);
  const form = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: { title: '', price: '', currency: 'USD', unit: 'MT', moq: '', incoterm: 'FOB' },
  });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = (data: ProductFormData) => {
    addProduct({
      title: data.title,
      seller: companyName,
      price: Number(data.price),
      currency: data.currency as Currency,
      unit: data.unit as Unit,
      moq: Number(data.moq),
      incoterm: data.incoterm as Incoterm,
    });
    onDone();
  };

  return (
    <Card className="flex flex-col gap-4">
      <h2 className="text-h4">New product</h2>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <Input label="Product name" error={errors.title?.message} {...form.register('title')} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Input label="Price" inputMode="decimal" error={errors.price?.message} {...form.register('price')} />
          <Select
            label="Currency"
            options={[...CURRENCIES]}
            value={form.watch('currency')}
            onValueChange={(value) => form.setValue('currency', value as Currency)}
          />
          <Select
            label="Unit"
            options={[...UNITS]}
            value={form.watch('unit')}
            onValueChange={(value) => form.setValue('unit', value as Unit)}
          />
          <Input label="Minimum order" inputMode="numeric" error={errors.moq?.message} {...form.register('moq')} />
          <Select
            label="Incoterm"
            options={[...INCOTERMS]}
            value={form.watch('incoterm')}
            onValueChange={(value) => form.setValue('incoterm', value as Incoterm)}
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="submit" loading={isSubmitting}>
            Save product
          </Button>
          <Button variant="secondary" onClick={onDone}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
