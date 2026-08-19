import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/Button'
import { ProjectCard } from '@/components/ProjectCard'
import { SectionTitle } from '@/components/SectionTitle'
import { projects } from '@/data/projects'

export function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-title"
      className="relative scroll-mt-24 overflow-hidden border-y border-white/[0.05] bg-ink-900/40 py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/4 size-[400px] rounded-full bg-electric-600/[0.05] blur-[130px]"
      />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionTitle
          eyebrow="Projetos"
          id="projetos-title"
          title={
            <>
              Projetos que transformam ideias em{' '}
              <span className="text-gradient">experiências digitais</span>
            </>
          }
          subtitle="Uma amostra do tipo de trabalho que desenvolvemos. Projetos demonstrativos — casos reais em breve."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="#contato" size="lg">
            Ver projetos
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Button>
          <p className="text-xs text-mist-600">
            Seu projeto pode ser o próximo — conte sua ideia para a Hypex.
          </p>
        </div>
      </div>
    </section>
  )
}