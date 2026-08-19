import { cn } from '@/lib/utils'

/** Grid tecnológico sutil com fade radial. */
export function TechGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 bg-grid bg-grid-fade', className)}
    />
  )
}