'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Internal links are plain anchors on the design pages, which reload the whole document. This intercepts
 * same-origin clicks, navigates with the App Router, and wraps the change in a View Transition when the
 * browser supports it.
 */
export function ViewTransitions() {
  const router = useRouter();

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element).closest('a');
      if (!anchor || anchor.target || anchor.hasAttribute('download')) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;

      event.preventDefault();
      const navigate = () => {
        window.dispatchEvent(new Event('sa:navigating'));
        router.push(`${url.pathname}${url.search}${url.hash}`);
      };
      if ('startViewTransition' in document) {
        document.startViewTransition(navigate);
      } else {
        navigate();
      }
    }

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  return null;
}
