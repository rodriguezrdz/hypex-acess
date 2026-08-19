import { Bot, Cpu, Gauge, Megaphone } from 'lucide-react'
import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/lib/utils'

const pillars = [
  {
    icon: Megaphone,
    title: 'Marketing',
    description: 'Estratégia, posicionamento e campanhas que geram demanda.',
  },
  {
    icon: Cpu,
    title: 'Tecnologia',
    description: 'Sites e soluções digitais construídos com as melhores práticas.',
  },
  {
    icon: Bot,
    title: 'Inteligência Artificial',
    description: 'IA aplicada para acelerar e potencializar cada entrega.',
  },
  {
    icon: Gauge,
    title: 'Performance',
    description: 'Decisões guiadas por dados e foco em resultado mensurável.',
  },
]

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="relative scroll-mt-24 overflow-hidden border-y border-white/[0.05] bg-ink-900/40 py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 size-[460px] rounded-full bg-electric-600/[0.07] blur-[140px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-6 select-none font-display text-[13rem] font-bold leading-none text-white/[0.02]"
      >
        H
      </span>

      <Container className="relative">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Texto institucional */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-electric-500/25 bg-electric-500/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-electric-400">
                <span aria-hidden="true" className="size-1 rounded-full bg-electric-400" />
                Sobre a Hypex Acess
              </span>

              <h2
                id="sobre-title"
                className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
              >
                Construindo o próximo nível do{' '}
                <span className="text-gradient">digital</span>
              </h2>

              <div className="mt-7 space-y-5 text-base leading-relaxed text-mist-500">
                <p>
                  A Hypex Acess nasceu com um objetivo claro: unir{' '}
                  <strong className="font-semibold text-mist-100">
                    Marketing + Tecnologia + Inteligência Artificial + Performance
                  </strong>{' '}
                  em soluções digitais que realmente funcionam.
                </p>
                <p>
                  Ajudamos negócios a construírem uma presença digital mais profissional — com
                  sites, campanhas e estratégias desenhadas para gerar oportunidades reais de
                  crescimento, e não apenas presença.
                </p>
                <p>
                  Não seguimos receitas prontas. Cada cliente é um projeto, cada projeto é uma
                  estratégia, e cada estratégia existe para um único motivo: vender mais.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Pilares */}
          <Reveal delay={0.15}>
            <div className="grid gap-4 sm:grid-cols-2">
              {pillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className={cn(
                    'group rounded-2xl border border-white/[0.07] bg-panel-900/70 p-6',
                    'transition-all duration-500 hover:-translate-y-1 hover:border-electric-500/40 hover:shadow-glow-soft',
                    index % 2 === 1 && 'sm:translate-y-6',
                  )}
                >
                  <span className="grid size-11 place-items-center rounded-xl border border-electric-500/20 bg-electric-500/[0.07] text-electric-400 transition-shadow duration-500 group-hover:shadow-glow-soft">
                    <pillar.icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist-500">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}