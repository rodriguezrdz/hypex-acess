import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ParticlesFieldProps {
  className?: string
  /** Densidade: partículas por 10.000 px². */
  density?: number
  /** Cor das partículas. */
  color?: string
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  alpha: number
}

/**
 * Campo de partículas em canvas, leve e otimizado:
 * - pausa quando fora da tela (IntersectionObserver) e em aba oculta
 * - respeita prefers-reduced-motion (renderiza estático)
 * - limita devicePixelRatio e quantidade por área
 */
export function ParticlesField({
  className,
  density = 0.9,
  color = '103, 195, 255',
}: ParticlesFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let particles: Particle[] = []
    let width = 0
    let height = 0
    let running = false
    let visible = true

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const maxCount = 130

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(
        maxCount,
        Math.max(24, Math.floor((width * height * density) / 14000)),
      )
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: 0.6 + Math.random() * 1.4,
        alpha: 0.25 + Math.random() * 0.5,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      const linkDist = 110
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
        if (p.y < -10) p.y = height + 10
        if (p.y > height + 10) p.y = -10

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color}, ${p.alpha})`
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.hypot(dx, dy)
          if (dist < linkDist) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(${color}, ${(1 - dist / linkDist) * 0.08})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }
    }

    const loop = () => {
      if (!running || !visible) return
      draw()
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      if (running || !visible || reduce) return
      running = true
      raf = requestAnimationFrame(loop)
    }

    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) start()
        else stop()
      },
      { threshold: 0.05 },
    )

    const onVisibility = () => {
      if (document.hidden) stop()
      else if (visible) start()
    }

    resize()
    observer.observe(canvas)

    if (!reduce) {
      start()
      document.addEventListener('visibilitychange', onVisibility)
    } else {
      // reduced motion: desenha um quadro estático
      draw()
    }

    const onResize = () => {
      resize()
      if (reduce) draw()
    }
    window.addEventListener('resize', onResize)

    return () => {
      stop()
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [density, color, reduce])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    />
  )
}