'use client';

import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Icon, toIconName } from '@/icons';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useMarketplace } from '@/lib/marketplace/store';
import type { NavMenu, NavSurface } from '@/lib/catalog/types';
import { useNavigation } from './NavigationProvider';
import { useSiteNav } from './useSiteNav';

/** The Categories panel has room for this many categories (one hover state per category in the stylesheet). */
const MAX_CATEGORIES = 20;
/** The header turns solid (dark links, shadow) once the page has scrolled this far. */
const STUCK_AFTER_PX = 8;
/** Header menus that mark the page they belong to. */
const MENU_PATHS: Record<string, string> = {
  catalog: '/catalog',
  exporters: '/exporters',
  rfqs: '/rfqs',
  negotiations: '/negotiation',
  tracking: '/tracking',
};

export type SiteHeaderVariant = 'default' | 'ondark' | 'light';

interface SiteHeaderProps {
  /** public: marketing menus with Sign in; app: workspace menus with notifications and account. */
  surface?: NavSurface;
  /** ondark: transparent over a dark hero; light: plain white bar (error pages). */
  variant?: SiteHeaderVariant;
}

const initialsOf = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || '?';

/**
 * The site header. Menus, columns, links and the category panel all come from the catalog API (the navigation
 * query), so changing them in the database changes the site without a deploy.
 */
export function SiteHeader({ surface = 'public', variant = 'default' }: SiteHeaderProps) {
  const nav = useSiteNav();
  const navigation = useNavigation();
  const pathname = usePathname();
  const companyName = useMarketplace((state) => state.profile.companyName);
  const [stuck, setStuck] = useState(false);

  // A class instead of a scroll-driven CSS animation: it behaves the same in every browser.
  useEffect(() => {
    const update = () => setStuck(window.scrollY > STUCK_AFTER_PX);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const menus = (navigation?.menus ?? []).filter((menu) => menu.surfaces.includes(surface));
  const categories = (navigation?.categories ?? []).slice(0, MAX_CATEGORIES);
  const isCurrent = (menu: NavMenu) => {
    const path = MENU_PATHS[menu.key];
    return path !== undefined && (pathname === path || pathname.startsWith(`${path}/`));
  };

  return (
    <header
      className={clsx('sa-nav sa-nav--grid sa-nav--overlay', variant === 'ondark' && 'sa-nav--ondark', variant === 'light' && 'sa-nav--light', stuck && 'is-stuck')}
    >
      <div className="wrap navbar-wrap navbar-grid">
        <a href="/" style={{ display: 'flex', alignItems: 'center' }}>
          <BrandLogo className="logo-d" />
          <BrandLogo variant="white" className="logo-w" />
        </a>
        <nav aria-label="Primary" style={{ display: 'flex', gap: '26px', justifyContent: 'center' }}>
          {nav.flag('navBackdropOn') && (
            <div onClick={nav.fn('navClose')} style={{ position: 'fixed', inset: '0', zIndex: '55' }} />
          )}
          <div className="sa-megawrap sa-megawrap--cats" onMouseEnter={nav.fn('catEnter')} onMouseLeave={nav.fn('catLeave')}>
            <button type="button" className="sa-nav__link ic-row" aria-haspopup="true" onClick={nav.fn('m0Toggle')}>
              <Icon name="grip" size={20} />
              Categories
              <Icon name="chevron-down-duo" size={20} />
            </button>
          </div>
          {menus.map((menu, index) => {
            const id = `m${index + 1}`;
            return (
              <div key={menu.key} className="sa-megawrap">
                <button
                  type="button"
                  className="sa-nav__link ic-row"
                  aria-haspopup="true"
                  {...(isCurrent(menu) ? { 'aria-current': 'page' as const } : {})}
                  onClick={nav.fn(`${id}Toggle`)}
                >
                  {menu.label}
                  <Icon name="chevron-down-duo" size={20} />
                </button>
                <div className={`sa-megamenu sa-dropmenu ${nav.str(`${id}Cls`)}`}>
                  <div className="sa-mega__panel">
                    {menu.columns.map((column) => (
                      <div key={column.title} className={clsx('sa-dd__col', column.tone === 'grey' && 'sa-dd__col--grey')}>
                        <div className="sa-dd__head">{column.title}</div>
                        {column.items.map((item) => (
                          <a key={item.title} href={item.href} className="sa-dd__item">
                            <b>{item.title}</b>
                            <span>{item.description}</span>
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>
        {surface === 'app' ? (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', justifyContent: 'flex-end' }}>
            <a href="/negotiation" className="sa-iconbtn sa-iconbtn--nav" aria-label="Notifications">
              <Icon name="bell" size={20} />
            </a>
            <a href="/account" aria-label="Account">
              <span className="sa-avatar">{initialsOf(companyName)}</span>
            </a>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', justifyContent: 'flex-end' }}>
            <a className="sa-btn sa-btn--text sa-btn--sm" href="/login">
              Sign in
            </a>
            <a className="sa-btn sa-btn--sm" href="/rfqs/new">
              <Icon name="plus" size={20} />
              Post an RFQ
            </a>
          </div>
        )}
      </div>
      <div className={`sa-megamenu sa-megamenu--full ${nav.str('m0Cls')}`} onMouseEnter={nav.fn('catEnter')} onMouseLeave={nav.fn('catLeave')}>
        <div className={`sa-mega__panel sa-mega__panel--cats ${nav.str('catSelCls')}`}>
          <div className="sa-mega__catlist">
            {categories.map((category, index) => (
              <div key={category.slug} className={`sa-mega__cat-wrap c${index}`} onMouseEnter={nav.fn(`catSel${index}`)}>
                <a className="sa-mega__cat" href={`/catalog?category=${category.slug}`}>
                  <Icon name={toIconName(category.icon)} size={20} />
                  {category.name}
                  <Icon name="chevron-right-duo" size={20} />
                </a>
              </div>
            ))}
          </div>
          <div className="sa-mega__secs">
            <div className="sa-mega__track">
              {categories.map((category, index) => (
                <section key={category.slug} className={`sa-sec s${index}`}>
                  <div className="sa-sec__head">
                    <h4>{category.name}</h4>
                    <a href={`/catalog?category=${category.slug}`} className="all-link">
                      View all
                      <Icon name="arrow-right-duo" size={20} />
                    </a>
                  </div>
                  <div className="sa-sec__links">
                    {category.subcategories.map((sub) => (
                      <a key={sub.slug} href={`/catalog?category=${category.slug}&sub=${sub.slug}`}>
                        {sub.name}
                      </a>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
