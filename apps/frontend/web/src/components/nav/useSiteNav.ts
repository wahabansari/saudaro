'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const MENU_IDS = ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'];
const CATEGORY_COUNT = 20;
/** The Categories panel is not nested under its trigger, so closing waits a beat: a real mouse can cross the gap. */
const CATEGORY_CLOSE_DELAY_MS = 250;
const CATEGORY_MENU = 'm0';

export type SiteNav = {
  /** Boolean state flag from the design script, e.g. navBackdropOn. */
  flag: (key: string) => boolean;
  /** Class-name state from the design script, e.g. m1Cls or catSelCls. */
  str: (key: string) => string;
  /** Event handler from the design script, e.g. m1Toggle, catEnter, catSel3. */
  fn: (key: string) => () => void;
};

const noop = () => undefined;

/**
 * State and handlers of the design's header menus (the script block that ships with every design page):
 * one menu open at a time, a backdrop that closes it, hover intent on the Categories panel, and the selected
 * category that the panel scrolls to.
 */
export function useSiteNav(): SiteNav {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState(0);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return useMemo<SiteNav>(() => {
    const handlers: Record<string, () => void> = {
      navClose: () => setOpenMenu(null),
      catEnter: () => {
        window.clearTimeout(closeTimer.current);
        setOpenMenu(CATEGORY_MENU);
      },
      catLeave: () => {
        window.clearTimeout(closeTimer.current);
        closeTimer.current = window.setTimeout(
          () => setOpenMenu((current) => (current === CATEGORY_MENU ? null : current)),
          CATEGORY_CLOSE_DELAY_MS,
        );
      },
    };
    for (const id of MENU_IDS) {
      handlers[`${id}Toggle`] = () => setOpenMenu((current) => (current === id ? null : id));
    }
    for (let index = 0; index < CATEGORY_COUNT; index += 1) {
      handlers[`catSel${index}`] = () => setSelectedCategory(index);
    }

    const classes: Record<string, string> = { catSelCls: `sel-${selectedCategory}` };
    for (const id of MENU_IDS) classes[`${id}Cls`] = openMenu === id ? 'is-open' : '';

    return {
      flag: (key) => (key === 'navBackdropOn' ? openMenu !== null : false),
      str: (key) => classes[key] ?? '',
      fn: (key) => handlers[key] ?? noop,
    };
  }, [openMenu, selectedCategory]);
}
