import React, { forwardRef } from 'react';
import clsx from 'clsx';
import './TextInput.css';

export interface TextInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * The label for the input
   */
  label?: string;
  /**
   * The error message to display
   */
  error?: string;
  /**
   * The helper text to display
   */
  helperText?: string;
  /**
   * The size of the input
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Whether the input should take full width
   */
  fullWidth?: boolean;
  /**
   * Icon to display at the start of the input
   */
  startIcon?: React.ReactNode;
  /**
   * Icon to display at the end of the input
   */
  endIcon?: React.ReactNode;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(({
  label,
  error,
  helperText,
  size = 'md',
  fullWidth = false,
  startIcon,
  endIcon,
  className,
  id,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const hasError = Boolean(error);

  return (
    <div className={clsx(
      'ui-text-input',
      {
        'ui-text-input--full-width': fullWidth,
        'ui-text-input--error': hasError,
      },
      className
    )}>
      {label && (
        <label htmlFor={inputId} className="ui-text-input__label">
          {label}
        </label>
      )}
      
      <div className={clsx(
        'ui-text-input__wrapper',
        `ui-text-input__wrapper--${size}`,
        {
          'ui-text-input__wrapper--with-start-icon': startIcon,
          'ui-text-input__wrapper--with-end-icon': endIcon,
        }
      )}>
        {startIcon && (
          <span className="ui-text-input__icon ui-text-input__icon--start">
            {startIcon}
          </span>
        )}
        
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'ui-text-input__field',
            `ui-text-input__field--${size}`
          )}
          {...props}
        />
        
        {endIcon && (
          <span className="ui-text-input__icon ui-text-input__icon--end">
            {endIcon}
          </span>
        )}
      </div>
      
      {(error || helperText) && (
        <div className={clsx(
          'ui-text-input__message',
          {
            'ui-text-input__message--error': hasError,
          }
        )}>
          {error || helperText}
        </div>
      )}
    </div>
  );
}); 