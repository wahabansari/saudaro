import { CreateCompanyForm } from '@/components/company/CreateCompanyForm';
import { PageHeader } from '@/components/ui/PageHeader';

export default function OnboardingPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Add your company"
        description="A company is the account that trades on SAUDARO. You can add more companies later and switch between them."
      />
      <CreateCompanyForm />
    </div>
  );
}
