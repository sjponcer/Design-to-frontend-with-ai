# Color Palette Documentation

This document outlines the comprehensive color system used throughout the UI library.

## Overview

The color palette is built using CSS custom properties (CSS variables) to enable consistent theming and easy customization across all components.

## Color Categories

### Primary Colors
Used for main brand elements, primary buttons, links, and focus states.
```css
--color-primary-500: #3b82f6  /* Main brand color */
--color-primary-600: #2563eb  /* Hover/active states */
```

### Semantic Colors

#### Success (Green)
```css
--color-success-500: #22c55e  /* Main success color */
--color-success-600: #16a34a  /* Darker success */
--color-success-50: #f0fdf4   /* Light success background */
```

#### Warning (Amber/Orange)
```css
--color-warning-500: #f59e0b  /* Main warning color */
--color-warning-600: #d97706  /* Darker warning */
--color-warning-50: #fffbeb   /* Light warning background */
```

#### Danger/Error (Red)
```css
--color-danger-500: #ef4444   /* Main danger color */
--color-danger-600: #dc2626   /* Darker danger */
--color-danger-50: #fef2f2    /* Light danger background */
```

#### Info (Blue)
```css
--color-info-500: #3b82f6     /* Main info color */
--color-info-600: #2563eb     /* Darker info */
--color-info-50: #eff6ff      /* Light info background */
```

### Neutral/Gray Colors
Used for text, borders, backgrounds, and subtle UI elements.
```css
--color-gray-50: #f9fafb      /* Lightest gray */
--color-gray-300: #d1d5db     /* Border color */
--color-gray-500: #6b7280     /* Muted text */
--color-gray-700: #374151     /* Secondary text */
--color-gray-900: #111827     /* Primary text */
```

## Component-Specific Aliases

### Text Colors
```css
--color-text-primary: var(--color-gray-900)    /* Main text */
--color-text-secondary: var(--color-gray-700)  /* Secondary text */
--color-text-muted: var(--color-gray-500)      /* Muted text */
--color-text-disabled: var(--color-gray-400)   /* Disabled text */
--color-text-inverse: #ffffff                  /* White text */
```

### Background Colors
```css
--color-background-primary: #ffffff            /* Main background */
--color-background-secondary: var(--color-gray-50)  /* Secondary background */
--color-background-disabled: var(--color-gray-100)  /* Disabled background */
```

### Border Colors
```css
--color-border-primary: var(--color-gray-300)    /* Default border */
--color-border-secondary: var(--color-gray-200)  /* Subtle border */
--color-border-focus: var(--color-primary-500)   /* Focus border */
```

## Usage Examples

### In Components
```css
.my-component {
  background-color: var(--color-background-primary);
  border: 1px solid var(--color-border-primary);
  color: var(--color-text-primary);
}

.my-component:focus {
  border-color: var(--color-border-focus);
  box-shadow: var(--focus-ring);
}
```

### Button Variants
```css
.button-primary {
  background-color: var(--color-button-primary-bg);
  border-color: var(--color-button-primary-border);
  color: var(--color-button-primary-text);
}

.button-primary:hover {
  background-color: var(--color-button-primary-bg-hover);
  border-color: var(--color-button-primary-border-hover);
}
```

### Alert Types
```css
.alert-success {
  background-color: var(--color-alert-success-bg);
  border-color: var(--color-alert-success-border);
  color: var(--color-alert-success-text);
}
```

## Design Tokens

### Shadows
```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-base: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
```

### Border Radius
```css
--radius-sm: 4px;    /* Small radius */
--radius-base: 6px;  /* Default radius */
--radius-md: 8px;    /* Medium radius */
--radius-lg: 12px;   /* Large radius */
```

### Transitions
```css
--transition-fast: 0.15s ease;  /* Quick interactions */
--transition-base: 0.2s ease;   /* Default transition */
--transition-slow: 0.3s ease;   /* Slower animations */
```

### Spacing
```css
--spacing-1: 4px;    /* 0.25rem */
--spacing-2: 8px;    /* 0.5rem */
--spacing-3: 12px;   /* 0.75rem */
--spacing-4: 16px;   /* 1rem */
--spacing-5: 20px;   /* 1.25rem */
--spacing-6: 24px;   /* 1.5rem */
```

## Customization

To customize the color palette, override the CSS custom properties in your application:

```css
:root {
  /* Override primary color */
  --color-primary-500: #7c3aed;  /* Purple instead of blue */
  --color-primary-600: #6d28d9;
  
  /* Override success color */
  --color-success-500: #10b981;  /* Emerald instead of green */
  --color-success-600: #059669;
}
```

## Best Practices

1. **Use semantic aliases** instead of raw color values when possible
2. **Always use appropriate semantic colors**: Use success colors for success states, warning for warnings, etc.
3. **When exact color not available**, use the closest semantic equivalent from the palette
4. **Maintain contrast ratios** for accessibility (minimum 4.5:1 for normal text)
5. **Test colors** in both light and dark themes if supporting multiple themes
6. **Use the appropriate color scale** (50 for backgrounds, 500 for main colors, 600+ for hover states)
7. **Keep color meaning consistent** across the application (red = danger, green = success, etc.)
8. **Avoid arbitrary colors** - stick to the defined palette for consistency

## Color Selection Guide

### For Component States
- **Success/Completion** → `--color-success-*` (Green)
- **Warning/Caution** → `--color-warning-*` (Amber)
- **Error/Danger** → `--color-danger-*` (Red)
- **Information** → `--color-info-*` (Blue)
- **Primary Actions** → `--color-primary-*` (Brand Blue)
- **Secondary/Neutral** → `--color-gray-*` (Gray)

## Accessibility

All color combinations in this palette meet WCAG 2.1 AA standards for color contrast when used as designed:

- **Text on backgrounds**: Primary text on white backgrounds provides excellent contrast
- **Interactive elements**: Focus states use sufficient contrast and additional visual indicators
- **Semantic colors**: Error, warning, and success states don't rely solely on color but also use icons and clear messaging 