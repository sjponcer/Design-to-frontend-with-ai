import React from 'react';
import clsx from 'clsx';
import { CheckCircle, AlertTriangle, XCircle, X } from '../../icons';
import { getIconSize } from '../../icons';
import './AlertToast.css';

export interface AlertToastProps {
  /**
   * The type of alert toast to display
   */
  type?: 'success' | 'warning' | 'danger' | 'info';
  /**
   * The message content of the toast
   */
  message?: string;
  /**
   * Custom content for the toast
   */
  children?: React.ReactNode;
  /**
   * Whether the toast can be dismissed
   */
  dismissible?: boolean;
  /**
   * Callback when the toast is dismissed
   */
  onDismiss?: () => void;
  /**
   * The size of the toast
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Whether to show an icon
   */
  showIcon?: boolean;
  /**
   * Additional CSS classes
   */
  className?: string;
}

const getIcon = (type: AlertToastProps['type'], size: AlertToastProps['size'] = 'md') => {
  const iconSize = getIconSize(size);
  
  switch (type) {
    case 'success':
      return <CheckCircle size={iconSize} />;
    case 'warning':
      return <AlertTriangle size={iconSize} />;
    case 'danger':
      return <XCircle size={iconSize} />;
    case 'info':
      return <AlertTriangle size={iconSize} />;
    default:
      return null;
  }
};

export const AlertToast: React.FC<AlertToastProps> = ({
  type = 'info',
  message,
  children,
  dismissible = false,
  onDismiss,
  size = 'md',
  showIcon = true,
  className,
}) => {
  return (
    <div
      className={clsx(
        'alert-toast',
        `alert-toast-${type}`,
        `alert-toast-${size}`,
        className
      )}
      role="alert"
      aria-live="polite"
    >
      <div className="alert-toast-content">
        {showIcon && (
          <div className="alert-toast-icon">
            {getIcon(type, size)}
          </div>
        )}
        
        <div className="alert-toast-body">
          {message && <div className="alert-toast-message">{message}</div>}
          {children && <div className="alert-toast-custom">{children}</div>}
        </div>
        
        {dismissible && (
          <button
            className="alert-toast-dismiss"
            onClick={onDismiss}
            aria-label="Dismiss alert"
            type="button"
          >
            <X size={getIconSize(size === 'lg' ? 'md' : 'sm')} />
          </button>
        )}
      </div>
    </div>
  );
};
