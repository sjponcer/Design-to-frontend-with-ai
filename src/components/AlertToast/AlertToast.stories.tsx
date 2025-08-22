import type { Meta, StoryObj } from '@storybook/react';
import { AlertToast } from './AlertToast';

const meta: Meta<typeof AlertToast> = {
  title: 'Components/AlertToast',
  component: AlertToast,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['success', 'warning', 'danger', 'info'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    dismissible: {
      control: { type: 'boolean' },
    },
    showIcon: {
      control: { type: 'boolean' },
    },
    message: {
      control: { type: 'text' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    type: 'info',
    message: 'This is an informational message',
    size: 'md',
    dismissible: false,
    showIcon: true,
  },
};

export const Success: Story = {
  args: {
    type: 'success',
    message: 'Success! Your action was completed successfully.',
    size: 'md',
    dismissible: true,
    showIcon: true,
  },
};

export const Warning: Story = {
  args: {
    type: 'warning',
    message: 'Warning! Please review your input before proceeding.',
    size: 'md',
    dismissible: true,
    showIcon: true,
  },
};

export const Danger: Story = {
  args: {
    type: 'danger',
    message: 'Danger! An error occurred while processing your request.',
    size: 'md',
    dismissible: true,
    showIcon: true,
  },
};

export const Info: Story = {
  args: {
    type: 'info',
    message: 'Info: Here is some helpful information for you.',
    size: 'md',
    dismissible: true,
    showIcon: true,
  },
};

export const SizeVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
      <AlertToast
        type="success"
        message="Small toast message"
        size="sm"
        dismissible={true}
      />
      <AlertToast
        type="warning"
        message="Medium toast message"
        size="md"
        dismissible={true}
      />
      <AlertToast
        type="danger"
        message="Large toast message"
        size="lg"
        dismissible={true}
      />
    </div>
  ),
};

export const TypeVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
      <AlertToast
        type="success"
        message="Success! Your action was completed successfully."
        dismissible={true}
      />
      <AlertToast
        type="warning"
        message="Warning! Please review your input before proceeding."
        dismissible={true}
      />
      <AlertToast
        type="danger"
        message="Danger! An error occurred while processing your request."
        dismissible={true}
      />
      <AlertToast
        type="info"
        message="Info: Here is some helpful information for you."
        dismissible={true}
      />
    </div>
  ),
};

export const WithoutIcon: Story = {
  args: {
    type: 'success',
    message: 'Toast message without icon',
    showIcon: false,
    dismissible: true,
  },
};

export const WithoutDismiss: Story = {
  args: {
    type: 'info',
    message: 'Toast message without dismiss button',
    dismissible: false,
  },
};

export const CustomContent: Story = {
  args: {
    type: 'success',
    dismissible: true,
    children: (
      <div>
        <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>Custom Title</div>
        <div>This is custom content with multiple lines and formatting.</div>
      </div>
    ),
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
      <AlertToast
        type="success"
        message="Success!"
        size="sm"
        dismissible={true}
      />
      <AlertToast
        type="warning"
        message="Warning!"
        size="md"
        dismissible={true}
      />
      <AlertToast
        type="danger"
        message="Danger!"
        size="lg"
        dismissible={true}
      />
    </div>
  ),
};
