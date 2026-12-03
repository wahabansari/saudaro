'use client';

import { useId, useState } from 'react';
import * as P from '@radix-ui/react-popover';
import clsx from 'clsx';
import { Icon } from '@/icons';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const MONTH = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });

const pad = (value: number) => String(value).padStart(2, '0');
const toIso = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const fromIso = (iso: string | undefined): Date | null => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  return match ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])) : null;
};
const display = (iso: string) => {
  const date = fromIso(iso);
  return date ? `${pad(date.getDate())} / ${pad(date.getMonth() + 1)} / ${date.getFullYear()}` : '';
};

/** Monday-first grid of the month, padded with the neighbouring months' days. */
function monthGrid(month: Date): Date[] {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const start = new Date(first);
  start.setDate(first.getDate() - ((first.getDay() + 6) % 7));
  return Array.from({ length: 42 }, (_, index) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + index));
}

type Props = {
  label: string;
  /** Submitted with the surrounding form as YYYY-MM-DD. */
  name?: string;
  defaultValue?: string;
  /** Earliest date that can be chosen, as YYYY-MM-DD. */
  min?: string;
  placeholder?: string;
  error?: string;
  onChange?: (iso: string) => void;
};

/** The design-system date picker (sa-cal): a field that opens a month calendar. */
export function DatePicker({ label, name, defaultValue, min, placeholder = 'DD / MM / YYYY', error, onChange }: Props) {
  const id = useId();
  const [value, setValue] = useState(fromIso(defaultValue) ? (defaultValue as string) : '');
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => fromIso(value) ?? fromIso(min) ?? new Date());
  const today = toIso(new Date());

  const pick = (iso: string) => {
    setValue(iso);
    onChange?.(iso);
    setOpen(false);
  };
  const shift = (by: number) => setMonth((current) => new Date(current.getFullYear(), current.getMonth() + by, 1));

  return (
    <div className="sa-field min-w-0" data-field={name}>
      <label className="sa-label" htmlFor={id}>{label}</label>
      {name && <input type="hidden" name={name} value={value} />}
      <P.Root open={open} onOpenChange={(next) => { setOpen(next); if (next) setMonth(fromIso(value) ?? fromIso(min) ?? new Date()); }}>
        <P.Trigger asChild>
          <button
            id={id}
            type="button"
            className={clsx('sa-input flex items-center justify-between gap-2 text-left', !value && 'text-grey-500')}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
          >
            <span>{value ? display(value) : placeholder}</span>
            <Icon name="calendar" size={18} />
          </button>
        </P.Trigger>
        <P.Portal>
          <P.Content className="sa-cal z-toast" sideOffset={6} align="start" collisionPadding={16} aria-label={`Choose ${label.toLowerCase()}`}>
            <div className="sa-cal__head">
              <button type="button" className="sa-iconbtn sa-iconbtn--sm" aria-label="Previous month" onClick={() => shift(-1)}>
                <Icon name="chevron-left" size={16} />
              </button>
              <strong aria-live="polite">{MONTH.format(month)}</strong>
              <button type="button" className="sa-iconbtn sa-iconbtn--sm" aria-label="Next month" onClick={() => shift(1)}>
                <Icon name="chevron-right" size={16} />
              </button>
            </div>
            <div className="sa-cal__grid" role="grid">
              {WEEKDAYS.map((day) => (
                <span key={day} className="sa-cal__dow" role="columnheader">{day}</span>
              ))}
              {monthGrid(month).map((day) => {
                const iso = toIso(day);
                const disabled = Boolean(min && iso < min);
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={disabled}
                    aria-pressed={iso === value}
                    aria-label={display(iso)}
                    className={clsx('sa-day', day.getMonth() !== month.getMonth() && 'sa-day--out', iso === today && 'sa-day--today', iso === value && 'sa-day--start sa-day--end')}
                    onClick={() => pick(iso)}
                  >
                    {day.getDate()}
                  </button>
                );
              })}
            </div>
            <div className="sa-cal__foot">
              {(!min || today >= min) && (
                <button type="button" className="sa-btn sa-btn--outline sa-btn--sm" onClick={() => pick(today)}>Today</button>
              )}
              {value && (
                <button type="button" className="sa-btn sa-btn--text sa-btn--sm" onClick={() => pick('')}>Clear</button>
              )}
            </div>
          </P.Content>
        </P.Portal>
      </P.Root>
      {error && (
        <span id={`${id}-error`} className="sa-error" role="alert">
          <Icon name="alert" size={14} />
          {error}
        </span>
      )}
    </div>
  );
}
