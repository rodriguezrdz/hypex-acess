import { Mail, MessageCircle } from 'lucide-react'
import { ContactForm } from '@/components/ContactForm'
import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { site } from '@/data/site'
import { whatsappLink } from '@/lib/whatsapp'

export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.05] bg-ink-900/40 py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 size-[420px] rounded-full bg-deep-700/15 blur-[130px]"
      />

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Informações */}
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-electric-500/25 bg-electric-500/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-electric-400">
              <span aria-hidden="true" className="size-1 rounded-full bg-electric-400" />
              Contato
            </span>

            <h2
              id="contato-title"
              className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
            >
              Vamos conversar sobre o seu <span className="text-gradient">projeto?</span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-mist-500">
              Preencha o formulário ou fale direto com a gente. Vamos entender seu objetivo e
              montar a melhor estratégia para o seu negócio.
            </p>

            <div className="mt-9 space-y-4">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-panel-900/70 p-4 transition-all duration-300 hover:border-electric-500/40 hover:shadow-glow-soft"
              >
                <span className="grid size-11 place-items-center rounded-xl border border-electric-500/20 bg-electric-500/[0.07] text-electric-400">
                  <MessageCircle className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">WhatsApp</span>
                  <span className="block text-[13px] text-mist-500">
                    Resposta rápida em horário comercial
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-panel-900/70 p-4 transition-all duration-300 hover:border-electric-500/40 hover:shadow-glow-soft"
              >
                <span className="grid size-11 place-items-center rounded-xl border border-electric-500/20 bg-electric-500/[0.07] text-electric-400">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">E-mail</span>
                  <span className="block text-[13px] text-mist-500">{site.email}</span>
                </span>
              </a>
            </div>

            <div className="mt-9">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mist-600">
                Redes sociais
              </p>
              <ul className="mt-4 flex items-center gap-2">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="grid size-11 place-items-center rounded-full border border-white/[0.08] bg-white/[0.03] text-mist-500 transition-all duration-300 hover:border-electric-500/40 hover:text-electric-400 hover:shadow-glow-soft"
                    >
                      <social.icon className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Formulário */}
          <Reveal delay={0.12}>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}