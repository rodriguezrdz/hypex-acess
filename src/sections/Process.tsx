import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionTitle } from '@/components/SectionTitle'
import { processSteps } from '@/data/whyUs'
import { cn } from '@/lib/utils'

/** Timeline do processo de trabalho, com animações ao rolar. */
export function Process() {
  const reduce = useReducedMotion()

  return (
    <section
      id="processo"
      aria-labelledby="processo-title"
      className="relative overflow-hidden py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-50 bg-grid-fade"
      />

      <Container className="relative">
        <SectionTitle
          eyebrow="Processo"
          id="processo-title"
          title={
            <>
              Do planejamento à <span className="text-gradient">performance</span>
            </>
          }
          subtitle="Um método claro, em cinco etapas, para transformar objetivo em resultado digital."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Linha central */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[27px] top-4 w-px bg-gradient-to-b from-electric-500/50 via-white/10 to-transparent sm:left-1/2 sm:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: reduce ? 1 : 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="absolute bottom-4 left-[27px] top-4 w-px bg-gradient-to-b from-electric-400 via-electric-500/70 to-electric-500/20 sm:left-1/2 sm:-translate-x-1/2"
          />

          <ol className="space-y-12 sm:space-y-16">
            {processSteps.map((step, index) => {
              const left = index % 2 === 0
              return (
                <li key={step.id} className="relative sm:grid sm:grid-cols-2 sm:gap-16">
                  {/* Nó da timeline */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[27px] top-8 z-10 -translate-x-1/2 sm:left-1/2"
                  >
                    <span className="relative grid size-12 place-items-center rounded-full border border-electric-500/40 bg-ink-900 shadow-glow-soft">
                      <span className="absolute inset-0 animate-pulse-glow rounded-full bg-electric-500/10" />
                      <step.icon className="size-5 text-electric-400" strokeWidth={1.75} />
                    </span>
                  </span>

                  <div
                    className={cn(
                      'pl-16 sm:pl-0',
                      left ? 'sm:col-start-1 sm:pr-4 sm:text-right' : 'sm:col-start-2 sm:pl-4',
                    )}
                  >
                    <Reveal
                      delay={0.05}
                      y={reduce ? 0 : 24}
                      className={cn(left && 'sm:flex sm:justify-end')}
                    >
                      <article
                        className={cn(
                          'group inline-block w-full max-w-md rounded-2xl border border-white/[0.07] bg-panel-900/70 p-6 text-left',
                          'transition-all duration-500 hover:border-electric-500/40 hover:shadow-glow-soft',
                        )}
                      >
                        <span className="font-display text-sm font-bold tracking-[0.3em] text-electric-500">
                          {step.number}
                        </span>
                        <h3 className="mt-2.5 font-display text-xl font-semibold text-white">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-mist-500">
                          {step.description}
                        </p>
                      </article>
                    </Reveal>
                  </div>
                </li>
              )
            })}
          </ol>

          {/* Cap final */}
          <Reveal delay={0.1} className="mt-16 text-center">
            <a
              href="#contato"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-electric-400 transition-colors duration-300 hover:text-electric-300"
            >
              Quer começar? Fale com a gente
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}