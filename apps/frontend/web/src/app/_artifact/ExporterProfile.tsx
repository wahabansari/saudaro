'use client';

import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import { ExporterBody } from './views/ExporterBody';
import './site.css';

// Generated from the design canvas page "ExporterProfile" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function ExporterProfile() {
  return (
    <>
      <SiteHeader />
      <main id="main" data-managed="true">
        <ExporterBody />
      </main>
      <SiteFooter />
    </>
  );
}
