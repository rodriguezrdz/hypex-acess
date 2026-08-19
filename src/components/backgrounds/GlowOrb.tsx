import { cn } from '@/lib/utils'

interface GlowOrbProps {
  className?: string
  /** Cor do glow em rgba. */
  color?: string
}

/** Glow azul difuso animado (float suave). */
export function GlowOrb({ className, color = 'rgba(46, 155, 255, 0.14)' }: GlowOrbProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute animate-float-slow rounded-full blur-[110px]',
        className,
      )}
      style={{ backgroundColor: color }}
    />
  )
}