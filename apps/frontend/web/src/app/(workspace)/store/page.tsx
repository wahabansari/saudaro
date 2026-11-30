'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { SUPPLIER_KINDS, sellerInput } from '@saudaro/api-contracts';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';
import { PageLoader } from '@/components/ui/PageLoader';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { useAuth } from '@/hooks/useAuth';
import { listingsApi, type Seller } from '@/lib/listings/api';

const COUNTRIES = [
  ['Pakistan', 'PK'], ['India', 'IN'], ['Bangladesh', 'BD'], ['Sri Lanka', 'LK'], ['Turkey', 'TR'], ['United Arab Emirates', 'AE'],
  ['Saudi Arabia', 'SA'], ['Egypt', 'EG'], ['China', 'CN'], ['Vietnam', 'VN'], ['Thailand', 'TH'], ['Indonesia', 'ID'],
  ['Iran', 'IR'], ['Morocco', 'MA'], ['Kenya', 'KE'], ['Brazil', 'BR'], ['United Kingdom', 'GB'], ['Germany', 'DE'],
  ['Italy', 'IT'], ['Spain', 'ES'], ['United States', 'US'],
] as const;

export default function StorePage() {
  const { refresh } = useAuth();
  const [seller, setSeller] = useState<Seller | null | undefined>(undefined);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [values, setValues] = useState({ name: '', city: '', country: '', region: '', supplierType: SUPPLIER_KINDS[0] as string, about: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ tone: 'success' | 'danger'; text: string } | null>(null);

  useEffect(() => {
    listingsApi(() => refresh())
      .seller()
      .then((found) => {
        setSeller(found);
        if (found) setValues({ name: found.name, city: found.city, country: found.countryName, region: found.region, supplierType: found.supplierType, about: found.about });
      })
      .catch((cause: unknown) => setLoadError(cause instanceof Error ? cause.message : 'We could not load your store.'));
  }, [refresh]);

  async function save(event: FormEvent) {
    event.preventDefault();
    setNotice(null);
    const code = COUNTRIES.find(([name]) => name === values.country)?.[1] ?? '';
    const parsed = sellerInput.safeParse({ name: values.name, city: values.city, countryName: values.country, countryCode: code, region: values.region, supplierType: values.supplierType, about: values.about });
    if (!parsed.success) {
      const found: Record<string, string> = {};
      for (const issue of parsed.error.issues) found[String(issue.path[0])] ??= issue.message;
      setErrors(found);
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      const saved = await listingsApi(() => refresh()).saveSeller(parsed.data);
      setSeller(saved);
      setNotice({ tone: 'success', text: 'Your store details were saved and now show on all your listings.' });
    } catch (cause) {
      setNotice({ tone: 'danger', text: cause instanceof Error ? cause.message : 'We could not save your store.' });
    } finally {
      setBusy(false);
    }
  }

  if (loadError) return <Alert tone="danger" title="Your store did not load">{loadError}</Alert>;
  if (seller === undefined) return <PageLoader label="Loading your store" />;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="My store"
        description="How buyers see you on every listing."
        actions={seller ? <Button variant="secondary" href={`/exporters/${seller.slug}`}>View public store page</Button> : undefined}
      />
      {seller === null && (
        <EmptyState icon="building" title="You have no store yet" description="Your store is created with your first listing.">
          <Button href="/products/new">Add a listing</Button>
        </EmptyState>
      )}
      {notice && <Alert tone={notice.tone} title={notice.tone === 'success' ? 'Store saved' : 'Store not saved'}>{notice.text}</Alert>}
      {seller && (
        <Card>
          <form onSubmit={save} noValidate className="flex flex-col gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Input required label="Company or store name" value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} error={errors.name} />
              <Select required label="Supplier type" options={[...SUPPLIER_KINDS]} value={values.supplierType} onValueChange={(v) => setValues({ ...values, supplierType: v })} />
              <Select required label="Country" options={COUNTRIES.map(([name]) => name)} value={values.country || undefined} onValueChange={(v) => setValues({ ...values, country: v })} error={errors.countryCode ?? errors.countryName} placeholder="Choose a country" />
              <Input required label="City" value={values.city} onChange={(e) => setValues({ ...values, city: e.target.value })} error={errors.city} />
              <Input label="Region or province" value={values.region} onChange={(e) => setValues({ ...values, region: e.target.value })} error={errors.region} />
            </div>
            <Textarea label="About your business" rows={4} maxLength={1000} value={values.about} onChange={(e) => setValues({ ...values, about: e.target.value })} error={errors.about} />
            <div><Button type="submit" loading={busy}>Save store</Button></div>
          </form>
        </Card>
      )}
    </div>
  );
}
