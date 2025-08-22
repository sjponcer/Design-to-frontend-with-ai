import '@testing-library/jest-dom';

// Mock CSS imports
import { vi } from 'vitest';

// Mock CSS modules
vi.mock('*.css', () => ({}));

// Setup for CSS custom properties
Object.defineProperty(window, 'getComputedStyle', {
  value: () => ({
    getPropertyValue: (prop: string) => {
      // Mock CSS custom properties values
      const mockValues: Record<string, string> = {
        '--color-primary-500': '#3b82f6',
        '--color-success-500': '#22c55e',
        '--color-warning-500': '#f59e0b',
        '--color-danger-500': '#ef4444',
        '--color-text-inverse': '#ffffff',
        '--radius-base': '6px',
        '--spacing-2': '8px',
        '--spacing-3': '12px',
        '--spacing-4': '16px',
      };
      return mockValues[prop] || '';
    },
  }),
}); 