import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Input } from './Input';

describe('Input Component', () => {
  it('renders input with label', () => {
    render(<Input label="Email" placeholder="Enter email" />);
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter email')).toBeInTheDocument();
  });

  it('shows required asterisk', () => {
    render(<Input label="Email" required />);
    expect(screen.getByText('*', { exact: false })).toBeInTheDocument();
  });

  it('shows error message', () => {
    render(<Input label="Email" error="Invalid email format" />);
    expect(screen.getByText('Invalid email format')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
  });

  it('shows hint text', () => {
    render(<Input label="Email" hint="We'll never share your email" />);
    expect(screen.getByText("We'll never share your email")).toBeInTheDocument();
  });

  it('calls onChange with value', () => {
    const handleChange = vi.fn();
    render(<Input onChange={handleChange} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'test@saudaro.com' } });
    expect(handleChange).toHaveBeenCalled();
    expect(handleChange.mock.calls[0]?.[0].target.value).toBe('test@saudaro.com');
  });

  it('applies size classes', () => {
    render(<Input size="sm" />);
    expect(screen.getByRole('textbox')).toHaveClass('sa-input--sm');
  });

  it('has icon when icon prop is passed', () => {
    render(<Input icon="search" />);
    expect(screen.getByRole('textbox')).toHaveClass('sa-input--icon');
  });

  it('sets aria-describedby for error and hint', () => {
    render(<Input label="Test" error="Error msg" hint="Hint msg" />);
    const input = screen.getByLabelText('Test');
    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy!)).toBeInTheDocument();
  });
});