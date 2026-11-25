'use client';

import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { Stepper } from '@/components/ui/Stepper';
import { VerificationList } from '@/components/ui/VerificationBadge';
import { submitVerification, useMarketplace } from '@/lib/marketplace/store';

export default function VerificationPage() {
  const documents = useMarketplace((state) => state.documents);
  const submitted = useMarketplace((state) => state.verificationSubmitted);

  const hasDocument = (prefix: string) => documents.some((document) => document.name.startsWith(prefix));
  const hasVerified = (prefix: string) =>
    documents.some((document) => document.status === 'verified' && document.name.startsWith(prefix));

  const steps = [
    { title: 'Company profile', detail: 'Legal name, country and contact details', done: true },
    { title: 'Trade licence', detail: 'Valid licence from your commercial registry', done: hasVerified('Trade licence') },
    { title: 'Tax registration', detail: 'Tax number or registration certificate', done: hasVerified('Tax registration') },
    {
      title: 'SAUDARO review',
      detail: submitted ? 'Submitted. Our team reviews your documents within 3 working days.' : 'Submit once the documents are uploaded',
      done: submitted,
    },
  ];
  const firstOpen = steps.findIndex((step) => !step.done);
  const current = firstOpen === -1 ? steps.length - 1 : firstOpen;
  const canSubmit = !submitted && hasDocument('Trade licence') && hasDocument('Tax registration');

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Verification"
        description="Verification tells buyers and sellers that your company is real. Complete each step, then submit for review."
      />
      <Card className="flex flex-col gap-6">
        <Stepper steps={steps.map((step) => step.title)} current={current} />
        <VerificationList items={steps} />
      </Card>
      {submitted ? (
        <Alert tone="info" title="Under review">
          We are checking your documents. The result will appear on this page.
        </Alert>
      ) : (
        <p>Upload a trade licence and a tax registration in Documents, then submit for review.</p>
      )}
      <div>
        <Button disabled={!canSubmit} onClick={() => submitVerification()}>
          Submit for review
        </Button>
      </div>
    </div>
  );
}
