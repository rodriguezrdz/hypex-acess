import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { whyUs } from '@/data/whyUs'
import { cn } from '@/lib/utils'

/** Seção "Por que Hypex Acess?" com layout assimétrico. */
export function WhyHypex() {
  return (
    <section
      id="por-que"
      aria-labelledby="por-que-title"
      className="relative border-y border-white/[0.05] bg-ink-900/40 py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 size-[440px] rounded-full bg-deep-700/15 blur-[130px]"
      />

      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Coluna fixa */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-electric-500/25 bg-electric-500/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-electric-400">
                <span aria-hidden="true" className="size-1 rounded-full bg-electric-400" />
                Por que a Hypex Acess?
              </span>

              <h2
                id="por-que-title"
                className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
              >
                Mais do que marketing.{' '}
                <span className="text-gradient">Construímos crescimento.</span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-relaxed text-mist-500">
                Não entregamos apenas serviços: estruturamos cada projeto como uma peça de um
                sistema pensado para gerar resultado mensurável para o seu negócio.
              </p>

              <div className="mt-9">
                <Button href="#contato" variant="secondary">
                  Vamos começar seu projeto
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Diferenciais com deslocamento progressivo */}
          <ol className="space-y-5">
            {whyUs.map((item, index) => (
              <li
                key={item.id}
                className={cn(
                  index % 2 === 1 ? 'lg:ml-14' : index === 2 ? 'lg:ml-7' : 'lg:ml-0',
                )}
              >
                <Reveal delay={0.06 * index}>
                  <article
                    className={cn(
                      'group relative flex gap-5 overflow-hidden rounded-2xl border border-white/[0.07] bg-panel-900/70 p-6',
                      'transition-all duration-500 hover:border-electric-500/40 hover:shadow-glow-soft sm:p-7',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-electric-500/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="font-display text-3xl font-bold text-white/[0.07] transition-colors duration-500 group-hover:text-electric-500/25"
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-4">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-electric-500/20 bg-electric-500/[0.07] text-electric-400 transition-all duration-500 group-hover:shadow-glow-soft">
                          <item.icon className="size-5" strokeWidth={1.75} />
                        </span>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-3.5 text-sm leading-relaxed text-mist-500">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}