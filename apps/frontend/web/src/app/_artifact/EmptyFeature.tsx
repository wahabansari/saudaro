'use client';

import type { ReactNode } from 'react';
import { Icon, type IconName } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';

type Props = {
  title: string;
  description: string;
  icon: IconName;
  emptyTitle: string;
  emptyText: string;
  action?: { href: string; label: string };
  surface?: 'app';
  children?: ReactNode;
};

/**
 * A page whose content comes from real activity (RFQs, negotiations, shipments). Until there is some, it says so
 * and points to the first step. There is no sample content.
 */
export function EmptyFeature({ title, description, icon, emptyTitle, emptyText, action, surface, children }: Props) {
  return (
    <>
      <SiteHeader {...(surface ? { surface } : {})} />
      <main id="main">
        <div className="mesh-hero page-band" style={{ padding: '40px 0 24px' }}>
          <div className="mesh">
            <i />
            <i />
            <i />
          </div>
          <div className="wrap">
            <h1 style={{ fontSize: '34px' }}>{title}</h1>
            <p className="sa-muted" style={{ margin: '8px 0 0', font: '400 16px/24px var(--font-sans)' }}>{description}</p>
          </div>
        </div>
        <section style={{ padding: '40px 0 96px', background: '#fff', borderTop: '1px solid var(--grey-100)' }}>
          <div className="wrap">
            {children ?? (
              <div className="sa-empty">
                <div className="sa-empty__icon"><Icon name={icon} size={20} /></div>
                <h3>{emptyTitle}</h3>
                <p>{emptyText}</p>
                {action && <a className="sa-btn" href={action.href}>{action.label}</a>}
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
