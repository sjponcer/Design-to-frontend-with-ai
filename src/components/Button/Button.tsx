import React from 'react';
import clsx from 'clsx';
import './Button.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * The variant of the button
   */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  /**
   * The size of the button
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Whether the button should take full width
   */
  fullWidth?: boolean;
  /**
   * Whether the button is in loading state
   */
  loading?: boolean;
  /**
   * The content of the button
   */
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  className,
  children,
  disabled,
  ...props
}) => {
  return (
    <button
      className={clsx(
        'ui-button',
        `ui-button--${variant}`,
        `ui-button--${size}`,
        {
          'ui-button--full-width': fullWidth,
          'ui-button--loading': loading,
        },
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="ui-button__spinner" />}
      <span className={clsx('ui-button__content', { 'ui-button__content--loading': loading })}>
        {children}
      </span>
    </button>
  );
}; 