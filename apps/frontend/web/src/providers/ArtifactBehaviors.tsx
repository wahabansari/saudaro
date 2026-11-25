'use client';

import { useEffect } from 'react';

/**
 * Toggles the static design controls (filter chips, segmented buttons and tabs) on converted design pages.
 * Pages with their own React state mark their content with data-managed and are left to React.
 */
export function ArtifactBehaviors() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const button = (event.target as Element).closest('button');
      if (!button || button.disabled || button.closest('[data-managed]')) return;

      if (button.classList.contains('sa-chip')) {
        button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
        return;
      }

      const group = button.closest('.sa-btngroup');
      if (group && button.hasAttribute('aria-pressed')) {
        group.querySelectorAll('[aria-pressed]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        return;
      }

      const tablist = button.closest('[role=tablist]');
      if (tablist && button.getAttribute('role') === 'tab') {
        tablist.querySelectorAll('[role=tab]').forEach((tab) => tab.setAttribute('aria-selected', String(tab === button)));
      }
    }

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
