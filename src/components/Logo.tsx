import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  /** Texto pequeno abaixo do nome (opcional). */
  tagline?: string
}

/** Logotipo textual HYPEX ACESS com marca em gradiente. */
export function Logo({ className, tagline }: LogoProps) {
  return (
    <a
      href="#inicio"
      aria-label="Hypex Acess — voltar ao início"
      className={cn('group inline-flex items-center gap-3', className)}
    >
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-electric-400 to-deep-700 font-display text-lg font-bold text-white shadow-glow-soft ring-1 ring-electric-500/40 transition-shadow duration-300 group-hover:shadow-glow"
      >
        H
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold tracking-[0.22em] text-white">
          HYPEX
          <span className="ml-1 text-electric-400">ACESS</span>
        </span>
        {tagline && (
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.28em] text-mist-600">
            {tagline}
          </span>
        )}
      </span>
    </a>
  )
}