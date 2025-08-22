import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

const ColorSwatch: React.FC<{ 
  name: string; 
  variable: string; 
  value: string; 
  textColor?: string;
}> = ({ name, variable, value, textColor = '#000' }) => (
  <div
    style={{
      backgroundColor: `var(${variable})`,
      color: textColor,
      padding: '16px',
      borderRadius: '8px',
      border: '1px solid var(--color-border-primary)',
      textAlign: 'center',
      minHeight: '80px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}
  >
    <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{name}</div>
    <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '4px' }}>{variable}</div>
    <div style={{ fontSize: '11px', opacity: 0.6, marginTop: '2px' }}>{value}</div>
  </div>
);

const ColorGrid: React.FC<{ children: React.ReactNode; title: string }> = ({ children, title }) => (
  <div style={{ marginBottom: '32px' }}>
    <h3 style={{ marginBottom: '16px', color: 'var(--color-text-primary)' }}>{title}</h3>
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
      gap: '12px' 
    }}>
      {children}
    </div>
  </div>
);

const ColorPaletteShowcase: React.FC = () => (
  <div style={{ padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
    <h1 style={{ color: 'var(--color-text-primary)', marginBottom: '24px' }}>
      UI Library Color Palette
    </h1>
    
    <ColorGrid title="Primary Colors">
      <ColorSwatch name="Primary 50" variable="--color-primary-50" value="#eff6ff" />
      <ColorSwatch name="Primary 100" variable="--color-primary-100" value="#dbeafe" />
      <ColorSwatch name="Primary 200" variable="--color-primary-200" value="#bfdbfe" />
      <ColorSwatch name="Primary 300" variable="--color-primary-300" value="#93c5fd" />
      <ColorSwatch name="Primary 400" variable="--color-primary-400" value="#60a5fa" />
      <ColorSwatch name="Primary 500" variable="--color-primary-500" value="#3b82f6" textColor="#fff" />
      <ColorSwatch name="Primary 600" variable="--color-primary-600" value="#2563eb" textColor="#fff" />
      <ColorSwatch name="Primary 700" variable="--color-primary-700" value="#1d4ed8" textColor="#fff" />
      <ColorSwatch name="Primary 800" variable="--color-primary-800" value="#1e40af" textColor="#fff" />
      <ColorSwatch name="Primary 900" variable="--color-primary-900" value="#1e3a8a" textColor="#fff" />
    </ColorGrid>

    <ColorGrid title="Success Colors">
      <ColorSwatch name="Success 50" variable="--color-success-50" value="#f0fdf4" />
      <ColorSwatch name="Success 100" variable="--color-success-100" value="#dcfce7" />
      <ColorSwatch name="Success 200" variable="--color-success-200" value="#bbf7d0" />
      <ColorSwatch name="Success 300" variable="--color-success-300" value="#86efac" />
      <ColorSwatch name="Success 400" variable="--color-success-400" value="#4ade80" />
      <ColorSwatch name="Success 500" variable="--color-success-500" value="#22c55e" textColor="#fff" />
      <ColorSwatch name="Success 600" variable="--color-success-600" value="#16a34a" textColor="#fff" />
      <ColorSwatch name="Success 700" variable="--color-success-700" value="#15803d" textColor="#fff" />
      <ColorSwatch name="Success 800" variable="--color-success-800" value="#166534" textColor="#fff" />
      <ColorSwatch name="Success 900" variable="--color-success-900" value="#14532d" textColor="#fff" />
    </ColorGrid>

    <ColorGrid title="Warning Colors">
      <ColorSwatch name="Warning 50" variable="--color-warning-50" value="#fffbeb" />
      <ColorSwatch name="Warning 100" variable="--color-warning-100" value="#fef3c7" />
      <ColorSwatch name="Warning 200" variable="--color-warning-200" value="#fde68a" />
      <ColorSwatch name="Warning 300" variable="--color-warning-300" value="#fcd34d" />
      <ColorSwatch name="Warning 400" variable="--color-warning-400" value="#fbbf24" />
      <ColorSwatch name="Warning 500" variable="--color-warning-500" value="#f59e0b" textColor="#fff" />
      <ColorSwatch name="Warning 600" variable="--color-warning-600" value="#d97706" textColor="#fff" />
      <ColorSwatch name="Warning 700" variable="--color-warning-700" value="#b45309" textColor="#fff" />
      <ColorSwatch name="Warning 800" variable="--color-warning-800" value="#92400e" textColor="#fff" />
      <ColorSwatch name="Warning 900" variable="--color-warning-900" value="#78350f" textColor="#fff" />
    </ColorGrid>

    <ColorGrid title="Danger Colors">
      <ColorSwatch name="Danger 50" variable="--color-danger-50" value="#fef2f2" />
      <ColorSwatch name="Danger 100" variable="--color-danger-100" value="#fee2e2" />
      <ColorSwatch name="Danger 200" variable="--color-danger-200" value="#fecaca" />
      <ColorSwatch name="Danger 300" variable="--color-danger-300" value="#fca5a5" />
      <ColorSwatch name="Danger 400" variable="--color-danger-400" value="#f87171" />
      <ColorSwatch name="Danger 500" variable="--color-danger-500" value="#ef4444" textColor="#fff" />
      <ColorSwatch name="Danger 600" variable="--color-danger-600" value="#dc2626" textColor="#fff" />
      <ColorSwatch name="Danger 700" variable="--color-danger-700" value="#b91c1c" textColor="#fff" />
      <ColorSwatch name="Danger 800" variable="--color-danger-800" value="#991b1b" textColor="#fff" />
      <ColorSwatch name="Danger 900" variable="--color-danger-900" value="#7f1d1d" textColor="#fff" />
    </ColorGrid>

    <ColorGrid title="Gray Colors">
      <ColorSwatch name="Gray 50" variable="--color-gray-50" value="#f9fafb" />
      <ColorSwatch name="Gray 100" variable="--color-gray-100" value="#f3f4f6" />
      <ColorSwatch name="Gray 200" variable="--color-gray-200" value="#e5e7eb" />
      <ColorSwatch name="Gray 300" variable="--color-gray-300" value="#d1d5db" />
      <ColorSwatch name="Gray 400" variable="--color-gray-400" value="#9ca3af" />
      <ColorSwatch name="Gray 500" variable="--color-gray-500" value="#6b7280" textColor="#fff" />
      <ColorSwatch name="Gray 600" variable="--color-gray-600" value="#4b5563" textColor="#fff" />
      <ColorSwatch name="Gray 700" variable="--color-gray-700" value="#374151" textColor="#fff" />
      <ColorSwatch name="Gray 800" variable="--color-gray-800" value="#1f2937" textColor="#fff" />
      <ColorSwatch name="Gray 900" variable="--color-gray-900" value="#111827" textColor="#fff" />
    </ColorGrid>

    <ColorGrid title="Semantic Aliases">
      <ColorSwatch name="Text Primary" variable="--color-text-primary" value="var(--color-gray-900)" textColor="#fff" />
      <ColorSwatch name="Text Secondary" variable="--color-text-secondary" value="var(--color-gray-700)" textColor="#fff" />
      <ColorSwatch name="Text Muted" variable="--color-text-muted" value="var(--color-gray-500)" textColor="#fff" />
      <ColorSwatch name="Background Primary" variable="--color-background-primary" value="#ffffff" />
      <ColorSwatch name="Background Secondary" variable="--color-background-secondary" value="var(--color-gray-50)" />
      <ColorSwatch name="Border Primary" variable="--color-border-primary" value="var(--color-gray-300)" />
      <ColorSwatch name="Border Focus" variable="--color-border-focus" value="var(--color-primary-500)" textColor="#fff" />
    </ColorGrid>

    <ColorGrid title="Component Colors - Buttons">
      <ColorSwatch name="Button Primary" variable="--color-button-primary-bg" value="var(--color-primary-500)" textColor="#fff" />
      <ColorSwatch name="Button Secondary" variable="--color-button-secondary-bg" value="var(--color-gray-500)" textColor="#fff" />
      <ColorSwatch name="Button Outline" variable="--color-button-outline-border" value="var(--color-primary-500)" />
      <ColorSwatch name="Button Ghost Hover" variable="--color-button-ghost-bg-hover" value="var(--color-gray-100)" />
    </ColorGrid>

    <ColorGrid title="Component Colors - Alerts">
      <ColorSwatch name="Alert Success" variable="--color-alert-success-bg" value="var(--color-success-500)" textColor="#fff" />
      <ColorSwatch name="Alert Warning" variable="--color-alert-warning-bg" value="var(--color-warning-500)" textColor="#fff" />
      <ColorSwatch name="Alert Danger" variable="--color-alert-danger-bg" value="var(--color-danger-500)" textColor="#fff" />
      <ColorSwatch name="Alert Info" variable="--color-alert-info-bg" value="var(--color-info-500)" textColor="#fff" />
    </ColorGrid>

    <ColorGrid title="Component Colors - Cards">
      <ColorSwatch name="Card Success" variable="--color-card-success-bg" value="var(--color-success-50)" />
      <ColorSwatch name="Card Warning" variable="--color-card-warning-bg" value="var(--color-warning-50)" />
      <ColorSwatch name="Card Error" variable="--color-card-error-bg" value="var(--color-danger-50)" />
      <ColorSwatch name="Card Info" variable="--color-card-info-bg" value="var(--color-info-50)" />
    </ColorGrid>
  </div>
);

const meta: Meta = {
  title: 'Design System/Color Palette',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Complete color palette used throughout the UI library with CSS custom properties for easy theming.'
      }
    }
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const AllColors: Story = {
  render: () => <ColorPaletteShowcase />,
}; 