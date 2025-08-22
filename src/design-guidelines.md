# Design System Guidelines

This document outlines the design principles and guidelines for the UI library to ensure consistency and maintainability.

## Color Usage Guidelines

### Semantic Color Priority
Always use semantic colors from the color palette when available:

1. **Use semantic colors first**: `success`, `warning`, `danger`, `info`
2. **Use similar colors when exact match not available**: If a specific color isn't in the palette, use the closest semantic equivalent
3. **Avoid arbitrary colors**: Don't use random hex values or colors outside the defined palette

### Color Mapping Rules

#### Component Types → Colors
- **Success states** → `var(--color-success-*)` (Green)
- **Warning states** → `var(--color-warning-*)` (Amber/Orange)  
- **Error/Danger states** → `var(--color-danger-*)` (Red)
- **Info states** → `var(--color-info-*)` (Blue)
- **Primary actions** → `var(--color-primary-*)` (Brand blue)
- **Secondary actions** → `var(--color-gray-*)` (Neutral)

#### Examples
```css
/* ✅ CORRECT - Using semantic colors */
.toast-success {
  background-color: var(--color-success-500);
  border-color: var(--color-success-600);
}

.card-warning {
  background-color: var(--color-warning-50);
  border-color: var(--color-warning-200);
  color: var(--color-warning-800);
}

/* ❌ INCORRECT - Using generic colors for semantic states */
.toast-success {
  background-color: var(--color-primary-500); /* Should use success green */
}

.card-error {
  background-color: var(--color-gray-500); /* Should use danger red */
}
```

### Color Scale Usage
- **50-100**: Very light backgrounds
- **200-300**: Light backgrounds, subtle borders
- **400-500**: Main/default color
- **600-700**: Hover states, emphasis
- **800-900**: High contrast text, dark themes

## Component Design Principles

### Consistency Rules
1. **Size variants**: All interactive components should have `sm`, `md`, `lg` sizes
2. **Type variants**: Use semantic types (`success`, `warning`, `danger`, `info`) consistently
3. **Dismissible pattern**: Use consistent dismiss button placement and behavior
4. **Icon usage**: Use Lucide React icons from `src/icons/index.ts` for all semantic states

### CSS Naming Conventions
1. **Semantic naming**: Use `.component-name`, `.component-variant`
2. **No BEM notation**: Avoid `__` and `--` separators
3. **Size modifiers**: `.component-sm`, `.component-md`, `.component-lg`
4. **State modifiers**: `.component-success`, `.component-error`, etc.

### Accessibility Requirements
1. **ARIA roles**: Use appropriate roles (`alert`, `button`, etc.)
2. **Keyboard navigation**: Ensure all interactive elements are keyboard accessible
3. **Focus indicators**: Use consistent focus ring styles
4. **Color contrast**: Maintain WCAG AA compliance (4.5:1 minimum)
5. **Screen readers**: Provide meaningful labels and descriptions

### Responsive Design
1. **Mobile-first**: Design for mobile, enhance for desktop
2. **Breakpoints**: Use consistent breakpoint at 640px for mobile
3. **Flexible sizing**: Use relative units and flexible layouts
4. **Touch targets**: Ensure minimum 44px touch targets on mobile

## Component-Specific Guidelines

### Notifications (Toast, Card)
- **Toast**: Temporary, positioned notifications (corners)
- **Card**: Persistent informational containers

### Form Elements
- **Consistent labeling**: Always provide labels for accessibility
- **Error patterns**: Use red colors and clear error messages
- **Helper text**: Provide guidance with muted text
- **Validation**: Show validation states clearly

### Interactive Elements
- **Hover states**: Provide visual feedback on hover
- **Loading states**: Show loading indicators for async actions
- **Disabled states**: Clear visual indication when disabled
- **Focus states**: Consistent focus ring for keyboard navigation

## Code Quality Standards

### TypeScript
- **Interface definitions**: Export all prop interfaces
- **JSDoc comments**: Document all props with descriptions
- **Default values**: Specify defaults in interface and component
- **Type safety**: Use strict typing, avoid `any`

### CSS
- **CSS Variables**: Use custom properties for theming
- **Transitions**: Use design token transitions (`--transition-base`)
- **Spacing**: Use spacing scale (`--spacing-*`)
- **Border radius**: Use radius scale (`--radius-*`)

### Storybook
- **Comprehensive stories**: Cover all variants and states
- **Controls**: Provide meaningful controls for all props
- **Documentation**: Include usage examples and best practices
- **Edge cases**: Test with long text, edge cases

