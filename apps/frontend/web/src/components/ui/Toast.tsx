'use client';

import { useEffect, useState } from 'react';
import { Icon, type IconName } from '@/icons';

export type ToastTone = 'success' | 'danger' | 'warning' | 'info';
type ToastItem = { id: number; tone: ToastTone; title: string; text?: string; state: 'open' | 'closed' };

const VISIBLE_MS = 4500;
const EXIT_MS = 200;
const ICON: Record<ToastTone, IconName> = { success: 'ok', danger: 'alert', warning: 'warn', info: 'info' };
const ICON_STYLE: Record<ToastTone, { background: string; color: string }> = {
  success: { background: 'var(--success-soft, #E7F6EC)', color: 'var(--success-text, #1A7F37)' },
  danger: { background: 'var(--danger-soft, #FDECEC)', color: 'var(--danger-text, #B42318)' },
  warning: { background: 'var(--warning-soft, #FFF4E0)', color: 'var(--warning-text, #9A6700)' },
  info: { background: 'var(--action-soft, #EAF0FA)', color: 'var(--action, #2F5BD3)' },
};

let items: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<(next: ToastItem[]) => void>();
const publish = (next: ToastItem[]) => {
  items = next;
  listeners.forEach((listener) => listener(items));
};

function dismiss(id: number) {
  publish(items.map((item) => (item.id === id ? { ...item, state: 'closed' as const } : item)));
  window.setTimeout(() => publish(items.filter((item) => item.id !== id)), EXIT_MS);
}

/**
 * Shows a short message in the corner. It survives client-side navigation (the store lives outside React),
 * so a page can say "RFQ posted" and then move on to the next page.
 */
export function toast(input: { tone?: ToastTone; title: string; text?: string }) {
  const id = nextId++;
  publish([...items.slice(-3), { id, tone: input.tone ?? 'success', title: input.title, ...(input.text ? { text: input.text } : {}), state: 'open' }]);
  window.setTimeout(() => dismiss(id), VISIBLE_MS);
}

/** Mounted once in the root layout. */
export function Toaster() {
  const [list, setList] = useState<ToastItem[]>(items);
  useEffect(() => {
    listeners.add(setList);
    return () => {
      listeners.delete(setList);
    };
  }, []);
  return (
    <div aria-live="polite" aria-relevant="additions" className="sa-toaster">
      {list.map((item) => (
        <div key={item.id} className="sa-toast" data-state={item.state} role={item.tone === 'danger' ? 'alert' : 'status'}>
          <span className="sa-toast__icon" style={ICON_STYLE[item.tone]}>
            <Icon name={ICON[item.tone]} size={18} />
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <strong>{item.title}</strong>
            {item.text && <span>{item.text}</span>}
          </div>
          <button type="button" className="sa-iconbtn sa-iconbtn--sm" aria-label="Dismiss" onClick={() => dismiss(item.id)}>
            <Icon name="x" size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
