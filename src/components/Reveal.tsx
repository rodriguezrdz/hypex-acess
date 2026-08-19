import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Atraso da animação em segundos. */
  delay?: number
  /** Deslocamento vertical inicial em px. */
  y?: number
  /** Anima apenas uma vez (default: true). */
  once?: boolean
}

/**
 * Wrapper de animação de entrada no scroll (fade + slide up).
 * Respeita prefers-reduced-motion automaticamente.
 */
export function Reveal({ children, className, delay = 0, y = 28, once = true }: RevealProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}