import {
  BarChart3,
  Bot,
  Compass,
  Gauge,
  LineChart,
  Palette,
  Target,
  type LucideIcon,
} from 'lucide-react'

export interface Differentiator {
  id: string
  icon: LucideIcon
  title: string
  description: string
}

export const whyUs: Differentiator[] = [
  {
    id: 'estrategia',
    icon: Target,
    title: 'Estratégia',
    description:
      'Cada projeto começa entendendo o objetivo e o público da empresa.',
  },
  {
    id: 'tecnologia',
    icon: Bot,
    title: 'Tecnologia',
    description:
      'Utilizamos tecnologias modernas e Inteligência Artificial para criar soluções eficientes.',
  },
  {
    id: 'performance',
    icon: Gauge,
    title: 'Performance',
    description:
      'Nosso foco é transformar presença digital em resultados mensuráveis.',
  },
  {
    id: 'personalizacao',
    icon: Palette,
    title: 'Personalização',
    description:
      'Cada projeto é desenvolvido de acordo com a necessidade do cliente.',
  },
  {
    id: 'visao-negocio',
    icon: LineChart,
    title: 'Visão de negócio',
    description:
      'Não criamos apenas sites bonitos. Criamos ferramentas para ajudar empresas a crescer.',
  },
]

export interface ProcessStep {
  id: string
  number: string
  icon: LucideIcon
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  {
    id: 'diagnostico',
    number: '01',
    icon: Compass,
    title: 'Diagnóstico',
    description: 'Entendemos o negócio, público e objetivos.',
  },
  {
    id: 'estrategia',
    number: '02',
    icon: Target,
    title: 'Estratégia',
    description: 'Definimos a melhor estratégia digital.',
  },
  {
    id: 'desenvolvimento',
    number: '03',
    icon: BarChart3,
    title: 'Desenvolvimento',
    description: 'Criamos o site, landing page ou solução digital.',
  },
  {
    id: 'aquisicao',
    number: '04',
    icon: Target,
    title: 'Aquisição',
    description: 'Estruturamos campanhas e estratégias de tráfego.',
  },
  {
    id: 'otimizacao',
    number: '05',
    icon: Gauge,
    title: 'Otimização',
    description:
      'Analisamos os resultados e buscamos melhorar continuamente.',
  },
]
