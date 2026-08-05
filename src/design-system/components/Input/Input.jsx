import { forwardRef } from 'react';
import './Input.css';

/**
 * Input — Componente atômico do Design System.
 */
export const Input = forwardRef(function Input({
  label,
  helper,
  error,
  leftIcon,
  rightIcon,
  textarea = false,
  className = '',
  id,
  ...props
}, ref) {
  const inputId = id || `input-${label?.toLowerCase().replace(/\s/g, '-')}`;

  return (
    <div className={`los-input ${className}`}>
      {label && (
        <label className="los-input__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <div className="los-input__wrapper">
        {leftIcon && <span className="los-input__icon">{leftIcon}</span>}
        {textarea ? (
          <textarea
            ref={ref}
            id={inputId}
            className="los-input__textarea"
            {...props}
          />
        ) : (
          <input
            ref={ref}
            id={inputId}
            className="los-input__field"
            {...props}
          />
        )}
        {rightIcon && <span className="los-input__icon">{rightIcon}</span>}
      </div>
      {(helper || error) && (
        <span className={`los-input__helper ${error ? 'los-input__helper--error' : ''}`}>
          {error || helper}
        </span>
      )}
    </div>
  );
});
