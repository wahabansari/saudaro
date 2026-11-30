import CustomsDocuments from '@/app/_artifact/CustomsDocuments';
import { RequireAuth } from '@/components/auth/RequireAuth';

export default function CustomsDocumentsPage() {
  return (
    <RequireAuth>
      <CustomsDocuments />
    </RequireAuth>
  );
}
