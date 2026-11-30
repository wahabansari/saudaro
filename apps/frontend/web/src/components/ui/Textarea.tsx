import { useId, type ComponentProps } from 'react';
import clsx from 'clsx';
import { Icon } from '@/icons';

type Props = ComponentProps<'textarea'> & { label?: string; hint?: string; error?: string };

export type TextareaProps = Props;

export function Textarea({ label, hint, error, className, id, required, ...props }: Props) {
  const uid = useId();
  const areaId = id ?? uid;
  const noteId = `${areaId}-note`;
  return (
    <div className="sa-field min-w-0">
      {label && (
        <label className="sa-label" htmlFor={areaId}>
          {label}
          {required && <span className="sa-req" aria-hidden="true"> *</span>}
        </label>
      )}
      <textarea
        {...props}
        required={required}
        id={areaId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? noteId : undefined}
        className={clsx('sa-textarea min-w-0', className)}
      />
      <span id={noteId} className={error ? 'sa-error' : 'sa-hint'} aria-live="polite">
        {error && <Icon name="alert" size={14} />}
        {error ?? hint ?? '\u00a0'}
      </span>
    </div>
  );
}
