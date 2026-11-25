import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Combobox } from './Combobox';

const options = [
  { value: 'sa', label: 'Saudi Arabia', flag: 'SA' },
  { value: 'ae', label: 'United Arab Emirates', flag: 'AE' },
  { value: 'us', label: 'United States', flag: 'US' },
  { value: 'gb', label: 'United Kingdom', flag: 'GB' },
  { value: 'sg', label: 'Singapore', flag: 'SG' },
];

describe('Combobox Component', () => {
  it('renders label and trigger with placeholder', () => {
    render(<Combobox options={options} label="Country" />);
    expect(screen.getByLabelText('Country')).toBeInTheDocument();
    expect(screen.getByText('Select')).toBeInTheDocument();
  });

  it('shows selected value', () => {
    render(<Combobox options={options} label="Country" defaultValue="sa" />);
    expect(screen.getByText('Saudi Arabia')).toBeInTheDocument();
  });

  it('calls onChange when option is selected', () => {
    const handleChange = vi.fn();
    render(<Combobox options={options} label="Country" onChange={handleChange} />);
    
    // Open the combobox
    fireEvent.click(screen.getByText('Select'));
    
    // Select an option
    fireEvent.click(screen.getByText('United States'));
    
    expect(handleChange).toHaveBeenCalledWith('us');
  });

  it('filters options when typing in search', () => {
    render(<Combobox options={options} label="Country" searchLabel="Search countries" />);
    
    fireEvent.click(screen.getByText('Select'));
    const searchInput = screen.getByPlaceholderText('Search countries');
    fireEvent.change(searchInput, { target: { value: 'United' } });
    
    expect(screen.getByRole('option', { name: /United States/ })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /United Kingdom/ })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: /Saudi Arabia/ })).not.toBeInTheDocument();
  });

  it('closes after selection', () => {
    render(<Combobox options={options} label="Country" />);
    
    fireEvent.click(screen.getByText('Select'));
    fireEvent.click(screen.getByText('United States'));
    
    // Panel should close after selection
    expect(screen.queryByText('Saudi Arabia')).not.toBeInTheDocument();
  });

  it('shows placeholder when no value selected', () => {
    render(<Combobox options={options} label="Country" placeholder="Choose country" />);
    expect(screen.getByText('Choose country')).toBeInTheDocument();
  });

  it('is accessible with ARIA attributes', () => {
    render(<Combobox options={options} label="Country" />);
    const trigger = screen.getByText('Select').closest('[aria-haspopup="listbox"]');
    expect(trigger).toHaveAttribute('aria-haspopup', 'listbox');
  });
});