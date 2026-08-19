export type ClassValue = string | false | null | undefined

/** Junta classes condicionalmente, ignorando valores vazios. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ')
}