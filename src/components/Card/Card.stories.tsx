import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['success', 'error', 'warning', 'info'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    showIcon: {
      control: { type: 'boolean' },
    },
    dismissible: {
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    type: 'success',
    title: 'Success!',
    message: 'Your action was completed successfully.',
  },
};

export const Error: Story = {
  args: {
    type: 'error',
    title: 'Error',
    message: 'Something went wrong. Please try again.',
  },
};

export const Warning: Story = {
  args: {
    type: 'warning',
    title: 'Warning',
    message: 'Please review your input before proceeding.',
  },
};

export const Info: Story = {
  args: {
    type: 'info',
    title: 'Information',
    message: 'Here is some important information for you.',
  },
};

export const WithoutIcon: Story = {
  args: {
    type: 'success',
    title: 'Success without icon',
    message: 'This card does not display an icon.',
    showIcon: false,
  },
};

export const Dismissible: Story = {
  args: {
    type: 'warning',
    title: 'Dismissible Card',
    message: 'You can close this card by clicking the X button.',
    dismissible: true,
    onDismiss: () => alert('Card dismissed!'),
  },
};

export const Small: Story = {
  args: {
    type: 'info',
    title: 'Small Card',
    message: 'This is a small-sized card.',
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    type: 'error',
    title: 'Large Card',
    message: 'This is a large-sized card with more prominent styling.',
    size: 'lg',
  },
};

export const OnlyMessage: Story = {
  args: {
    type: 'success',
    message: 'This card only has a message without a title.',
  },
};

export const CustomContent: Story = {
  args: {
    type: 'info',
    title: 'Custom Content',
    children: (
      <div>
        <p>This card contains custom content:</p>
        <ul style={{ margin: '8px 0', paddingLeft: '20px' }}>
          <li>Custom list item 1</li>
          <li>Custom list item 2</li>
          <li>Custom list item 3</li>
        </ul>
        <button style={{ 
          background: '#3b82f6', 
          color: 'white', 
          border: 'none', 
          padding: '6px 12px', 
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Action Button
        </button>
      </div>
    ),
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Card type="success" title="Success" message="Operation completed successfully." />
      <Card type="error" title="Error" message="Something went wrong." />
      <Card type="warning" title="Warning" message="Please proceed with caution." />
      <Card type="info" title="Information" message="Here's some useful information." />
    </div>
  ),
}; 