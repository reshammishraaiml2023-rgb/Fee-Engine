import { cn } from '@/lib/utils'

interface BrandLogoProps {
  className?: string
  showWordmark?: boolean
  dark?: boolean
}

export function BrandLogo({ className, showWordmark = true, dark = false }: BrandLogoProps) {
  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#11382B] via-[#059669] to-[#34D399] shadow-sm ring-1 ring-emerald-900/10">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-white"
        >
          <path
            d="M12 3C7.03 3 3 7.03 3 12c0 3.12 1.59 5.87 4 7.48V15.5a5 5 0 0 1 5-5h4.5c.83 0 1.5-.67 1.5-1.5S17.33 7.5 16.5 7.5H12a4.5 4.5 0 0 0-4.5 4.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="15.5" cy="15.5" r="2.5" fill="#A3E635" />
        </svg>
      </div>
      {showWordmark && (
        <span
          className={cn(
            'font-display text-lg font-bold tracking-tight',
            dark ? 'text-white' : 'text-[#11382B]',
          )}
        >
          FitMind <span className="text-[#059669]">AI</span>
        </span>
      )}
    </div>
  )
}
