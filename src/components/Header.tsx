import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, X } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { Button } from '@/components/Button'
import { Logo } from '@/components/Logo'
import { site } from '@/data/site'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { useScrolled } from '@/hooks/useScrolled'
import { whatsappLink } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

const SECTION_IDS = ['inicio', 'servicos', 'sobre', 'projetos', 'equipe', 'contato']

/** Rastreia a seção visível no momento (scrollspy). */
function useActiveSection(): string {
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return active
}

/**
 * Header em cápsula flutuante ("pill"):
 * - solto das bordas da tela, com borda em gradiente e vidro fosco
 * - logo à esquerda, menu centralizado (grid de 3 colunas) e CTA à direita
 * - ao rolar, a pill encolhe, escurece e acende o glow
 */
export function Header() {
  const scrolled = useScrolled(16)
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  useBodyScrollLock(open)

  /** Navegação pelo menu mobile: desbloqueia o scroll e rola até a âncora. */
  const handleMobileNav = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    document.body.style.overflow = ''
    setOpen(false)
    requestAnimationFrame(() => {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          'mx-auto w-full max-w-6xl px-3 transition-all duration-500 sm:px-6',
          scrolled ? 'pt-2 sm:pt-3' : 'pt-3 sm:pt-5',
        )}
      >
        {/* Cápsula flutuante */}
        <motion.div
          initial={{ y: -84, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'rounded-full p-px transition-all duration-500',
            scrolled
              ? 'bg-gradient-to-r from-electric-500/40 via-electric-400/15 to-electric-500/40 shadow-glow-soft'
              : 'bg-gradient-to-r from-white/10 via-white/25 to-white/10 shadow-[0_10px_40px_-18px_rgba(0,0,0,0.6)]',
          )}
        >
          <div
            className={cn(
              'grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-full px-3 backdrop-blur-xl transition-all duration-500 sm:px-5',
              scrolled ? 'h-14 bg-ink-950/90' : 'h-16 bg-ink-900/75',
            )}
          >
            <Logo />

            {/* Navegação desktop — centralizada de verdade (coluna do meio) */}
            <nav aria-label="Navegação principal" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {site.nav.map((item) => {
                  const id = item.href.slice(1)
                  const isActive = active === id
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'group relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                          isActive ? 'text-white' : 'text-mist-500 hover:text-white',
                        )}
                      >
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={cn(
                            'absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-electric-500 to-electric-400 transition-opacity duration-300',
                            isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50',
                          )}
                        />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>

            {/* Ações à direita */}
            <div className="flex items-center justify-end gap-2.5">
              <div className="hidden sm:block">
                <Button href={whatsappLink()} size="sm" external>
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Falar com a Hypex
                </Button>
              </div>

              {/* Botão hamburger */}
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Fechar menu' : 'Abrir menu'}
                className={cn(
                  'grid size-10 place-items-center rounded-full border text-white transition-all duration-300',
                  open
                    ? 'border-electric-500/50 bg-electric-500/10 text-electric-300'
                    : 'border-white/[0.1] bg-white/[0.04] hover:border-electric-500/40 hover:text-electric-300',
                  'lg:hidden',
                )}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Menu mobile — painel flutuante sob a pill */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.985 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-950/95 shadow-glow-soft backdrop-blur-xl lg:hidden"
            >
              <nav aria-label="Navegação mobile" className="px-4 pb-7 pt-2">
                <ul className="space-y-1">
                  {site.nav.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i, duration: 0.35 }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleMobileNav(e, item.href)}
                        className={cn(
                          'flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors duration-300',
                          active === item.href.slice(1)
                            ? 'bg-electric-500/[0.08] text-electric-300'
                            : 'text-mist-300 hover:bg-white/[0.04] hover:text-white',
                        )}
                      >
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={cn(
                            'size-1.5 rounded-full',
                            active === item.href.slice(1)
                              ? 'bg-electric-400'
                              : 'bg-electric-500/40',
                          )}
                        />
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.35 }}
                  className="mt-5"
                >
                  <Button
                    href={whatsappLink()}
                    external
                    className="w-full"
                    onClick={() => setOpen(false)}
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Falar com a Hypex
                  </Button>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}