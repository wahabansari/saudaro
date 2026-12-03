'use client';

import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Icon, toIconName } from '@/icons';
import { BrandLogo } from '@/components/ui/BrandLogo';
import type { NavMenu, NavSurface } from '@/lib/catalog/types';
import { ProfileMenu } from './ProfileMenu';
import { useAuth } from '@/hooks/useAuth';
import { FALLBACK_NAVIGATION } from '@/lib/catalog/fallback-navigation';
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

/**
 * The site header. Menus, columns, links and the category panel all come from the catalog API (the navigation
 * query), so changing them in the database changes the site without a deploy.
 */
export function SiteHeader({ surface: requestedSurface = 'public', variant = 'default' }: SiteHeaderProps) {
  const { isAuthenticated, isLoading } = useAuth();
  // Signed in: the profile menu and workspace menus everywhere. Anonymous: the public header, whatever the page asked.
  const surface: NavSurface = isLoading ? requestedSurface : isAuthenticated ? 'app' : 'public';
  const nav = useSiteNav();
  // The header keeps its links when the catalog API is unreachable (backend down): the built-in menus stand in.
  const navigation = useNavigation() ?? FALLBACK_NAVIGATION;
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // The phone menu closes after any navigation and on Escape.
  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  // A class instead of a scroll-driven CSS animation: it behaves the same in every browser.
  useEffect(() => {
    const update = () => setStuck(window.scrollY > STUCK_AFTER_PX);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Public menus always show; menus for signed-in users (RFQs, negotiations, tracking) are added after sign-in.
  const menus = (navigation?.menus ?? []).filter((menu) => menu.surfaces.includes('public') || (surface === 'app' && menu.surfaces.includes('app')));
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
            <ProfileMenu />
            <MenuButton open={mobileOpen} onToggle={() => setMobileOpen((value) => !value)} />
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
            <MenuButton open={mobileOpen} onToggle={() => setMobileOpen((value) => !value)} />
          </div>
        )}
      </div>
      {mobileOpen && <MobileMenu menus={menus} categories={categories} signedIn={surface === 'app'} />}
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

function MenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button type="button" className="sa-nav__burger sa-iconbtn sa-iconbtn--nav" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={onToggle}>
      <Icon name={open ? 'x' : 'list'} size={22} />
    </button>
  );
}

/** The phone menu: the same menus and categories as the desktop header, as one scrolling list. */
function MobileMenu({ menus, categories, signedIn }: { menus: NavMenu[]; categories: { slug: string; name: string }[]; signedIn: boolean }) {
  return (
    <div id="mobile-menu" className="sa-mnav" role="dialog" aria-label="Menu">
      <details className="sa-mnav__group" open>
        <summary>Categories</summary>
        {categories.map((category) => (
          <a key={category.slug} href={`/catalog?category=${category.slug}`}>{category.name}</a>
        ))}
      </details>
      {menus.map((menu) => (
        <details key={menu.key} className="sa-mnav__group">
          <summary>{menu.label}</summary>
          {menu.columns.flatMap((column) => column.items).map((item, position) => (
            <a key={`${position}-${item.href}`} href={item.href}>{item.title}</a>
          ))}
        </details>
      ))}
      {!signedIn && (
        <div className="sa-mnav__cta">
          <a className="sa-btn sa-btn--outline" href="/login">Sign in</a>
          <a className="sa-btn" href="/rfqs/new">Post an RFQ</a>
        </div>
      )}
    </div>
  );
}
