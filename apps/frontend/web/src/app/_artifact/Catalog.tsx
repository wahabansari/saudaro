'use client';

import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import { CatalogBody } from './views/CatalogBody';
import './site.css';

// Generated from the design canvas page "Catalog" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Catalog() {
  return (
    <>
      <SiteHeader />
      <main id="main" data-managed="true">
        <CatalogBody />
      </main>
      <SiteFooter />
    </>
  );
}
