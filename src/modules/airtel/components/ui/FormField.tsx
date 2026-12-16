import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface FormFieldProps {
  id: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel';
  name?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  error?: string;
  hint?: string;
  multiline?: boolean;
  rows?: number;
}

/**
 * Accessible form input / textarea with consistent border, focus, password toggle, and error styling.
 */
export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  required = false,
  autoComplete,
  error,
  hint,
  multiline = false,
  rows = 4,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword && showPassword ? 'text' : type;

  const inputClasses = `w-full rounded-[var(--radius-sm)] border bg-[var(--color-surface)] px-3.5 py-2.5 text-[15px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-colors duration-150 focus:outline-none ${
    isPassword ? 'pr-11' : ''
  } ${
    error
      ? 'border-[var(--color-status-error)] focus:border-[var(--color-status-error)]'
      : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:border-[var(--color-primary)]'
  }`;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[13px] font-medium tracking-[0.01em] text-[var(--color-text-primary)]"
      >
        {label}
        {required && (
          <span className="ml-1 text-[var(--color-primary)]" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {multiline ? (
        <textarea
          id={id}
          name={name ?? id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={rows}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`${inputClasses} resize-y`}
        />
      ) : (
        <div className="relative">
          <input
            id={id}
            name={name ?? id}
            type={resolvedType}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            autoComplete={autoComplete}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
            className={`${inputClasses} min-h-[44px]`}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? `Hide ${label}` : `Show ${label}`}
              className="absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[var(--radius-xs)] text-[var(--color-text-muted)] transition-colors duration-150 hover:text-[var(--color-primary)] cursor-pointer"
            >
              {showPassword ? (
                <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      )}

      {error && (
        <p id={`${id}-error`} className="text-[13px] text-[var(--color-status-error)]" role="alert">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${id}-hint`} className="text-[13px] text-[var(--color-text-muted)]">
          {hint}
        </p>
      )}
    </div>
  );
};

interface SelectFieldOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  id: string;
  label: string;
  name?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: SelectFieldOption[];
  required?: boolean;
  error?: string;
}

/**
 * Accessible select control matching FormField geometry.
 */
export const SelectField: React.FC<SelectFieldProps> = ({
  id,
  label,
  name,
  value,
  onChange,
  options,
  required = false,
  error,
}) => {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[13px] font-medium tracking-[0.01em] text-[var(--color-text-primary)]"
      >
        {label}
        {required && (
          <span className="ml-1 text-[var(--color-primary)]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <select
        id={id}
        name={name ?? id}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`min-h-[44px] w-full rounded-[var(--radius-sm)] border bg-[var(--color-surface)] px-3.5 py-2.5 text-[15px] text-[var(--color-text-primary)] transition-colors duration-150 focus:outline-none ${
          error
            ? 'border-[var(--color-status-error)] focus:border-[var(--color-status-error)]'
            : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:border-[var(--color-primary)]'
        }`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} className="text-[13px] text-[var(--color-status-error)]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
