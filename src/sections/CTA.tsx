import { MessageCircle } from 'lucide-react'
import { GlowOrb } from '@/components/backgrounds/GlowOrb'
import { TechGrid } from '@/components/backgrounds/TechGrid'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { whatsappLink } from '@/lib/whatsapp'

/** CTA final com glow azul e forte impacto. */
export function CTA() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden py-28 lg:py-36">
      <TechGrid className="opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_80%_at_50%_-20%,rgba(29,91,232,0.22),transparent_70%)]"
      />
      <GlowOrb className="left-1/4 top-1/2 size-[360px]" />
      <GlowOrb className="right-1/4 bottom-0 size-[300px]" color="rgba(20, 60, 140, 0.18)" />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2
            id="cta-title"
            className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Sua empresa está pronta para{' '}
            <span className="text-gradient">crescer no digital?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-mist-500 sm:text-lg">
            Conte para a Hypex o que você precisa e vamos transformar sua ideia em uma solução
            digital.
          </p>
          <div className="mt-10 flex justify-center">
            <Button href={whatsappLink()} size="lg" external>
              <MessageCircle className="size-5" aria-hidden="true" />
              Falar com a Hypex
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}