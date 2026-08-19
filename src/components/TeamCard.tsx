import { MessageCircle } from 'lucide-react'
import type { TeamMember } from '@/data/team'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/lib/utils'

interface TeamCardProps {
  member: TeamMember
  index: number
}

/** Card de integrante com placeholder elegante até a foto real ser informada. */
export function TeamCard({ member, index }: TeamCardProps) {
  const initials = member.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <Reveal delay={0.1 * index} className="h-full">
      <article
        className={cn(
          'group relative flex h-full flex-col items-center overflow-hidden rounded-2xl',
          'border border-white/[0.07] bg-panel-900/70 p-8 text-center',
          'transition-all duration-500 ease-out',
          'hover:-translate-y-1.5 hover:border-electric-500/40 hover:shadow-glow-soft',
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-electric-500/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-full bg-electric-500/15 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          {member.photo ? (
            <img
              src={member.photo}
              alt={`Foto de ${member.name}`}
              loading="lazy"
              className="size-28 rounded-full border-2 border-electric-500/30 object-cover shadow-glow-soft"
            />
          ) : (
            <span
              aria-hidden="true"
              className="grid size-28 place-items-center rounded-full border border-electric-500/25 bg-gradient-to-br from-electric-600/30 via-deep-800/60 to-ink-900 font-display text-3xl font-bold text-electric-300 shadow-glow-soft transition-transform duration-500 group-hover:scale-[1.03]"
            >
              {initials}
            </span>
          )}
          <span
            aria-hidden="true"
            className="absolute bottom-1.5 right-1.5 size-3.5 rounded-full border-2 border-ink-900 bg-emerald-400"
          />
        </div>

        <h3 className="mt-6 font-display text-xl font-semibold text-white">{member.name}</h3>
        <p className="mt-1.5 rounded-full border border-electric-500/20 bg-electric-500/[0.07] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-400">
          {member.role}
        </p>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-mist-500">{member.description}</p>

        <a
          href="#contato"
          className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-mist-300 transition-colors duration-300 hover:text-electric-400"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Falar com {member.name.split(' ')[0]}
        </a>
      </article>
    </Reveal>
  )
}