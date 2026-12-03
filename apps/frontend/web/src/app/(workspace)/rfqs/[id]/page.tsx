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
import { toast } from '@/components/ui/Toast';
import { Select } from '@/components/ui/Select';
import {
  QUOTATION_STATUS_LABEL,
  RFQ_STATUS_LABEL,
  initialsOf,
  money,
  shortDate,
} from '@/lib/marketplace/format';
import * as D from '@radix-ui/react-dialog';
import { formatBytes } from '@/lib/files/pdf-precheck';
import { downloadAttachment } from '@/lib/marketplace/attachments';
import { closeRfq, submitQuotation, useMarketplace } from '@/lib/marketplace/store';
import { CURRENCIES, INCOTERMS, type Currency, type Incoterm, type Quotation, type Rfq } from '@/lib/marketplace/types';

const QUOTABLE_STATUSES = ['open', 'quoted', 'negotiating'];

export default function RfqDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const rfq = useMarketplace((state) => state.rfqs.find((item) => item.id === id));
  const allQuotations = useMarketplace((state) => state.quotations);
  const quotations = useMemo(() => allQuotations.filter((item) => item.rfqId === id), [allQuotations, id]);

  if (!rfq) notFound();

  const canQuote = !rfq.mine && QUOTABLE_STATUSES.includes(rfq.status);
  const terms: [string, string][] = [
    ['Quantity', `${rfq.quantity.toLocaleString('en-US')} ${rfq.unit}`],
    ['Incoterms® rule', rfq.incoterm],
    ['Named place or port', rfq.port],
    ['HS code', rfq.hsCode],
    ['Closes on', shortDate(rfq.deadline)],
    ['Posted', shortDate(rfq.createdAt)],
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={rfq.product}
        description={`${rfq.ref} · ${rfq.mine ? 'Your RFQ' : rfq.buyer}`}
        actions={
          <>
            <span className={`sa-badge ${STATUS_TONE[rfq.status] ?? ''}`}>{RFQ_STATUS_LABEL[rfq.status]}</span>
            {rfq.mine && <CloseRfq rfq={rfq} />}
            {canQuote && <Button href="#send-quotation">Send a quotation</Button>}
          </>
        }
      />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-6">
          <Card className="flex flex-col gap-4">
            <h2 className="text-h4">Trade terms</h2>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
              {terms.map(([label, value]) => (
                <div key={label} className="min-w-0">
                  <dt className="text-sm text-grey-600">{label}</dt>
                  <dd className="truncate font-medium" title={value}>{value}</dd>
                </div>
              ))}
            </dl>
            {rfq.notes && (
              <div className="border-t border-grey-100 pt-4">
                <h3 className="text-sm font-semibold">Specification and notes</h3>
                <p className="mt-1 whitespace-pre-line text-grey-700">{rfq.notes}</p>
              </div>
            )}
          </Card>
          <RfqExtras rfq={rfq} />
          <QuotationList rfq={rfq} quotations={quotations} />
          {canQuote && <QuoteForm rfq={rfq} />}
        </div>
        <aside className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-24">
          <Card className="flex flex-col gap-3">
            <h2 className="text-h5">At a glance</h2>
            <ul className="flex flex-col gap-2 text-sm">
              <li className="flex justify-between gap-3"><span className="text-grey-600">Status</span><strong>{RFQ_STATUS_LABEL[rfq.status]}</strong></li>
              <li className="flex justify-between gap-3"><span className="text-grey-600">Quotations</span><strong>{quotations.length}</strong></li>
              <li className="flex justify-between gap-3"><span className="text-grey-600">Closes on</span><strong>{shortDate(rfq.deadline)}</strong></li>
              <li className="flex justify-between gap-3"><span className="text-grey-600">Buyer</span><strong className="truncate">{rfq.mine ? 'You' : rfq.buyer}</strong></li>
            </ul>
            {rfq.mine ? (
              <Button variant="secondary" href="/rfqs/manage">All my RFQs</Button>
            ) : (
              <Button variant="secondary" href="/rfqs">Browse open RFQs</Button>
            )}
          </Card>
          <div className="pg-note">
            <span>
              {rfq.mine
                ? 'Your company name and contact details stay private until you accept a quotation for negotiation.'
                : 'Quote on the terms the buyer asked for. Anything you change, say so in the negotiation.'}
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

const STATUS_TONE: Partial<Record<Rfq['status'], string>> = {
  open: 'sa-badge--success',
  quoted: 'sa-badge--info',
  negotiating: 'sa-badge--warning',
  awarded: 'sa-badge--success',
};

function QuotationList({ rfq, quotations }: { rfq: Rfq; quotations: Quotation[] }) {
  return (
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
  );
}

/** Everything the buyer filled in beyond the headline terms: details, required documents and attached files. */
function RfqExtras({ rfq }: { rfq: Rfq }) {
  const [failure, setFailure] = useState<string | null>(null);
  const details = rfq.details ?? [];
  const documents = rfq.requiredDocuments ?? [];
  const attachments = rfq.attachments ?? [];
  if (details.length === 0 && documents.length === 0 && attachments.length === 0 && !rfq.productSlug) return null;

  async function download(id: string, name: string) {
    setFailure(null);
    try {
      await downloadAttachment(id, name);
    } catch (cause) {
      setFailure(cause instanceof Error ? cause.message : 'The download failed.');
    }
  }

  return (
    <Card className="flex flex-col gap-5">
      {details.length > 0 && (
        <div>
          <h2 className="text-h4">Details</h2>
          <dl className="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {details.map((detail) => (
              <div key={detail.label}>
                <dt className="text-sm text-grey-600">{detail.label}</dt>
                <dd className="font-medium">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {documents.length > 0 && (
        <div>
          <h2 className="text-h4">Documents required</h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {documents.map((name) => (
              <li key={name} className="sa-badge sa-badge--outline">{name}</li>
            ))}
          </ul>
        </div>
      )}
      {attachments.length > 0 && (
        <div>
          <h2 className="text-h4">Attached files</h2>
          {failure && <Alert tone="danger" title="Download failed">{failure}</Alert>}
          <ul className="mt-2 flex flex-col gap-2">
            {attachments.map((file) => (
              <li key={file.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-grey-200 bg-white p-3">
                <span className="min-w-0 truncate">{`${file.name} · ${formatBytes(file.size)}`}</span>
                <Button size="sm" variant="secondary" onClick={() => download(file.id, file.name)}>Download</Button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {rfq.productSlug && (
        <div>
          <Button variant="secondary" href={`/catalog/${rfq.productSlug}`}>View the product this RFQ is about</Button>
        </div>
      )}
    </Card>
  );
}

/** The buyer can close their own RFQ; it stops taking quotations. Asks first, because it cannot be reopened. */
function CloseRfq({ rfq }: { rfq: Rfq }) {
  const [open, setOpen] = useState(false);
  if (rfq.status === 'awarded' || rfq.status === 'closed') return null;

  function confirm() {
    try {
      closeRfq(rfq.id);
      setOpen(false);
      toast({ tone: 'success', title: 'RFQ closed', text: `${rfq.ref} no longer takes quotations.` });
    } catch (cause) {
      toast({ tone: 'danger', title: 'The RFQ was not closed', text: cause instanceof Error ? cause.message : 'Please try again.' });
    }
  }

  return (
    <>
      <Button variant="danger-soft" onClick={() => setOpen(true)}>Close this RFQ</Button>
      <D.Root open={open} onOpenChange={setOpen}>
        <D.Portal>
          <D.Overlay className="sa-scrim fixed inset-0 z-modal">
            <D.Content className="sa-dialog">
              <D.Title>Close this RFQ?</D.Title>
              <D.Description>Exporters will no longer be able to send quotations. Quotations you already received stay visible. This cannot be undone.</D.Description>
              <div className="sa-dialog__actions">
                <D.Close asChild><Button variant="secondary">Keep it open</Button></D.Close>
                <Button variant="danger" onClick={confirm}>Close RFQ</Button>
              </div>
            </D.Content>
          </D.Overlay>
        </D.Portal>
      </D.Root>
    </>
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
      toast({ tone: 'success', title: 'Quotation sent', text: 'The buyer can now review and negotiate your offer.' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit the quotation. Please try again.');
    }
  };

  return (
    <Card id="send-quotation" className="flex scroll-mt-28 flex-col gap-4">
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
