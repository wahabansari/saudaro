'use client';

import { notFound } from 'next/navigation';
import { use, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { NegotiationThread, type NegotiationThreadProps } from '@/components/ui/NegotiationThread';
import { PageHeader } from '@/components/ui/PageHeader';
import { Textarea } from '@/components/ui/Textarea';
import { QUOTATION_STATUS_LABEL, money, shortTime } from '@/lib/marketplace/format';
import { acceptQuotation, counterOffer, rejectQuotation, sendMessage, useMarketplace } from '@/lib/marketplace/store';
import type { Quotation } from '@/lib/marketplace/types';

type ThreadItem = NegotiationThreadProps['items'][number];
type RunAction = (action: () => string | void) => void;

function toThreadItems(quotation: Quotation): ThreadItem[] {
  return quotation.thread.map((entry): ThreadItem => {
    if (entry.kind === 'event') return { type: 'event', text: entry.text };
    const me = entry.from === 'me';
    const meta = `${me ? 'You' : quotation.company} · ${shortTime(entry.at)}`;
    if (entry.kind === 'message') return { type: 'message', text: entry.text, meta, me };
    return {
      type: 'offer',
      rows: [
        [
          `Price per ${quotation.unit}`,
          money(entry.previousPrice, quotation.currency),
          money(entry.price, quotation.currency),
        ],
      ],
      meta,
      me,
    };
  });
}

export default function QuotationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const quotation = useMarketplace((state) => state.quotations.find((item) => item.id === id));
  const rfq = useMarketplace((state) => state.rfqs.find((item) => item.id === quotation?.rfqId));
  const deal = useMarketplace((state) => state.deals.find((item) => item.quotationId === id));
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  if (!quotation || !rfq) notFound();

  const isOpen = quotation.status !== 'accepted' && quotation.status !== 'rejected';
  const canAccept = isOpen && rfq.mine;

  const run: RunAction = (action) => {
    setError(null);
    setNotice(null);
    try {
      const message = action();
      if (message) setNotice(message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title={rfq.product} description={`${rfq.ref} · ${quotation.company}`} />
      {notice && (
        <Alert tone="success" title="Updated">
          {notice}
        </Alert>
      )}
      {error && (
        <Alert tone="danger" title="Action not completed">
          {error}
        </Alert>
      )}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <NegotiationThread
          reference={rfq.ref}
          title={`Quotation from ${quotation.company}`}
          status={QUOTATION_STATUS_LABEL[quotation.status]}
          items={toThreadItems(quotation)}
        />
        <aside className="flex min-w-0 flex-col gap-6">
          <Card className="flex flex-col gap-3">
            <h2 className="text-h4">Terms</h2>
            <dl className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt>Price</dt>
                <dd>{`${money(quotation.price, quotation.currency)} / ${quotation.unit}`}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Total value</dt>
                <dd>{money(quotation.price * rfq.quantity, quotation.currency)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Incoterm</dt>
                <dd>{quotation.incoterm}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Lead time</dt>
                <dd>{`${quotation.leadDays} days`}</dd>
              </div>
            </dl>
          </Card>
          {isOpen ? (
            <>
              <CounterOfferForm quotationId={quotation.id} currency={quotation.currency} run={run} />
              <MessageForm quotationId={quotation.id} run={run} />
              <Card className="flex flex-col gap-3">
                <h2 className="text-h4">Decision</h2>
                {canAccept && (
                  <Button onClick={() => run(() => `Deal ${acceptQuotation(quotation.id).ref} created.`)}>
                    Accept quotation
                  </Button>
                )}
                <Button
                  variant="secondary"
                  onClick={() =>
                    run(() => {
                      rejectQuotation(quotation.id);
                      return 'Quotation rejected.';
                    })
                  }
                >
                  Reject quotation
                </Button>
              </Card>
            </>
          ) : (
            <Alert tone="info" title="Negotiation closed">
              This quotation is {QUOTATION_STATUS_LABEL[quotation.status].toLowerCase()}.
            </Alert>
          )}
          {deal && (
            <Alert tone="success" title="Deal created">
              {deal.ref} · {money(deal.price, deal.currency)}
            </Alert>
          )}
        </aside>
      </div>
    </div>
  );
}

const counterSchema = z.object({
  price: z.string().refine((value) => Number(value) > 0, 'Enter a price greater than zero'),
});

type CounterFormData = z.infer<typeof counterSchema>;

function CounterOfferForm({ quotationId, currency, run }: { quotationId: string; currency: string; run: RunAction }) {
  const form = useForm<CounterFormData>({
    resolver: zodResolver(counterSchema),
    defaultValues: { price: '' },
  });

  const onSubmit = ({ price }: CounterFormData) =>
    run(() => {
      counterOffer(quotationId, Number(price));
      form.reset();
      return `Counter offer of ${money(Number(price), currency)} sent.`;
    });

  return (
    <Card className="flex flex-col gap-3">
      <h2 className="text-h4">Counter offer</h2>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-3">
        <Input
          label={`New price (${currency})`}
          inputMode="decimal"
          error={form.formState.errors.price?.message}
          {...form.register('price')}
        />
        <div>
          <Button type="submit" variant="secondary">
            Send counter offer
          </Button>
        </div>
      </form>
    </Card>
  );
}

const messageSchema = z.object({
  text: z.string().trim().min(1, 'Write a message').max(1000, 'Keep messages under 1000 characters'),
});

type MessageFormData = z.infer<typeof messageSchema>;

function MessageForm({ quotationId, run }: { quotationId: string; run: RunAction }) {
  const form = useForm<MessageFormData>({
    resolver: zodResolver(messageSchema),
    defaultValues: { text: '' },
  });

  const onSubmit = ({ text }: MessageFormData) =>
    run(() => {
      sendMessage(quotationId, text);
      form.reset();
      return 'Message sent.';
    });

  return (
    <Card className="flex flex-col gap-3">
      <h2 className="text-h4">Message</h2>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-3">
        <Textarea label="Message" error={form.formState.errors.text?.message} {...form.register('text')} />
        <div>
          <Button type="submit">Send message</Button>
        </div>
      </form>
    </Card>
  );
}
