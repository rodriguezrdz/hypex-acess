import { ArrowUpRight, Check } from 'lucide-react'
import type { Service } from '@/data/services'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/lib/utils'

interface ServiceCardProps {
  service: Service
  index: number
}

/** Card de serviço com glow discreto, hover elevado e linha superior animada. */
export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = service.icon

  return (
    <Reveal delay={0.08 * (index % 3)} className="h-full">
      <article
        className={cn(
          'group relative flex h-full flex-col overflow-hidden rounded-2xl',
          'border border-white/[0.07] bg-panel-900/70 p-7',
          'transition-all duration-500 ease-out',
          'hover:-translate-y-1.5 hover:border-electric-500/40 hover:bg-panel-800/80 hover:shadow-glow-soft',
        )}
      >
        {/* linha de brilho no topo (aparece no hover) */}
        <span
          aria-hidden="true"
          className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-electric-500/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-electric-500/10 blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        />

        <div className="flex items-start justify-between">
          <span className="grid size-12 place-items-center rounded-xl border border-electric-500/20 bg-gradient-to-br from-electric-600/25 to-deep-800/50 text-electric-400 transition-all duration-500 group-hover:border-electric-500/50 group-hover:text-electric-300 group-hover:shadow-glow-soft">
            <Icon className="size-6" strokeWidth={1.75} />
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-5 text-mist-600 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric-400 group-hover:opacity-100"
          />
        </div>

        <h3 className="mt-6 font-display text-xl font-semibold text-white">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-mist-500">
          {service.description}
        </p>

        <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-5">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-[13px] text-mist-300">
              <Check aria-hidden="true" className="size-4 shrink-0 text-electric-400" strokeWidth={2.5} />
              {item}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  )
}