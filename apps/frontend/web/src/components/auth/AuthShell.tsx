import type { ReactNode } from 'react';

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  side: { badge: string; heading: string; body: string };
};

/** Full-width auth layout: the form fills the left half, the brand panel the right half (lg and up). */
export function AuthShell({ title, subtitle, children, side }: AuthShellProps) {
  return (
    <div className="grid min-h-dvh w-full bg-white lg:grid-cols-2">
      <div className="flex w-full flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="mx-auto flex w-full max-w-md flex-col gap-8">
          <img src="/brand/saudaro-lockup-horizontal-navy.svg" alt="SAUDARO" height={28} style={{ height: '28px', width: 'auto' }} />
          <div className="flex flex-col gap-2">
            <h1 className="text-h2">{title}</h1>
            <p className="sa-muted" style={{ font: '400 15px/22px var(--font-sans)' }}>
              {subtitle}
            </p>
          </div>
          {children}
        </div>
      </div>
      <aside className="relative hidden overflow-hidden bg-primary-900 px-16 py-12 text-white lg:flex lg:items-center">
        <div className="relative z-10 flex max-w-md flex-col gap-5">
          <span className="sa-badge sa-badge--lg" style={{ background: 'rgba(255,255,255,.12)', color: '#fff', borderColor: 'rgba(255,255,255,.2)', justifySelf: 'start' }}>
            {side.badge}
          </span>
          <h2 style={{ color: '#fff', font: '600 30px/38px var(--font-sans)', margin: 0 }}>{side.heading}</h2>
          <p style={{ color: 'rgba(255,255,255,.75)', font: '400 16px/26px var(--font-sans)', margin: 0 }}>{side.body}</p>
        </div>
      </aside>
    </div>
  );
}
