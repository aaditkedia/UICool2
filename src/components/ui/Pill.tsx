import type { ReactNode, AnchorHTMLAttributes } from 'react';

interface PillProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}

export function Pill({ variant = 'primary', children, className = '', ...rest }: PillProps) {
  return (
    <a className={`pill ${variant} ${className}`} {...rest}>
      {children}
    </a>
  );
}
