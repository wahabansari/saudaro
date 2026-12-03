'use client';

import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import type { ComponentProps, ReactNode } from 'react';

export type PageHeaderProps = Omit<ComponentProps<'div'>, 'title'> & {
  breadcrumb?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
};

/** Names of the signed-in area's path segments, for the breadcrumb. */
const SEGMENT_LABEL: Record<string, string> = {
  products: 'My listings',
  rfqs: 'RFQs',
  manage: 'Manage',
  quotations: 'Quotations',
  wishlist: 'My wishlist',
  store: 'My store',
  company: 'Company profile',
  documents: 'Documents',
  verification: 'Verification',
  settings: 'Settings',
  onboarding: 'Get started',
};

function AutoBreadcrumb({ current }: { current: ReactNode }) {
  const pathname = usePathname() ?? '/';
  const segments = pathname.split('/').filter(Boolean);
  const trail = segments.slice(0, -1).flatMap((segment, index) => {
    const label = SEGMENT_LABEL[segment];
    return label ? [{ href: `/${segments.slice(0, index + 1).join('/')}`, label }] : [];
  });
  return (
    <nav aria-label="Breadcrumb" className="ws-band__crumb">
      <ol className="sa-crumb">
        <li><a href="/">Home</a></li>
        {trail.map((item) => (
          <li key={item.href}><a href={item.href}>{item.label}</a></li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

/**
 * The band at the top of every signed-in page: the same mesh band, breadcrumb, title and actions the public pages
 * use, stretched to the full window width while the page content stays in the centred container.
 */
export function PageHeader({
  breadcrumb,
  title,
  description,
  actions,
  className,
  children,
  ...props
}: PageHeaderProps) {
  return (
    <div className={clsx('mesh-hero page-band ws-band', className)} {...props}>
      <div className="mesh" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="wrap ws-band__inner">
        {breadcrumb ?? <AutoBreadcrumb current={title} />}
        <div className="ws-band__row">
          <div className="min-w-0">
            <h1>{title}</h1>
            {description && <p className="ws-band__desc">{description}</p>}
          </div>
          {actions && <div className="ws-band__actions">{actions}</div>}
        </div>
        {children}
      </div>
    </div>
  );
}
