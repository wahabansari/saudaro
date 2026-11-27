import { Icon } from '@/icons';
import { BrandLogo } from '@/components/ui/BrandLogo';

interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

const COLUMNS: FooterColumn[] = [
  {
    title: 'Marketplace',
    links: [
      { label: 'Catalog', href: '/catalog' },
      { label: 'Exporters', href: '/exporters' },
      { label: 'Post an RFQ', href: '/rfqs/new' },
      { label: 'How it works', href: '/how-it-works' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/how-it-works' },
      { label: 'Trust and verification', href: '/trust-verification' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/help' },
      { label: 'Terms', href: '/help' },
      { label: 'Security', href: '/safety-disputes' },
    ],
  },
];

/** The footer shared by every page. Its links point at the site's real pages. */
export function SiteFooter() {
  return (
    <footer className="sa-footer">
      <div className="wrap" style={{ display: 'flex', gap: '56px', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ maxWidth: '300px', display: 'grid', gap: '12px' }}>
          <BrandLogo variant="white" />
          <span>Find verified exporters, request quotations and negotiate with every document in one place.</span>
          <div style={{ display: 'flex', gap: '10px' }}>
            <span className="sa-iconbtn sa-iconbtn--sm" style={{ pointerEvents: 'none' }}>
              <Icon name="globe" size={20} />
            </span>
            <span className="sa-iconbtn sa-iconbtn--sm" style={{ pointerEvents: 'none' }}>
              <Icon name="mail" size={20} />
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '56px', flexWrap: 'wrap' }}>
          {COLUMNS.map((column) => (
            <span key={column.title} style={{ display: 'grid', gap: '10px' }}>
              <strong style={{ color: 'var(--chrome-text)' }}>{column.title}</strong>
              {column.links.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="wrap" style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--grey-200)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <span>&copy; 2026 SAUDARO. All rights reserved.</span>
        <span>Made for importers and exporters trading with proof.</span>
      </div>
    </footer>
  );
}
