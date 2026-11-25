'use client';

import { useId, useState, type InputHTMLAttributes } from 'react';
import { Icon, type IconName } from '@/icons';

type AuthFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  icon: IconName;
  error?: string;
  hint?: string;
  /** Adds a show/hide control. Use for passwords. */
  revealable?: boolean;
};

/** Labelled input with a leading icon, an error or hint line, and an optional password reveal button. */
export function AuthField({ label, icon, error, hint, revealable = false, id, type = 'text', ...input }: AuthFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const noteId = `${inputId}-note`;
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="sa-field min-w-0">
      <label className="sa-label" htmlFor={inputId}>
        {label}
      </label>
      <div className="sa-inputwrap" style={{ position: 'relative' }}>
        <Icon name={icon} size={20} />
        <input
          {...input}
          id={inputId}
          type={revealable && revealed ? 'text' : type}
          className="sa-input sa-input--icon"
          style={revealable ? { paddingRight: '44px' } : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? noteId : undefined}
        />
        {revealable && (
          <button
            type="button"
            className="sa-iconbtn sa-iconbtn--sm"
            aria-label={revealed ? 'Hide password' : 'Show password'}
            aria-pressed={revealed}
            onClick={() => setRevealed((value) => !value)}
            style={{ position: 'absolute', right: '6px', top: '50%', transform: 'translateY(-50%)' }}
          >
            <Icon name={revealed ? 'eye-off' : 'eye'} size={20} />
          </button>
        )}
      </div>
      {error ? (
        <p id={noteId} className="sa-error" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={noteId} className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
