import type { ButtonHTMLAttributes, ReactNode } from 'react';
import {
  getButtonClasses,
  type ButtonSize,
  type ButtonVariant,
} from '@/components/common/buttonStyles';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={getButtonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
