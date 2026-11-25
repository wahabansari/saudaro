import type { ComponentProps } from 'react';
import clsx from 'clsx';

/**
 * The SAUDARO logo: the brand mark with its two arrows looping through the cargo box, then the wordmark.
 * The arrows use the same keyframes as the page loader. Reduced motion stops them (see globals).
 * Used by the design pages (header, footer, auth) in place of the static lockup image, which cannot animate.
 */
export function BrandLogo({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span className={clsx('sa-brand', className)} role="img" aria-label="SAUDARO" {...props}>
      <svg className="sa-brand__mark" viewBox="0 0 64 64" width="28" height="28" aria-hidden="true" focusable="false">
        <defs>
          <mask id="sa-brand-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
            <rect width="64" height="64" fill="#fff" />
            <g fill="#000" stroke="#000" strokeWidth="1.6" strokeLinejoin="round">
              <path className="a1" d="M0 17.5H36V13L51.5 21L36 29V24.5H0Z" />
              <path className="a2" d="M64 39.5H28V35L12.5 43L28 51V46.5H64Z" />
            </g>
          </mask>
        </defs>
        <rect x="3" y="3" width="58" height="58" rx="15" fill="var(--action)" mask="url(#sa-brand-mask)" />
      </svg>
      <img className="sa-brand__word" src="/brand/saudaro-wordmark-navy.svg" alt="" height={18} />
    </span>
  );
}