## Testing Requirements

All components must be thoroughly tested following the comprehensive testing standards established by the Button component.

### Testing Coverage Standards

Each component must include tests for:

#### **Core Functionality (Required)**
- **Rendering** - Basic rendering, custom className, base classes
- **Variants** - All component variants (primary, secondary, etc.)
- **Sizes** - All size variants (sm, md, lg)
- **States** - All states (disabled, loading, active, etc.)
- **Props** - All component-specific props and their combinations
- **Event Handling** - User interactions (click, keyboard, hover)
- **HTML Attributes** - Standard HTML attributes and ARIA support

#### **Advanced Testing (Required)**
- **Complex Scenarios** - Multiple props combinations
- **Edge Cases** - Empty content, minimal props, error states
- **Accessibility** - Keyboard navigation, focus management, ARIA compliance
- **Content Structure** - DOM hierarchy and semantic markup
- **Custom Content** - Children rendering, custom icons from icon library

#### **Component-Specific Testing**
- **Dismissible components** - onDismiss callbacks, dismiss button behavior
- **Form elements** - Validation, error states, onChange events
- **Interactive elements** - Hover states, focus states, loading states
- **Typed components** - Success, warning, danger, info variants with proper styling

### Test File Requirements

#### **File Structure**
```
src/components/ComponentName/
├── ComponentName.tsx
├── ComponentName.css
├── ComponentName.test.tsx    ← Required
├── ComponentName.stories.tsx
└── index.ts
```

#### **Test Organization**
Tests must be organized in logical `describe` blocks:
```typescript
describe('ComponentName', () => {
  describe('Rendering', () => { /* ... */ });
  describe('Variants', () => { /* ... */ });
  describe('Sizes', () => { /* ... */ });
  describe('States', () => { /* ... */ });
  describe('Event Handling', () => { /* ... */ });
  describe('HTML Attributes', () => { /* ... */ });
  describe('Complex Scenarios', () => { /* ... */ });
  describe('Accessibility', () => { /* ... */ });
});
```

#### **Test Quality Standards**
- **Use meaningful test names** - Describe what is being tested
- **Test user interactions** - Use `@testing-library/user-event` for realistic interactions
- **Mock functions** - Use `vi.fn()` for callback testing
- **Check CSS classes** - Verify proper class application
- **Accessibility testing** - Test ARIA attributes, keyboard navigation, focus states
- **Edge case coverage** - Test error conditions and boundary cases

#### **Required Testing Utilities**
```typescript
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
```

### Testing Examples

#### **Basic Component Test Structure**
```typescript
describe('ComponentName', () => {
  it('renders with required props', () => {
    render(<ComponentName title="Test" />);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  it('applies correct CSS classes', () => {
    render(<ComponentName variant="primary" size="lg" />);
    expect(screen.getByRole('...')).toHaveClass(
      'component-name',
      'component-name--primary', 
      'component-name--lg'
    );
  });

  it('handles user interactions', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    
    render(<ComponentName onClick={handleClick} />);
    await user.click(screen.getByRole('button'));
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Test Commands
- `npm run test` - Run tests in watch mode
- `npm run test:run` - Run tests once
- `npm run test:ui` - Visual test interface
- `npm run test:coverage` - Generate coverage report

### Coverage Requirements
- **Minimum 90% code coverage** for all component files
- **100% coverage** for critical user interactions
- **All props and variants** must be tested
- **All accessibility features** must be verified

## Implementation Checklist

Before completing any component:

- [ ] Uses appropriate semantic colors from palette
- [ ] Includes all size variants (sm, md, lg)
- [ ] Includes all relevant type variants
- [ ] Follows semantic CSS naming convention
- [ ] Includes proper TypeScript interfaces with JSDoc
- [ ] **Has comprehensive unit tests following Button component standards**
- [ ] **Achieves minimum 90% test coverage**
- [ ] **Tests all user interactions and accessibility features**
- [ ] Has comprehensive Storybook stories
- [ ] Meets accessibility requirements
- [ ] Is responsive and mobile-friendly
- [ ] Uses design tokens (spacing, radius, transitions)
- [ ] Updated in AI usage guide
- [ ] Added to component exports

## When to Break the Rules

Sometimes rules need exceptions. Document why:

1. **Performance reasons**: When strict adherence impacts performance
2. **Third-party constraints**: When external libraries require different patterns
3. **Accessibility improvements**: When breaking a rule improves accessibility
4. **User experience**: When the rule conflicts with better UX

Always document exceptions and the reasoning in code comments. 