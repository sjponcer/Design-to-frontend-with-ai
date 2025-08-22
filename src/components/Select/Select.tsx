import React from 'react';
import clsx from 'clsx';
import './Select.css';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /**
   * Array of options for the select
   */
  options: SelectOption[];
  /**
   * The size of the select
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * The label for the select
   */
  label?: string;
  /**
   * Helper text displayed below the select
   */
  helperText?: string;
  /**
   * Error message to display
   */
  error?: string;
  /**
   * Placeholder text when no option is selected
   */
  placeholder?: string;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Whether the select is disabled
   */
  disabled?: boolean;
}

export const Select: React.FC<SelectProps> = ({
  options,
  size = 'md',
  label,
  helperText,
  error,
  placeholder,
  className,
  disabled = false,
  ...props
}) => {
  const selectId = React.useId();
  const hasError = Boolean(error);

  return (
    <div className={clsx('select-wrapper', className)}>
      {label && (
        <label htmlFor={selectId} className="select-label">
          {label}
        </label>
      )}
      
      <div className="select-container">
        <select
          id={selectId}
          className={clsx(
            'select',
            `select-${size}`,
            {
              'select-error': hasError,
              'select-disabled': disabled,
            }
          )}
          disabled={disabled}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        
        <div className="select-icon">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 4.5L6 7.5L9 4.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      
      {(error || helperText) && (
        <div className={clsx('select-helper', { 'select-helper-error': hasError })}>
          {error || helperText}
        </div>
      )}
    </div>
  );
}; 