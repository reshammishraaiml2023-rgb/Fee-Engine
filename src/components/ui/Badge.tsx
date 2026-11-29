import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'emerald' | 'lime' | 'forest' | 'outline' | 'amber'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps['variant']>, string> = {
    default: 'bg-stone-100 text-stone-700 border-stone-200/80',
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    lime: 'bg-lime-100 text-[#11382B] border-lime-300/80',
    forest: 'bg-[#11382B] text-white border-[#11382B]',
    outline: 'bg-white text-stone-700 border-stone-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200/80',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
