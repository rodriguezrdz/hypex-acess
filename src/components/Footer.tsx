import { Mail, MessageCircle } from 'lucide-react'
import { Container } from '@/components/Container'
import { Logo } from '@/components/Logo'
import { site } from '@/data/site'
import { whatsappLink } from '@/lib/whatsapp'

/** Rodapé minimalista premium. */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-900/60">
      <Container className="pb-10 pt-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <Logo tagline="Marketing Digital · Tecnologia · Performance" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist-500">
              Sites com IA, estratégias de Marketing Digital, landing pages e campanhas de
              alta performance para empresas que querem crescer e vender mais.
            </p>
            <ul className="mt-6 flex items-center gap-2">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid size-10 place-items-center rounded-full border border-white/[0.08] bg-white/[0.03] text-mist-500 transition-all duration-300 hover:border-electric-500/40 hover:text-electric-400 hover:shadow-glow-soft"
                  >
                    <social.icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navegação */}
          <nav aria-label="Navegação do rodapé">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mist-600">
              Navegação
            </h3>
            <ul className="mt-5 space-y-3">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-mist-500 transition-colors duration-300 hover:text-electric-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mist-600">
              Fale conosco
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-mist-500 transition-colors duration-300 hover:text-electric-400"
                >
                  <MessageCircle className="size-4 text-electric-500" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2.5 text-sm text-mist-500 transition-colors duration-300 hover:text-electric-400"
                >
                  <Mail className="size-4 text-electric-500" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-7 sm:flex-row">
          <p className="text-xs text-mist-600">
            © {year} Hypex Acess. Todos os direitos reservados.
          </p>
          <p className="text-xs text-mist-600">
            {site.tagline}
          </p>
        </div>
      </Container>
    </footer>
  )
}