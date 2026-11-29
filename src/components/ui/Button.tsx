import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'lime'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
      primary:
        'bg-[#11382B] text-white hover:bg-[#0B291F] shadow-sm shadow-emerald-950/10 focus-visible:ring-[#059669]',
      secondary:
        'bg-emerald-50 text-[#11382B] hover:bg-emerald-100 border border-emerald-200/70 focus-visible:ring-[#059669]',
      outline:
        'bg-white text-[#1A202C] border border-stone-200 hover:bg-stone-50 hover:border-stone-300 shadow-xs focus-visible:ring-[#059669]',
      ghost: 'text-[#1A202C] hover:bg-stone-100 focus-visible:ring-stone-400',
      lime: 'bg-[#A3E635] text-[#0B291F] hover:bg-[#95dc22] font-semibold shadow-sm focus-visible:ring-[#11382B]',
    }

    const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
      sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
      md: 'h-10 px-4 text-sm rounded-xl gap-2',
      lg: 'h-12 px-6 text-base rounded-xl gap-2.5',
    }

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-medium transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'
