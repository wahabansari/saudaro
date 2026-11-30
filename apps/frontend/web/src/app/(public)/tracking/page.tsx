import Tracking from '@/app/_artifact/Tracking';
import { RequireAuth } from '@/components/auth/RequireAuth';

export default function TrackingPage() {
  return (
    <RequireAuth>
      <Tracking />
    </RequireAuth>
  );
}
