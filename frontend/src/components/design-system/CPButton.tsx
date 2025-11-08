import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../ui/utils';

interface CPButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const CPButton = forwardRef<HTMLButtonElement, CPButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth = false, children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-lg transition-all duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variants = {
      primary: 'bg-[#0076FF] text-white hover:bg-[#0066DD] focus:ring-[#0076FF] shadow-sm',
      secondary: 'bg-[#E5EAF0] text-[#111827] hover:bg-[#D1D5DB] focus:ring-[#E5EAF0]',
      outline: 'border-2 border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F9FAFB] focus:ring-[#0076FF]',
      ghost: 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] focus:ring-[#E5E7EB]',
      danger: 'bg-[#EF4444] text-white hover:bg-[#DC2626] focus:ring-[#EF4444] shadow-sm',
    };
    
    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    };
    
    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

CPButton.displayName = 'CPButton';
