import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Bot, Megaphone, MousePointerClick, Target } from 'lucide-react'
import { useRef } from 'react'
import { GlowOrb } from '@/components/backgrounds/GlowOrb'
import { ParticlesField } from '@/components/backgrounds/ParticlesField'
import { TechGrid } from '@/components/backgrounds/TechGrid'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { buildWhatsAppLink } from '@/lib/whatsapp'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
}

const BAR_HEIGHTS = [38, 58, 46, 74, 55, 92]

/** Pequeno gráfico de barras animado exibido no painel principal. */
function BarChart() {
  return (
    <div className="flex h-24 items-end gap-2" aria-hidden="true">
      {BAR_HEIGHTS.map((height, i) => (
        <motion.div
          key={i}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.9 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ height: `${height}%` }}
          className={`w-full origin-bottom rounded-t-[3px] ${
            i === BAR_HEIGHTS.length - 1
              ? 'bg-gradient-to-t from-electric-600 to-electric-300 shadow-glow'
              : 'bg-gradient-to-t from-deep-700 to-deep-600/80'
          }`}
        />
      ))}
    </div>
  )
}

/** Composição futurista: painéis de vidro flutuantes, anel orbital e gráfico. */
function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[430px] w-full max-w-[520px] sm:h-[500px]">
      {/* Anel orbital */}
      <div className="absolute left-1/2 top-1/2 size-[290px] -translate-x-1/2 -translate-y-1/2 animate-[spin_46s_linear_infinite] rounded-full border border-dashed border-electric-500/20 sm:size-[360px]">
        <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-electric-400 shadow-glow" />
        <span className="absolute -bottom-1 right-10 size-2 rounded-full bg-electric-500/70" />
      </div>

      {/* Núcleo */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="grid size-28 place-items-center rounded-full bg-gradient-to-br from-electric-500/25 via-deep-800 to-ink-900 font-display text-4xl font-bold text-electric-300 shadow-glow-soft ring-1 ring-electric-500/30 backdrop-blur-sm animate-pulse-glow sm:size-32">
          H
        </div>
      </div>

      {/* Painel principal: gráfico */}
      <div className="absolute bottom-2 left-0 w-[78%] animate-float rounded-2xl border border-white/[0.08] bg-ink-900/80 p-4 shadow-card backdrop-blur-md sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-mist-300">
            <Target className="size-3.5 text-electric-400" />
            Performance
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-400">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
            em crescimento
          </span>
        </div>
        <BarChart />
        <div className="mt-3 flex justify-between border-t border-white/[0.06] pt-3">
          {['E', 'T', 'P', 'C'].map((letter) => (
            <span key={letter} className="text-[10px] font-semibold tracking-widest text-mist-600">
              {letter}
            </span>
          ))}
        </div>
      </div>

      {/* Card: Meta Ads */}
      <div className="absolute right-0 top-6 animate-float rounded-2xl border border-white/[0.08] bg-ink-900/85 px-4 py-3 shadow-card backdrop-blur-md [animation-delay:1.2s]">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg border border-electric-500/25 bg-electric-500/10 text-electric-400">
            <Megaphone className="size-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-white">Meta Ads</p>
            <p className="flex items-center gap-1.5 text-[10px] text-emerald-400">
              <span className="size-1 rounded-full bg-emerald-400" /> Campanha ativa
            </p>
          </div>
        </div>
      </div>

      {/* Card: Sites com IA */}
      <div className="absolute left-2 top-24 animate-float rounded-2xl border border-white/[0.08] bg-ink-900/85 px-4 py-3 shadow-card backdrop-blur-md [animation-delay:2s]">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg border border-electric-500/25 bg-electric-500/10 text-electric-400">
            <Bot className="size-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-white">Sites com IA</p>
            <p className="text-[10px] text-mist-500">Tecnologia aplicada</p>
          </div>
        </div>
      </div>

      {/* Card: Conversão */}
      <div className="absolute bottom-14 right-4 animate-float rounded-2xl border border-white/[0.08] bg-ink-900/85 px-4 py-3 shadow-card backdrop-blur-md [animation-delay:3s]">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg border border-electric-500/25 bg-electric-500/10 text-electric-400">
            <MousePointerClick className="size-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-white">Conversão</p>
            <p className="text-[10px] text-mist-500">Visitantes → clientes</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const yVisual = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 70])
  const yGrid = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -50])

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label="Apresentação da Hypex Acess"
      className="relative flex min-h-svh items-center overflow-hidden pb-20 pt-32 lg:pb-28"
    >
      {/* Fundo */}
      <motion.div aria-hidden="true" style={{ y: yGrid }} className="absolute inset-0">
        <TechGrid />
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(30,90,200,0.16),transparent_70%)]"
      />
      <GlowOrb className="-left-40 top-24 size-[420px]" />
      <GlowOrb className="-right-40 bottom-0 size-[380px]" color="rgba(20, 60, 140, 0.16)" />
      <ParticlesField density={1.1} className="opacity-70" />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* Texto */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="relative z-10 text-center lg:text-left"
          >
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-electric-500/25 bg-electric-500/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-electric-400"
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-electric-400" />
              Marketing Digital · Tecnologia · IA
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-6 font-display text-[2.4rem] font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.1rem]"
            >
              Transformamos presença digital em{' '}
              <span className="text-gradient">crescimento.</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-mist-500 sm:text-lg lg:mx-0"
            >
              Sites inteligentes, estratégias de Marketing Digital e anúncios de alta
              performance para empresas que querem vender mais.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <Button
                href={buildWhatsAppLink(
                  'Olá, Hypex Acess! Quero aumentar as vendas da minha empresa.',
                )}
                size="lg"
                external
                className="w-full sm:w-auto"
              >
                Quero aumentar minhas vendas
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Button>
              <Button href="#servicos" variant="secondary" size="lg" className="w-full sm:w-auto">
                Conhecer nossos serviços
              </Button>
            </motion.div>

            <motion.ul
              variants={item}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start"
            >
              {['Sites com IA', 'Meta Ads', 'Landing Pages', 'Estratégia Digital'].map(
                (chip) => (
                  <li
                    key={chip}
                    className="flex items-center gap-2 text-[13px] font-medium text-mist-500"
                  >
                    <span aria-hidden="true" className="size-1 rounded-full bg-electric-500/80" />
                    {chip}
                  </li>
                ),
              )}
            </motion.ul>
          </motion.div>

          {/* Visual */}
          <motion.div
            style={{ y: yVisual }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </Container>

      {/* Indicador de scroll */}
      <motion.a
        href="#servicos"
        aria-label="Rolar para a próxima seção"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mist-600 transition-colors duration-300 hover:text-electric-400 md:flex"
      >
        <span className="flex h-9 w-[22px] items-start justify-center rounded-full border border-current p-1.5">
          <span className="size-1.5 animate-scroll-dot rounded-full bg-current" />
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.24em]">explorar</span>
      </motion.a>
    </section>
  )
}