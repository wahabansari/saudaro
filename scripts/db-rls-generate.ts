import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './services.ts';

// RLS is service-owned and reviewed as SQL migrations. This command provides one
// discoverable root entry point and verifies that the active RLS migrations exist.
const files = [
  'apps/backend/services/company-service/migrations/0002_rls.sql',
  'apps/backend/services/company-service/migrations/0003_rls_hardening.sql',
];
const missing = files.filter((file) => !existsSync(join(ROOT, file)));
if (missing.length > 0) {
  throw new Error(`Missing active RLS migration(s): ${missing.join(', ')}`);
}

console.log('Active RLS migrations are present and ready for review:');
for (const file of files) console.log(`- ${file}`);
console.log('RLS changes are committed as reviewed SQL migrations; run npm run db:migrate to apply them.');
