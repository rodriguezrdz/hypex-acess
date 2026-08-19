import {
  BarChart3,
  Bot,
  Megaphone,
  Rocket,
  Globe,
  type LucideIcon,
} from 'lucide-react'

export interface Project {
  id: string
  title: string
  category: string
  description: string
  tags: string[]
  /** Cor de destaque do card (gradiente de fundo do visual). */
  accent: string
  /** Imagem opcional — informe a URL para substituir o visual gerado. */
  image?: string
  /** Ícone exibido no visual do card. */
  icon: LucideIcon
}

/**
 * Projetos demonstrativos — substitua pelos casos reais quando existirem.
 * Não exibimos métricas falsas; apenas o tipo de trabalho entregue.
 */
export const projects: Project[] = [
  {
    id: 'landing-ecommerce',
    title: 'Landing Page para E-commerce',
    category: 'Landing Page',
    description:
      'Página de alta conversão para impulsionar vendas de um e-commerce com foco em ofertas e checkout direto.',
    tags: ['Conversão', 'Design', 'Performance'],
    accent: 'from-electric-600/40 via-deep-700/40 to-transparent',
    icon: Rocket,
  },
  {
    id: 'site-loja',
    title: 'Site para Loja',
    category: 'Site',
    description:
      'Site institucional moderno para uma loja, com catálogo, posicionamento da marca e presença digital profissional.',
    tags: ['Institucional', 'Catálogo', 'SEO'],
    accent: 'from-deep-600/45 via-deep-700/35 to-transparent',
    icon: Globe,
  },
  {
    id: 'campanha-meta-ads',
    title: 'Campanha Meta Ads',
    category: 'Campanha',
    description:
      'Estrutura de campanhas no Meta Ads com segmentação estratégica e criativos focados em aquisição de clientes.',
    tags: ['Meta Ads', 'Tráfego', 'Aquisição'],
    accent: 'from-electric-500/35 via-deep-700/30 to-transparent',
    icon: Megaphone,
  },
  {
    id: 'site-institucional',
    title: 'Site Institucional',
    category: 'Site',
    description:
      'Site corporativo para apresentar a empresa com profissionalismo, credibilidade e facilidade de navegação.',
    tags: ['Corporativo', 'Branding', 'Responsivo'],
    accent: 'from-deep-700/50 via-deep-800/40 to-transparent',
    icon: Globe,
  },
  {
    id: 'projeto-ia',
    title: 'Projeto com Inteligência Artificial',
    category: 'Inteligência Artificial',
    description:
      'Solução digital que aplica Inteligência Artificial para automatizar processos e melhorar a experiência do cliente.',
    tags: ['IA', 'Automação', 'Inovação'],
    accent: 'from-electric-600/40 via-deep-600/35 to-transparent',
    icon: Bot,
  },
  {
    id: 'pagina-alta-conversao',
    title: 'Página de Alta Conversão',
    category: 'Landing Page',
    description:
      'Página desenvolvida com estratégia de copy e layout pensados para transformar visitantes em clientes.',
    tags: ['Copywriting', 'UX', 'Conversão'],
    accent: 'from-electric-400/30 via-deep-700/30 to-transparent',
    icon: BarChart3,
  },
]