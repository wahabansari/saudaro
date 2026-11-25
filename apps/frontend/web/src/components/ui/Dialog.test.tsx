import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Dialog, DialogClose } from './Dialog';

describe('Dialog Component', () => {
  it('renders trigger, title, and actions', () => {
    render(
      <Dialog
        trigger={<button>Open Dialog</button>}
        title="Confirm Action"
        actions={<button>Confirm</button>}
      >
        Are you sure you want to proceed?
      </Dialog>
    );
    
    fireEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));
    expect(screen.getByText('Confirm Action')).toBeInTheDocument();
    expect(screen.getByText('Are you sure you want to proceed?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument();
  });

  it('opens dialog when trigger is clicked', () => {
    render(
      <Dialog
        trigger={<button>Open</button>}
        title="Test Dialog"
        actions={<button>OK</button>}
      >
        Content
      </Dialog>
    );
    
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('renders close button from DialogClose', () => {
    render(
      <Dialog
        trigger={<button>Open</button>}
        title="Test"
        actions={
          <DialogClose asChild>
            <button>Close</button>
          </DialogClose>
        }
      >
        Content
      </Dialog>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByRole('button', { name: /close/i })).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(
      <Dialog
        trigger={<button>Open</button>}
        title="Test"
        actions={<button>OK</button>}
        className="my-dialog"
      >
        Content
      </Dialog>
    );
    
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByRole('dialog')).toHaveClass('my-dialog');
  });
});