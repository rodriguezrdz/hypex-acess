import {
  Bot,
  Briefcase,
  Megaphone,
  Rocket,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'

export interface Service {
  id: string
  icon: LucideIcon
  title: string
  description: string
  highlights: string[]
}

export const services: Service[] = [
  {
    id: 'sites-ia',
    icon: Bot,
    title: 'Sites com IA',
    description:
      'Criamos sites modernos, rápidos e estratégicos utilizando tecnologias modernas e Inteligência Artificial para ajudar sua empresa a ter uma presença digital profissional.',
    highlights: ['Design profissional', 'Alta performance', 'Desenvolvimento acelerado por IA'],
  },
  {
    id: 'meta-ads',
    icon: Megaphone,
    title: 'Meta Ads',
    description:
      'Criamos campanhas estratégicas no Meta Ads com foco em geração de vendas, aquisição de clientes e crescimento.',
    highlights: ['Segmentação estratégica', 'Anúncios otimizados', 'Foco em resultado'],
  },
  {
    id: 'landing-pages',
    icon: Rocket,
    title: 'Landing Pages',
    description:
      'Desenvolvemos páginas de alta conversão pensadas para transformar visitantes em clientes.',
    highlights: ['Copy persuasiva', 'Design de conversão', 'Carregamento rápido'],
  },
  {
    id: 'marketing-digital',
    icon: TrendingUp,
    title: 'Marketing Digital',
    description:
      'Estratégias digitais para posicionar sua empresa, alcançar novos clientes e aumentar suas oportunidades de venda.',
    highlights: ['Posicionamento', 'Novos canais', 'Mais oportunidades'],
  },
  {
    id: 'solucoes-ia',
    icon: Sparkles,
    title: 'Soluções com IA',
    description:
      'Utilizamos Inteligência Artificial para criar soluções, automações e experiências digitais mais inteligentes.',
    highlights: ['Automações', 'Experiências inteligentes', 'Produtividade'],
  },
  {
    id: 'freelance-digital',
    icon: Briefcase,
    title: 'Freelance Digital',
    description:
      'Desenvolvimento de projetos digitais personalizados para empresas, profissionais e empreendedores.',
    highlights: ['Projetos sob medida', 'Escopo flexível', 'Entrega profissional'],
  },
]
