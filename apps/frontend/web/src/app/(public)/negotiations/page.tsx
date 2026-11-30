import ActiveNegotiations from '@/app/_artifact/ActiveNegotiations';
import { RequireAuth } from '@/components/auth/RequireAuth';

export default function ActiveNegotiationsPage() {
  return (
    <RequireAuth>
      <ActiveNegotiations />
    </RequireAuth>
  );
}
