import Negotiation from '@/app/_artifact/Negotiation';
import { RequireAuth } from '@/components/auth/RequireAuth';

export default function NegotiationPage() {
  return (
    <RequireAuth>
      <Negotiation />
    </RequireAuth>
  );
}
