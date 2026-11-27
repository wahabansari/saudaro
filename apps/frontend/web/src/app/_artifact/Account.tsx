'use client';

import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import { AccountBody } from './views/AccountBody';
import './site.css';

// Generated from the design canvas page "Account" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Account() {
  return (
    <>
      <SiteHeader surface="app" />
      <main id="main" data-managed="true">
        <AccountBody />
      </main>
      <SiteFooter />
    </>
  );
}
