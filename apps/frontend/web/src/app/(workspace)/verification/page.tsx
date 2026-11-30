'use client';

import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { Stepper } from '@/components/ui/Stepper';
import { VerificationList } from '@/components/ui/VerificationBadge';
import { useMyDocuments } from '@/lib/listings/useMyDocuments';
import { submitVerification, useMarketplace } from '@/lib/marketplace/store';

export default function VerificationPage() {
  const { documents } = useMyDocuments();
  const hasCompany = useMarketplace((state) => state.profile.companyName.trim() !== '');
  const submitted = useMarketplace((state) => state.verificationSubmitted);

  const hasDocument = documents.length > 0;
  const hasVerified = documents.some((document) => document.status === 'valid');

  const steps = [
    { title: 'Company profile', detail: 'Legal name, country and contact details', done: hasCompany },
    { title: 'Documents uploaded', detail: 'Certificates and reports attached to your listings', done: hasDocument },
    { title: 'Documents verified', detail: 'Reviewed and approved by our team', done: hasVerified },
    {
      title: 'SAUDARO review',
      detail: submitted ? 'Submitted. Our team reviews your documents within 3 working days.' : 'Submit once the documents are uploaded',
      done: submitted,
    },
  ];
  const firstOpen = steps.findIndex((step) => !step.done);
  const current = firstOpen === -1 ? steps.length - 1 : firstOpen;
  const canSubmit = !submitted && hasCompany && hasDocument;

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
        <p>Add your company name in your profile and upload certificates to a listing, then submit for review.</p>
      )}
      <div>
        <Button disabled={!canSubmit} onClick={() => submitVerification()}>
          Submit for review
        </Button>
      </div>
    </div>
  );
}
