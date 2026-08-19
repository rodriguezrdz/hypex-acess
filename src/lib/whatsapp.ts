import { site } from '@/data/site'

/** Gera o link do WhatsApp com mensagem pré-preenchida. */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`
}

/** Link padrão do WhatsApp usado nos CTAs. */
export function whatsappLink(): string {
  return buildWhatsAppLink(site.whatsapp.defaultMessage)
}