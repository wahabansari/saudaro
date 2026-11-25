'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { use, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';
import { QuotationCard } from '@/components/ui/QuotationCard';
import { RfqCard } from '@/components/ui/RfqCard';
import { Select } from '@/components/ui/Select';
import {
  QUOTATION_STATUS_LABEL,
  RFQ_STATUS_LABEL,
  initialsOf,
  money,
  shortDate,
} from '@/lib/marketplace/format';
import { submitQuotation, useMarketplace } from '@/lib/marketplace/store';
import { CURRENCIES, INCOTERMS, type Currency, type Incoterm, type Rfq } from '@/lib/marketplace/types';

const QUOTABLE_STATUSES = ['open', 'quoted', 'negotiating'];

export default function RfqDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const rfq = useMarketplace((state) => state.rfqs.find((item) => item.id === id));
  const allQuotations = useMarketplace((state) => state.quotations);
  const quotations = useMemo(() => allQuotations.filter((item) => item.rfqId === id), [allQuotations, id]);

  if (!rfq) notFound();

  const canQuote = !rfq.mine && QUOTABLE_STATUSES.includes(rfq.status);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title={rfq.product} description={`${rfq.ref} · ${rfq.mine ? 'Your RFQ' : rfq.buyer}`} />
      <RfqCard
        reference={rfq.ref}
        title={rfq.product}
        buyer={rfq.buyer}
        status={RFQ_STATUS_LABEL[rfq.status]}
        quantity={`${rfq.quantity.toLocaleString('en-US')} ${rfq.unit}`}
        incoterm={rfq.incoterm}
        deadline={shortDate(rfq.deadline)}
        closes={`Posted ${shortDate(rfq.createdAt)}`}
        quotations={quotations.length}
      />
      {rfq.notes && (
        <Alert tone="info" title="Buyer notes">
          {rfq.notes}
        </Alert>
      )}
      <section aria-labelledby="quotations-heading" className="flex flex-col gap-4">
        <h2 id="quotations-heading" className="text-h4">
          Quotations ({quotations.length})
        </h2>
        {quotations.length === 0 ? (
          <EmptyState
            icon="receipt"
            title="No quotations yet"
            description={rfq.mine ? 'Sellers will send quotations here once they respond.' : 'Be the first to quote on this RFQ.'}
          />
        ) : (
          <ul className="grid gap-4 lg:grid-cols-2">
            {quotations.map((quotation) => (
              <li key={quotation.id}>
                <Link href={`/quotations/${quotation.id}`} className="block">
                  <QuotationCard
                    reference={rfq.ref}
                    initials={initialsOf(quotation.company)}
                    company={quotation.company}
                    status={QUOTATION_STATUS_LABEL[quotation.status]}
                    currency={quotation.currency}
                    price={quotation.price.toLocaleString('en-US')}
                    unit={quotation.unit}
                    totalLabel="Total value"
                    total={money(quotation.price * rfq.quantity, quotation.currency)}
                    terms={[
                      ['Incoterm', quotation.incoterm],
                      ['Lead time', `${quotation.leadDays} days`],
                    ]}
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      {canQuote && <QuoteForm rfq={rfq} />}
    </div>
  );
}

const quoteSchema = z.object({
  price: z.string().refine((value) => Number(value) > 0, 'Price must be greater than zero'),
  currency: z.enum(CURRENCIES),
  incoterm: z.enum(INCOTERMS),
  leadDays: z
    .string()
    .refine((value) => Number.isInteger(Number(value)) && Number(value) > 0, 'Lead time must be whole days'),
});

type QuoteFormData = z.infer<typeof quoteSchema>;

function QuoteForm({ rfq }: { rfq: Rfq }) {
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { price: '', currency: 'USD', incoterm: rfq.incoterm, leadDays: '' },
  });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = (data: QuoteFormData) => {
    setError(null);
    setSubmitted(false);
    try {
      submitQuotation(rfq.id, {
        price: Number(data.price),
        currency: data.currency as Currency,
        unit: rfq.unit,
        incoterm: data.incoterm as Incoterm,
        leadDays: Number(data.leadDays),
      });
      form.reset({ ...form.getValues(), price: '', leadDays: '' });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit the quotation. Please try again.');
    }
  };

  return (
    <Card className="flex flex-col gap-4">
      <h2 className="text-h4">Submit a quotation</h2>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Input label={`Price per ${rfq.unit}`} inputMode="decimal" error={errors.price?.message} {...form.register('price')} />
          <Select
            label="Currency"
            options={[...CURRENCIES]}
            value={form.watch('currency')}
            onValueChange={(value) => form.setValue('currency', value as Currency)}
          />
          <Select
            label="Incoterm"
            options={[...INCOTERMS]}
            value={form.watch('incoterm')}
            onValueChange={(value) => form.setValue('incoterm', value as Incoterm)}
          />
          <Input label="Lead time (days)" inputMode="numeric" error={errors.leadDays?.message} {...form.register('leadDays')} />
        </div>
        {error && (
          <Alert tone="danger" title="Quotation not sent">
            {error}
          </Alert>
        )}
        {submitted && (
          <Alert tone="success" title="Quotation sent">
            The buyer can now review and negotiate your offer.
          </Alert>
        )}
        <div>
          <Button type="submit" loading={isSubmitting}>
            Send quotation
          </Button>
        </div>
      </form>
    </Card>
  );
}
