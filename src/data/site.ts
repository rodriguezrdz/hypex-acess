import { InstagramIcon, LinkedInIcon, WhatsAppIcon, YouTubeIcon } from '@/components/SocialIcons'
import type { ComponentType } from 'react'

export interface SocialLink {
  label: string
  href: string
  icon: ComponentType<{ className?: string }>
}

/**
 * Configurações globais do site.
 * EDITE AQUI: telefone do WhatsApp, e-mail, redes sociais e links.
 */
export const site = {
  name: 'HYPEX ACESS',
  legalName: 'Hypex Acess',
  tagline: 'Marketing Digital, Tecnologia e Performance.',
  description:
    'Sites inteligentes, estratégias de Marketing Digital e anúncios de alta performance para empresas que querem vender mais.',
  url: 'https://www.hypexacess.com.br',

  /** Número do WhatsApp com DDI + DDD (apenas dígitos). Ex.: "5511987654321" */
  whatsapp: {
    number: '5511999999999',
    defaultMessage:
      'Olá, Hypex Acess! Quero saber mais sobre os seus serviços.',
  },

  email: 'contato@hypexacess.com.br',

  /** Redes sociais — troque os href pelos perfis reais da empresa */
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/', icon: InstagramIcon },
    { label: 'LinkedIn', href: 'https://linkedin.com/', icon: LinkedInIcon },
    { label: 'YouTube', href: 'https://youtube.com/', icon: YouTubeIcon },
    { label: 'WhatsApp', href: 'https://wa.me/', icon: WhatsAppIcon },
  ] satisfies SocialLink[],

  /** Navegação principal (âncoras das seções) */
  nav: [
    { label: 'Início', href: '#inicio' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Sobre nós', href: '#sobre' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Equipe', href: '#equipe' },
    { label: 'Contato', href: '#contato' },
  ],
}
