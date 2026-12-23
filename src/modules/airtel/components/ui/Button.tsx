import React from 'react';
import { Link } from '../../routing';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
  };

type ButtonAsLink = BaseProps & {
  to: string;
  onClick?: () => void;
  'aria-label'?: string;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-primary)] text-white border border-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] hover:border-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)]',
  secondary:
    'bg-[var(--color-surface)] text-[var(--color-text-primary)] border border-[var(--color-border-strong)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-subtle)]',
  ghost:
    'bg-transparent text-[var(--color-text-primary)] border border-transparent hover:bg-[var(--color-primary-subtle)] hover:text-[var(--color-primary)]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-4 py-1.5 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-6 py-3 text-[15px]',
};

/**
 * Crisp architectural button supporting both <button> and router <Link>.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...rest
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] font-medium tracking-[-0.005em] transition-colors duration-150 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed whitespace-nowrap';

  const classes = `${baseStyles} ${variantClasses[variant]} ${sizeClasses[size]} ${
    fullWidth ? 'w-full' : ''
  } ${className}`;

  if ('to' in rest && rest.to !== undefined) {
    const { to, ...linkProps } = rest;
    if (to.startsWith("mailto:") || to.startsWith("https://")) return <a href={to} target={to.startsWith("https://") ? "_blank" : undefined} rel="noopener noreferrer" className={classes} {...linkProps}>{children}</a>;
    return (
      <Link to={to} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
};
