import { concepts, demoStats } from '@/data/credibility'
import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'

/**
 * Barra de credibilidade: conceitos da empresa + números demonstrativos
 * (claramente sinalizados como valores de exemplo).
 */
export function Credibility() {
  return (
    <section
      aria-label="Credibilidade da Hypex Acess"
      className="relative border-y border-white/[0.05] bg-ink-900/60"
    >
      <Container className="py-12">
        {/* Conceitos */}
        <Reveal>
          <ul className="grid grid-cols-2 items-center gap-x-6 gap-y-8 lg:grid-cols-4">
            {concepts.map((concept, i) => (
              <li
                key={concept.id}
                className={`flex items-center justify-center gap-3 lg:justify-center ${
                  i % 2 === 1 ? 'lg:border-l lg:border-white/[0.06]' : ''
                }`}
              >
                <span className="grid size-10 place-items-center rounded-xl border border-electric-500/20 bg-electric-500/[0.06] text-electric-400">
                  <concept.icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-mist-300">
                  {concept.label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Números demonstrativos */}
        <Reveal delay={0.15} className="mt-10 border-t border-white/[0.06] pt-10">
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {demoStats.map((stat, i) => (
              <div
                key={stat.id}
                className={`text-center ${
                  i > 0 ? 'sm:border-l sm:border-white/[0.06]' : ''
                }`}
              >
                <dd className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {stat.value}
                  <span aria-hidden="true" className="text-electric-400">
                    *
                  </span>
                </dd>
                <dt className="mt-2 text-sm font-medium text-mist-500">{stat.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-center text-xs text-mist-600">
            * Números ilustrativos — substitua pelos resultados reais da empresa quando existirem.
          </p>
        </Reveal>
      </Container>
    </section>
  )
}