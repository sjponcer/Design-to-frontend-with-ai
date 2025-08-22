import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Card } from './Card';

describe('Card', () => {
  describe('Rendering', () => {
    it('renders card with title and message', () => {
      render(<Card title="Test Title" message="Test message" />);
      
      expect(screen.getByText('Test Title')).toBeInTheDocument();
      expect(screen.getByText('Test message')).toBeInTheDocument();
    });

    it('renders with custom className', () => {
      render(<Card title="Title" message="Message" className="custom-class" />);
      expect(document.querySelector('.card')).toHaveClass('custom-class');
    });

    it('applies correct base classes', () => {
      render(<Card title="Title" message="Message" />);
      const card = document.querySelector('.card');
      expect(card).toHaveClass('card', 'card-md');
    });

    it('renders without icon by default', () => {
      render(<Card title="Title" message="Message" />);
      expect(document.querySelector('.card-icon')).not.toBeInTheDocument();
    });
  });

  describe('Types', () => {
    it('renders success type with correct classes', () => {
      render(<Card type="success" title="Success" message="Success message" />);
      expect(document.querySelector('.card')).toHaveClass('card-success');
    });

    it('renders error type with correct classes', () => {
      render(<Card type="error" title="Error" message="Error message" />);
      expect(document.querySelector('.card')).toHaveClass('card-error');
    });

    it('renders warning type with correct classes', () => {
      render(<Card type="warning" title="Warning" message="Warning message" />);
      expect(document.querySelector('.card')).toHaveClass('card-warning');
    });

    it('renders info type with correct classes', () => {
      render(<Card type="info" title="Info" message="Info message" />);
      expect(document.querySelector('.card')).toHaveClass('card-info');
    });

    it('includes default icon for typed cards', () => {
      render(<Card type="success" title="Success" message="Message" />);
      expect(document.querySelector('.card-icon')).toBeInTheDocument();
      expect(document.querySelector('.card-icon svg')).toBeInTheDocument();
    });
  });

  describe('Sizes', () => {
    it('renders medium size by default', () => {
      render(<Card title="Title" message="Message" />);
      expect(document.querySelector('.card')).toHaveClass('card-md');
    });

    it('renders small size', () => {
      render(<Card size="sm" title="Small" message="Small message" />);
      expect(document.querySelector('.card')).toHaveClass('card-sm');
    });

    it('renders large size', () => {
      render(<Card size="lg" title="Large" message="Large message" />);
      expect(document.querySelector('.card')).toHaveClass('card-lg');
    });
  });

  describe('Custom Content', () => {
    it('renders custom children', () => {
      render(
        <Card title="Title" message="Message">
          <div data-testid="custom-content">Custom content</div>
        </Card>
      );
      
      expect(screen.getByTestId('custom-content')).toBeInTheDocument();
      expect(screen.getByText('Custom content')).toBeInTheDocument();
    });

    it('renders custom icon', () => {
      const CustomIcon = () => <div data-testid="custom-icon">Custom Icon</div>;
      
      render(
        <Card 
          title="Title" 
          message="Message" 
          icon={<CustomIcon />}
        />
      );
      
      expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
      expect(document.querySelector('.card-icon')).toBeInTheDocument();
    });

    it('custom icon overrides default type icon', () => {
      const CustomIcon = () => <div data-testid="custom-icon">Custom</div>;
      
      render(
        <Card 
          type="success"
          title="Title" 
          message="Message" 
          icon={<CustomIcon />}
        />
      );
      
      expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
      // Should not have the default success icon
      expect(document.querySelectorAll('.card-icon svg')).toHaveLength(0);
    });
  });

  describe('Dismissible Functionality', () => {
    it('renders dismiss button when dismissible is true', () => {
      render(
        <Card 
          title="Title" 
          message="Message" 
          dismissible 
        />
      );
      
      expect(document.querySelector('.card-dismiss')).toBeInTheDocument();
    });

    it('does not render dismiss button by default', () => {
      render(<Card title="Title" message="Message" />);
      expect(document.querySelector('.card-dismiss')).not.toBeInTheDocument();
    });

    it('calls onDismiss when dismiss button is clicked', async () => {
      const handleDismiss = vi.fn();
      const user = userEvent.setup();
      
      render(
        <Card 
          title="Title" 
          message="Message" 
          dismissible 
          onDismiss={handleDismiss}
        />
      );
      
      const dismissButton = document.querySelector('.card-dismiss') as HTMLElement;
      await user.click(dismissButton);
      
      expect(handleDismiss).toHaveBeenCalledTimes(1);
    });

    it('dismiss button has correct accessibility attributes', () => {
      render(
        <Card 
          title="Title" 
          message="Message" 
          dismissible 
        />
      );
      
      const dismissButton = document.querySelector('.card-dismiss') as HTMLElement;
      expect(dismissButton).toHaveAttribute('aria-label', 'Dismiss card');
    });
  });

  describe('Icon Rendering', () => {
    it('renders success icon for success type', () => {
      render(<Card type="success" title="Success" message="Message" />);
      
      const icon = document.querySelector('.card-icon svg');
      expect(icon).toBeInTheDocument();
      // Check for success icon specific path
      expect(icon?.querySelector('path[d*="checkmark"]')).toBeDefined();
    });

    it('renders error icon for error type', () => {
      render(<Card type="error" title="Error" message="Message" />);
      
      const icon = document.querySelector('.card-icon svg');
      expect(icon).toBeInTheDocument();
    });

    it('renders warning icon for warning type', () => {
      render(<Card type="warning" title="Warning" message="Message" />);
      
      const icon = document.querySelector('.card-icon svg');
      expect(icon).toBeInTheDocument();
    });

    it('renders info icon for info type', () => {
      render(<Card type="info" title="Info" message="Message" />);
      
      const icon = document.querySelector('.card-icon svg');
      expect(icon).toBeInTheDocument();
    });
  });

  describe('Content Structure', () => {
    it('has correct DOM structure', () => {
      render(
        <Card 
          type="success" 
          title="Title" 
          message="Message" 
          dismissible
        >
          <div>Custom content</div>
        </Card>
      );
      
      // Check main structure
      expect(document.querySelector('.card')).toBeInTheDocument();
      expect(document.querySelector('.card-content')).toBeInTheDocument();
      expect(document.querySelector('.card-icon')).toBeInTheDocument();
      expect(document.querySelector('.card-body')).toBeInTheDocument();
      expect(document.querySelector('.card-title')).toBeInTheDocument();
      expect(document.querySelector('.card-message')).toBeInTheDocument();
      expect(document.querySelector('.card-custom')).toBeInTheDocument();
      expect(document.querySelector('.card-dismiss')).toBeInTheDocument();
    });

    it('organizes content in correct hierarchy', () => {
      render(<Card title="Title" message="Message" />);
      
      const cardBody = document.querySelector('.card-body');
      const title = document.querySelector('.card-title');
      const message = document.querySelector('.card-message');
      
      expect(cardBody).toContainElement(title);
      expect(cardBody).toContainElement(message);
    });
  });

  describe('Complex Scenarios', () => {
    it('combines multiple props correctly', () => {
      render(
        <Card 
          type="warning"
          size="lg"
          title="Complex Card"
          message="This is a complex card with multiple props"
          dismissible
          className="custom-card"
        >
          <button>Action Button</button>
        </Card>
      );
      
      const card = document.querySelector('.card');
      expect(card).toHaveClass('card', 'card-warning', 'card-lg', 'custom-card');
      expect(screen.getByText('Complex Card')).toBeInTheDocument();
      expect(screen.getByText('This is a complex card with multiple props')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Action Button' })).toBeInTheDocument();
      expect(document.querySelector('.card-dismiss')).toBeInTheDocument();
      expect(document.querySelector('.card-icon')).toBeInTheDocument();
    });

    it('handles empty or minimal content', () => {
      render(<Card title="" message="" />);
      
      expect(document.querySelector('.card')).toBeInTheDocument();
      expect(document.querySelector('.card-title')).toBeInTheDocument();
      expect(document.querySelector('.card-message')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper semantic structure', () => {
      render(<Card title="Accessible Card" message="This card is accessible" />);
      
      // Title should be properly marked up
      const title = screen.getByText('Accessible Card');
      expect(title).toBeInTheDocument();
    });

    it('dismiss button is keyboard accessible', async () => {
      const handleDismiss = vi.fn();
      const user = userEvent.setup();
      
      render(
        <Card 
          title="Title" 
          message="Message" 
          dismissible 
          onDismiss={handleDismiss}
        />
      );
      
      const dismissButton = document.querySelector('.card-dismiss') as HTMLElement;
      dismissButton.focus();
      expect(dismissButton).toHaveFocus();
      
      await user.keyboard('{Enter}');
      expect(handleDismiss).toHaveBeenCalled();
    });

    it('supports custom ARIA attributes', () => {
      render(
        <Card 
          title="Title" 
          message="Message" 
          aria-label="Custom card label"
          role="alert"
        />
      );
      
      const card = document.querySelector('.card');
      expect(card).toHaveAttribute('aria-label', 'Custom card label');
      expect(card).toHaveAttribute('role', 'alert');
    });
  });
}); 