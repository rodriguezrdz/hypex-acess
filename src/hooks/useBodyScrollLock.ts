import { useEffect } from 'react'

/** Trava o scroll do body enquanto um overlay (ex.: menu mobile) está aberto. */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [locked])
}