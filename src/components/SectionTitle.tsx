import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/Reveal'

interface SectionTitleProps {
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'left' | 'center'
  id?: string
  className?: string
}

/** Título padrão de seção: eyebrow + H2 + subtítulo, com animação de entrada. */
export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  id,
  className,
}: SectionTitleProps) {
  const centered = align === 'center'

  return (
    <Reveal
      className={cn('mb-12 sm:mb-16', centered && 'text-center', className)}
    >
      <span
        className={cn(
          'inline-flex items-center gap-2 rounded-full border border-electric-500/25 bg-electric-500/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-electric-400',
        )}
      >
        <span aria-hidden="true" className="size-1 rounded-full bg-electric-400" />
        {eyebrow}
      </span>
      <h2
        id={id}
        className={cn(
          'mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]',
          centered && 'mx-auto max-w-2xl',
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-5 max-w-2xl text-base leading-relaxed text-mist-500 sm:text-lg',
            centered && 'mx-auto',
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}