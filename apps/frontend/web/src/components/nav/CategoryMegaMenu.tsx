'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/icons';
import { MENU_CATEGORIES, categorySlug } from './category-menu-data';

/** Time the menu stays open after the pointer leaves, so it can travel down into the panel without closing. */
const CLOSE_DELAY_MS = 180;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Header "Categories" menu. Left: all categories. Right: every category's sections and links. Choosing a
 * category on the left scrolls the right pane to its section.
 */
export function CategoryMegaMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(MENU_CATEGORIES[0]?.name ?? '');
  const paneRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const openMenu = () => {
    cancelClose();
    setOpen(true);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  };

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const select = (name: string) => {
    setActive(name);
    const pane = paneRef.current;
    const section = pane?.querySelector<HTMLElement>(`[data-section="${categorySlug(name)}"]`);
    if (pane && section) {
      pane.scrollTo({ top: section.offsetTop - 8, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="cmm" data-open={open} onMouseEnter={openMenu} onMouseLeave={scheduleClose}>
      <button
        type="button"
        className="sa-nav__link ic-row"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name="grip" size={20} />
        Categories
        <Icon name="chevron-down-duo" size={20} />
      </button>
      <div className="cmm__panel" role="region" aria-label="Categories">
        <nav className="cmm__list" aria-label="All categories">
          <a className="cmm__item cmm__item--all" href="/catalog">
            <Icon name="grip" size={20} />
            All categories
          </a>
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category.name}
              type="button"
              className="cmm__item"
              aria-current={active === category.name ? 'true' : undefined}
              onMouseEnter={() => select(category.name)}
              onFocus={() => select(category.name)}
              onClick={() => select(category.name)}
            >
              <Icon name={category.icon} size={20} />
              <span>{category.name}</span>
              <Icon name="chevron-right" size={20} />
            </button>
          ))}
        </nav>
        <div className="cmm__pane" ref={paneRef}>
          {MENU_CATEGORIES.map((category) => {
            const slug = categorySlug(category.name);
            return (
              <section key={category.name} className="cmm__section" data-section={slug}>
                <div className="cmm__head">
                  <h3>{category.name}</h3>
                  <a href={`/catalog?category=${slug}`}>View all</a>
                </div>
                <div className="cmm__groups">
                  {category.sections.map((section) => (
                    <div key={section.title} className="cmm__group">
                      <h4>{section.title}</h4>
                      <ul>
                        {section.links.map((link) => (
                          <li key={link}>
                            <a href={`/catalog?category=${slug}`}>{link}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
