import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';

const sampleOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4', disabled: true },
  { value: 'option5', label: 'Option 5' },
];

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: 'boolean',
    },
    label: {
      control: 'text',
    },
    helperText: {
      control: 'text',
    },
    error: {
      control: 'text',
    },
    placeholder: {
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    options: sampleOptions,
    placeholder: 'Select an option',
  },
};

export const WithLabel: Story = {
  args: {
    options: sampleOptions,
    label: 'Choose an option',
    placeholder: 'Select an option',
  },
};

export const WithHelperText: Story = {
  args: {
    options: sampleOptions,
    label: 'Choose an option',
    helperText: 'This is helper text to guide the user',
    placeholder: 'Select an option',
  },
};

export const WithError: Story = {
  args: {
    options: sampleOptions,
    label: 'Choose an option',
    error: 'This field is required',
    placeholder: 'Select an option',
  },
};

export const Small: Story = {
  args: {
    options: sampleOptions,
    size: 'sm',
    label: 'Small select',
    placeholder: 'Select an option',
  },
};

export const Medium: Story = {
  args: {
    options: sampleOptions,
    size: 'md',
    label: 'Medium select',
    placeholder: 'Select an option',
  },
};

export const Large: Story = {
  args: {
    options: sampleOptions,
    size: 'lg',
    label: 'Large select',
    placeholder: 'Select an option',
  },
};

export const Disabled: Story = {
  args: {
    options: sampleOptions,
    label: 'Disabled select',
    disabled: true,
    placeholder: 'Select an option',
  },
};

export const WithPreselectedValue: Story = {
  args: {
    options: sampleOptions,
    label: 'Preselected option',
    defaultValue: 'option2',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: '300px' }}>
      <Select 
        options={sampleOptions} 
        size="sm" 
        label="Small" 
        placeholder="Small select" 
      />
      <Select 
        options={sampleOptions} 
        size="md" 
        label="Medium" 
        placeholder="Medium select" 
      />
      <Select 
        options={sampleOptions} 
        size="lg" 
        label="Large" 
        placeholder="Large select" 
      />
      <Select 
        options={sampleOptions} 
        label="With Error" 
        error="This field is required" 
        placeholder="Select an option" 
      />
      <Select 
        options={sampleOptions} 
        label="Disabled" 
        disabled 
        placeholder="Disabled select" 
      />
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
}; 