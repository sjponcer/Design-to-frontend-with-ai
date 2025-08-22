import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AlertToast } from './AlertToast';

describe('AlertToast', () => {
  describe('Rendering', () => {
    it('renders with required props', () => {
      render(<AlertToast message="Test message" />);
      expect(screen.getByText('Test message')).toBeInTheDocument();
    });

    it('renders with custom className', () => {
      render(<AlertToast message="Test" className="custom-class" />);
      expect(screen.getByRole('alert')).toHaveClass('custom-class');
    });

    it('applies correct base classes', () => {
      render(<AlertToast message="Test" />);
      const alert = screen.getByRole('alert');
      expect(alert).toHaveClass('alert-toast', 'alert-toast-info', 'alert-toast-md');
    });

    it('renders without message when only children provided', () => {
      render(<AlertToast>Custom content</AlertToast>);
      expect(screen.getByText('Custom content')).toBeInTheDocument();
    });

    it('renders both message and children', () => {
      render(
        <AlertToast message="Main message">
          <div>Additional content</div>
        </AlertToast>
      );
      expect(screen.getByText('Main message')).toBeInTheDocument();
      expect(screen.getByText('Additional content')).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('applies success variant classes', () => {
      render(<AlertToast type="success" message="Success" />);
      expect(screen.getByRole('alert')).toHaveClass('alert-toast-success');
    });

    it('applies warning variant classes', () => {
      render(<AlertToast type="warning" message="Warning" />);
      expect(screen.getByRole('alert')).toHaveClass('alert-toast-warning');
    });

    it('applies danger variant classes', () => {
      render(<AlertToast type="danger" message="Danger" />);
      expect(screen.getByRole('alert')).toHaveClass('alert-toast-danger');
    });

    it('applies info variant classes', () => {
      render(<AlertToast type="info" message="Info" />);
      expect(screen.getByRole('alert')).toHaveClass('alert-toast-info');
    });

    it('defaults to info variant when no type provided', () => {
      render(<AlertToast message="Default" />);
      expect(screen.getByRole('alert')).toHaveClass('alert-toast-info');
    });
  });

  describe('Sizes', () => {
    it('applies small size classes', () => {
      render(<AlertToast size="sm" message="Small" />);
      expect(screen.getByRole('alert')).toHaveClass('alert-toast-sm');
    });

    it('applies medium size classes', () => {
      render(<AlertToast size="md" message="Medium" />);
      expect(screen.getByRole('alert')).toHaveClass('alert-toast-md');
    });

    it('applies large size classes', () => {
      render(<AlertToast size="lg" message="Large" />);
      expect(screen.getByRole('alert')).toHaveClass('alert-toast-lg');
    });

    it('defaults to medium size when no size provided', () => {
      render(<AlertToast message="Default" />);
      expect(screen.getByRole('alert')).toHaveClass('alert-toast-md');
    });
  });

  describe('States', () => {
    it('shows dismiss button when dismissible is true', () => {
      render(<AlertToast dismissible={true} message="Dismissible" />);
      expect(screen.getByRole('button', { name: /dismiss alert/i })).toBeInTheDocument();
    });

    it('does not show dismiss button when dismissible is false', () => {
      render(<AlertToast dismissible={false} message="Not dismissible" />);
      expect(screen.queryByRole('button', { name: /dismiss alert/i })).not.toBeInTheDocument();
    });

    it('defaults to not dismissible', () => {
      render(<AlertToast message="Default" />);
      expect(screen.queryByRole('button', { name: /dismiss alert/i })).not.toBeInTheDocument();
    });

    it('shows icon when showIcon is true', () => {
      render(<AlertToast showIcon={true} message="With icon" />);
      expect(screen.getByRole('alert').querySelector('.alert-toast-icon')).toBeInTheDocument();
    });

    it('does not show icon when showIcon is false', () => {
      render(<AlertToast showIcon={false} message="Without icon" />);
      expect(screen.getByRole('alert').querySelector('.alert-toast-icon')).not.toBeInTheDocument();
    });

    it('defaults to showing icon', () => {
      render(<AlertToast message="Default" />);
      expect(screen.getByRole('alert').querySelector('.alert-toast-icon')).toBeInTheDocument();
    });
  });

  describe('Event Handling', () => {
    it('calls onDismiss when dismiss button is clicked', async () => {
      const handleDismiss = vi.fn();
      const user = userEvent.setup();
      
      render(<AlertToast dismissible={true} onDismiss={handleDismiss} message="Test" />);
      await user.click(screen.getByRole('button', { name: /dismiss alert/i }));
      
      expect(handleDismiss).toHaveBeenCalledTimes(1);
    });

    it('calls onDismiss when dismiss button is pressed with Enter key', async () => {
      const handleDismiss = vi.fn();
      const user = userEvent.setup();
      
      render(<AlertToast dismissible={true} onDismiss={handleDismiss} message="Test" />);
      const dismissButton = screen.getByRole('button', { name: /dismiss alert/i });
      dismissButton.focus();
      await user.keyboard('{Enter}');
      
      expect(handleDismiss).toHaveBeenCalledTimes(1);
    });

    it('calls onDismiss when dismiss button is pressed with Space key', async () => {
      const handleDismiss = vi.fn();
      const user = userEvent.setup();
      
      render(<AlertToast dismissible={true} onDismiss={handleDismiss} message="Test" />);
      const dismissButton = screen.getByRole('button', { name: /dismiss alert/i });
      dismissButton.focus();
      await user.keyboard(' ');
      
      expect(handleDismiss).toHaveBeenCalledTimes(1);
    });
  });

  describe('HTML Attributes', () => {
    it('has correct ARIA role', () => {
      render(<AlertToast message="Test" />);
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('has correct aria-live attribute', () => {
      render(<AlertToast message="Test" />);
      expect(screen.getByRole('alert')).toHaveAttribute('aria-live', 'polite');
    });

    it('dismiss button has correct type attribute', () => {
      render(<AlertToast dismissible={true} message="Test" />);
      expect(screen.getByRole('button', { name: /dismiss alert/i })).toHaveAttribute('type', 'button');
    });

    it('dismiss button has correct aria-label', () => {
      render(<AlertToast dismissible={true} message="Test" />);
      expect(screen.getByRole('button', { name: /dismiss alert/i })).toHaveAttribute('aria-label', 'Dismiss alert');
    });
  });

  describe('Complex Scenarios', () => {
    it('renders with all props combined', () => {
      render(
        <AlertToast
          type="success"
          size="lg"
          message="Complex toast"
          dismissible={true}
          showIcon={true}
          className="custom-class"
        />
      );
      
      const alert = screen.getByRole('alert');
      expect(alert).toHaveClass(
        'alert-toast',
        'alert-toast-success',
        'alert-toast-lg',
        'custom-class'
      );
      expect(screen.getByText('Complex toast')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /dismiss alert/i })).toBeInTheDocument();
      expect(alert.querySelector('.alert-toast-icon')).toBeInTheDocument();
    });

    it('handles empty message gracefully', () => {
      render(<AlertToast />);
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('handles long message text', () => {
      const longMessage = 'This is a very long message that should wrap properly and not break the layout of the toast component. It should handle text overflow gracefully.';
      render(<AlertToast message={longMessage} />);
      expect(screen.getByText(longMessage)).toBeInTheDocument();
    });

    it('handles complex children content', () => {
      render(
        <AlertToast>
          <div>
            <h3>Title</h3>
            <p>Paragraph content</p>
            <ul>
              <li>List item 1</li>
              <li>List item 2</li>
            </ul>
          </div>
        </AlertToast>
      );
      
      expect(screen.getByText('Title')).toBeInTheDocument();
      expect(screen.getByText('Paragraph content')).toBeInTheDocument();
      expect(screen.getByText('List item 1')).toBeInTheDocument();
      expect(screen.getByText('List item 2')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('is keyboard navigable', async () => {
      const handleDismiss = vi.fn();
      const user = userEvent.setup();
      
      render(<AlertToast dismissible={true} onDismiss={handleDismiss} message="Test" />);
      const dismissButton = screen.getByRole('button', { name: /dismiss alert/i });
      
      // Focus the button
      dismissButton.focus();
      expect(dismissButton).toHaveFocus();
      
      // Activate with Enter
      await user.keyboard('{Enter}');
      expect(handleDismiss).toHaveBeenCalledTimes(1);
    });

    it('has proper focus management', () => {
      render(<AlertToast dismissible={true} message="Test" />);
      const dismissButton = screen.getByRole('button', { name: /dismiss alert/i });
      
      dismissButton.focus();
      expect(dismissButton).toHaveFocus();
    });

    it('announces content to screen readers', () => {
      render(<AlertToast message="Important message" />);
      const alert = screen.getByRole('alert');
      
      expect(alert).toHaveAttribute('aria-live', 'polite');
      expect(alert).toHaveTextContent('Important message');
    });

    it('provides meaningful dismiss button label', () => {
      render(<AlertToast dismissible={true} message="Test" />);
      const dismissButton = screen.getByRole('button', { name: /dismiss alert/i });
      
      expect(dismissButton).toHaveAttribute('aria-label', 'Dismiss alert');
    });
  });

  describe('Content Structure', () => {
    it('has correct DOM hierarchy', () => {
      render(<AlertToast message="Test" dismissible={true} />);
      const alert = screen.getByRole('alert');
      
      expect(alert.querySelector('.alert-toast-content')).toBeInTheDocument();
      expect(alert.querySelector('.alert-toast-icon')).toBeInTheDocument();
      expect(alert.querySelector('.alert-toast-body')).toBeInTheDocument();
      expect(alert.querySelector('.alert-toast-message')).toBeInTheDocument();
      expect(alert.querySelector('.alert-toast-dismiss')).toBeInTheDocument();
    });

    it('renders message in correct element', () => {
      render(<AlertToast message="Test message" />);
      const messageElement = screen.getByRole('alert').querySelector('.alert-toast-message');
      expect(messageElement).toHaveTextContent('Test message');
    });

    it('renders custom content in correct element', () => {
      render(<AlertToast>Custom content</AlertToast>);
      const customElement = screen.getByRole('alert').querySelector('.alert-toast-custom');
      expect(customElement).toHaveTextContent('Custom content');
    });
  });

  describe('Custom Content', () => {
    it('renders React elements as children', () => {
      render(
        <AlertToast>
          <div data-testid="custom-element">Custom React element</div>
        </AlertToast>
      );
      expect(screen.getByTestId('custom-element')).toBeInTheDocument();
    });

    it('renders multiple children elements', () => {
      render(
        <AlertToast>
          <div>First child</div>
          <div>Second child</div>
          <span>Third child</span>
        </AlertToast>
      );
      
      expect(screen.getByText('First child')).toBeInTheDocument();
      expect(screen.getByText('Second child')).toBeInTheDocument();
      expect(screen.getByText('Third child')).toBeInTheDocument();
    });

    it('renders children with complex structure', () => {
      render(
        <AlertToast>
          <div>
            <h3>Title</h3>
            <p>Description</p>
            <button>Action</button>
          </div>
        </AlertToast>
      );
      
      expect(screen.getByText('Title')).toBeInTheDocument();
      expect(screen.getByText('Description')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument();
    });
  });
});
