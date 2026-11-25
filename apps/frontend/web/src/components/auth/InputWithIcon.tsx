'use client';

import { useState, type InputHTMLAttributes } from 'react';
import { Icon, type IconName } from '@/icons';

type InputWithIconProps = InputHTMLAttributes<HTMLInputElement> & {
  icon: IconName;
  /** Adds the show/hide control. Use for passwords. */
  revealable?: boolean;
};

/** The design's text input with a leading field icon and, for passwords, a show/hide button. */
export function InputWithIcon({ icon, revealable = false, type = 'text', ...input }: InputWithIconProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="sa-inputwrap" style={{ position: 'relative' }}>
      <Icon name={icon} size={20} />
      <input
        {...input}
        type={revealable && revealed ? 'text' : type}
        className="sa-input sa-input--icon"
        style={revealable ? { paddingRight: '44px' } : undefined}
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
  );
}
