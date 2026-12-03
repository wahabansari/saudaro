import { Suspense } from 'react';
import PostRFQ from '@/app/_artifact/PostRFQ';
import { RequireAuth } from '@/components/auth/RequireAuth';

export default function PostRFQPage() {
  return (
    <RequireAuth>
      {/* The form reads its starting values from the link (for example from a product page). */}
      <Suspense fallback={null}>
        <PostRFQ />
      </Suspense>
    </RequireAuth>
  );
}
