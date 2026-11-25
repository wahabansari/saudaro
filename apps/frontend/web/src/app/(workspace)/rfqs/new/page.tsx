'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { addRfq } from '@/lib/marketplace/store';
import { INCOTERMS, UNITS, type Incoterm, type Unit } from '@/lib/marketplace/types';

const HS_CODE_PATTERN = /^\d{4}(\.\d{2}){0,2}$/;
const todayIso = () => new Date().toISOString().slice(0, 10);

const rfqSchema = z.object({
  product: z.string().trim().min(3, 'Describe the product (at least 3 characters)'),
  hsCode: z.string().trim().regex(HS_CODE_PATTERN, 'Use an HS code such as 1006.30'),
  quantity: z.string().refine((value) => Number(value) > 0, 'Quantity must be greater than zero'),
  unit: z.enum(UNITS),
  incoterm: z.enum(INCOTERMS),
  port: z.string().trim().min(2, 'Enter the destination port'),
  deadline: z
    .string()
    .min(1, 'Choose a closing date')
    .refine((value) => value >= todayIso(), 'The closing date cannot be in the past'),
  notes: z.string().trim().max(500, 'Keep notes under 500 characters'),
});

type RfqFormData = z.infer<typeof rfqSchema>;

export default function NewRfqPage() {
  const router = useRouter();
  const form = useForm<RfqFormData>({
    resolver: zodResolver(rfqSchema),
    defaultValues: {
      product: '',
      hsCode: '',
      quantity: '',
      unit: 'MT',
      incoterm: 'CIF',
      port: '',
      deadline: '',
      notes: '',
    },
  });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = (data: RfqFormData) => {
    const rfq = addRfq({ ...data, quantity: Number(data.quantity) });
    router.push(`/rfqs/${rfq.id}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="New RFQ" description="Describe what you want to buy. Sellers will send quotations against it." />
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex max-w-3xl flex-col gap-6">
        <Card className="flex flex-col gap-4">
          <Input
            label="Product"
            placeholder="Basmati rice 1121 Steam, 25 kg PP bags"
            error={errors.product?.message}
            {...form.register('product')}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="HS code" placeholder="1006.30" error={errors.hsCode?.message} {...form.register('hsCode')} />
            <Input label="Destination port" error={errors.port?.message} {...form.register('port')} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Input
              label="Quantity"
              inputMode="decimal"
              error={errors.quantity?.message}
              {...form.register('quantity')}
            />
            <Select
              label="Unit"
              options={[...UNITS]}
              value={form.watch('unit')}
              onValueChange={(value) => form.setValue('unit', value as Unit)}
            />
            <Select
              label="Incoterm"
              options={[...INCOTERMS]}
              value={form.watch('incoterm')}
              onValueChange={(value) => form.setValue('incoterm', value as Incoterm)}
            />
          </div>
          <Input label="Closing date" type="date" error={errors.deadline?.message} {...form.register('deadline')} />
          <Textarea
            label="Notes"
            hint="Specifications, packaging and certificates required"
            error={errors.notes?.message}
            {...form.register('notes')}
          />
        </Card>
        <div className="flex flex-wrap gap-3">
          <Button type="submit" loading={isSubmitting}>
            Publish RFQ
          </Button>
          <Button variant="secondary" href="/rfqs">
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
