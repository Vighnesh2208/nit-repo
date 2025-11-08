import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../ui/utils';

interface CPInputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  helperText?: string;
}

export const CPInput = forwardRef<HTMLInputElement, CPInputProps>(
  ({ className, error, helperText, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          ref={ref}
          className={cn(
            'w-full px-4 py-2.5 rounded-lg border transition-colors',
            'bg-[#F9FAFB] border-[#E5E7EB]',
            'focus:outline-none focus:ring-2 focus:ring-[#0076FF] focus:border-transparent',
            'placeholder:text-[#9CA3AF]',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error && 'border-[#EF4444] focus:ring-[#EF4444]',
            className
          )}
          {...props}
        />
        {helperText && (
          <p className={cn(
            'mt-1 text-sm',
            error ? 'text-[#EF4444]' : 'text-[#6B7280]'
          )}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

CPInput.displayName = 'CPInput';
