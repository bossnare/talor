import Link from 'next/link'
import { cn } from '@/lib/utils'

/** Talor icon, monochrome: uses currentColor, top facet is cut out. */
export function TalorIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88.81 79.47"
      aria-hidden="true"
      className={cn('fill-none stroke-current', className)}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="44.4 78.72 0.76 19.93 27.24 19.93 44.4 78.72" />
      <polygon
        className="fill-current"
        points="88.06 19.91 88.04 19.93 0.76 19.93 0.75 19.91 19.73 0.93 69.08 0.93 88.06 19.91"
      />
      <polygon points="88.04 19.93 44.4 78.72 61.57 19.93 88.04 19.93" />
      <polygon points="44.4 19.93 44.4 78.72 13.41 19.93 44.4 19.93" />
      <polygon points="75.4 19.93 44.4 78.72 44.4 19.93 75.4 19.93" />
      <polygon className="fill-current" points="61.57 19.93 44.4 78.72 27.24 19.93 61.57 19.93" />
      <polygon className="fill-primary" points="27.24 19.93 44.4 0.75 61.57 19.93 27.24 19.93" />
    </svg>
  )
}

export function Logo({ href = '/', className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn('flex items-center gap-2.5 text-lg font-semibold tracking-tight', className)}
    >
      <span className="grid size-7 place-items-center rounded-edge bg-primary text-primary-foreground">
        <TalorIcon className="h-4 w-[18px]" />
      </span>
      Talor
    </Link>
  )
}
