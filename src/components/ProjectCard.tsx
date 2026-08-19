import type { Project } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  index: number
}

/**
 * Card de projeto demonstrativo.
 * Quando `project.image` for informada, a imagem substitui o visual gerado.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Reveal delay={0.07 * (index % 3)} className="h-full">
      <article
        className={cn(
          'group flex h-full flex-col overflow-hidden rounded-2xl',
          'border border-white/[0.07] bg-panel-900/70',
          'transition-all duration-500 ease-out',
          'hover:-translate-y-1.5 hover:border-electric-500/40 hover:shadow-glow-soft',
        )}
      >
        {/* Visual do projeto */}
        <div className={cn('relative h-44 overflow-hidden bg-gradient-to-br', project.accent)}>
          {project.image ? (
            <img
              src={project.image}
              alt={`Visual do projeto ${project.title}`}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <>
              <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-60" />
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-12 size-40 rounded-full border border-electric-400/20 transition-transform duration-700 group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-16 right-14 size-32 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="absolute right-6 top-1/2 grid size-16 -translate-y-1/2 place-items-center rounded-2xl border border-white/10 bg-ink-950/60 text-electric-300 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110"
              >
                <project.icon className="size-8" strokeWidth={1.5} />
              </div>
            </>
          )}

          <span className="absolute left-4 top-4 rounded-full border border-electric-500/30 bg-ink-950/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-electric-300 backdrop-blur-sm">
            {project.category}
          </span>
        </div>

        {/* Conteúdo */}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-lg font-semibold text-white transition-colors duration-300 group-hover:text-electric-300">
            {project.title}
          </h3>
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-mist-500">
            {project.description}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-medium tracking-wide text-mist-300"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  )
}