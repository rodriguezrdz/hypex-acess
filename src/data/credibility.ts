import {
  Gauge,
  MousePointerClick,
  Target,
  Cpu,
  type LucideIcon,
} from 'lucide-react'

export interface Concept {
  id: string
  label: string
  icon: LucideIcon
}

export interface DemoStat {
  id: string
  value: string
  label: string
}

export const concepts: Concept[] = [
  { id: 'estrategia', label: 'Estratégia', icon: Target },
  { id: 'tecnologia', label: 'Tecnologia', icon: Cpu },
  { id: 'performance', label: 'Performance', icon: Gauge },
  { id: 'conversao', label: 'Conversão', icon: MousePointerClick },
]

/**
 * Números DEMONSTRATIVOS — valores ilustrativos.
 * Substitua pelos resultados reais da empresa quando existirem.
 */
export const demoStats: DemoStat[] = [
  { id: 'projetos', value: '+50', label: 'Projetos digitais' },
  { id: 'campanhas', value: '+120', label: 'Campanhas' },
  { id: 'empresas', value: '+30', label: 'Empresas atendidas' },
]