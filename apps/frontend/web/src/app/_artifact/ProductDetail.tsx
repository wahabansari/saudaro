'use client';

import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import { ProductBody } from './views/ProductBody';
import './site.css';

// Generated from the design canvas page "ProductDetail" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function ProductDetail() {
  return (
    <>
      <SiteHeader />
      <main id="main" data-managed="true">
        <ProductBody />
      </main>
      <SiteFooter />
    </>
  );
}
