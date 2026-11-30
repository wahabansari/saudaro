import PostRFQ from '@/app/_artifact/PostRFQ';
import { RequireAuth } from '@/components/auth/RequireAuth';

export default function PostRFQPage() {
  return (
    <RequireAuth>
      <PostRFQ />
    </RequireAuth>
  );
}
