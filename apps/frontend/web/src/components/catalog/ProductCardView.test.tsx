import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { ProductCard } from '@/lib/catalog/types';
import { ProductCardView, formatNumber, formatPrice } from './ProductCardView';

const product: ProductCard = {
  slug: 'basmati-rice-1121-steam',
  title: 'Basmati Rice 1121 Steam',
  supplierName: 'Al Noor Foods',
  supplierSlug: 'al-noor-foods',
  location: 'Lahore, Pakistan',
  categorySlug: 'rice-and-grains',
  categoryName: 'Rice & Grains',
  kind: 'rice',
  verifiedLevels: 4,
  price: 1180,
  currency: 'USD',
  unit: 'MT',
  moq: 25,
  moqUnit: 'MT',
  incoterm: 'FOB',
  documentsCount: 8,
  sampleAvailable: true,
};

describe('number formatting', () => {
  it('groups thousands and keeps at most two decimals', () => {
    expect(formatNumber(1180)).toBe('1,180');
    expect(formatNumber(4.2)).toBe('4.2');
    expect(formatNumber(0.915)).toBe('0.92');
    expect(formatPrice('USD', 1180, 'MT')).toBe('USD 1,180 / MT');
  });
});

describe('ProductCardView', () => {
  it('links to the product page and shows the live fields', () => {
    render(<ProductCardView product={product} />);
    expect(screen.getByRole('link')).toHaveAttribute('href', '/catalog/basmati-rice-1121-steam');
    expect(screen.getByText('Basmati Rice 1121 Steam')).toBeInTheDocument();
    expect(screen.getByText('Al Noor Foods · Lahore, Pakistan')).toBeInTheDocument();
    expect(screen.getByText('From USD 1,180 / MT')).toBeInTheDocument();
    expect(screen.getByText('MOQ 25 MT')).toBeInTheDocument();
    expect(screen.getByText('FOB')).toBeInTheDocument();
    expect(screen.getByText('8 documents')).toBeInTheDocument();
    expect(screen.getByText('Verified · 4 levels')).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveClass('k-rice');
  });

  it('shows pending review for an exporter that is not verified yet', () => {
    render(<ProductCardView product={{ ...product, verifiedLevels: null, kind: null, documentsCount: 1 }} />);
    expect(screen.getByText('Pending review')).toBeInTheDocument();
    expect(screen.getByText('1 document')).toBeInTheDocument();
    expect(screen.getByRole('link').className).not.toMatch(/k-/);
  });

  it('marks cards for the grid animation and can hide the exporter line', () => {
    render(<ProductCardView product={product} flip compact />);
    expect(screen.getByRole('link')).toHaveAttribute('data-flip', 'basmati-rice-1121-steam');
    expect(screen.queryByText(/Al Noor Foods/)).not.toBeInTheDocument();
  });
});
