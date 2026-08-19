import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { services } from '@/data/services'
import { site } from '@/data/site'
import { buildWhatsAppLink } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

interface FormState {
  name: string
  company: string
  email: string
  whatsapp: string
  service: string
  message: string
}

type Errors = Partial<Record<keyof FormState, string>>
type Status = 'idle' | 'sending' | 'sent'

const initialForm: FormState = {
  name: '',
  company: '',
  email: '',
  whatsapp: '',
  service: '',
  message: '',
}

function validate(form: FormState): Errors {
  const errors: Errors = {}

  if (form.name.trim().length < 2) errors.name = 'Informe seu nome.'
  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Informe um e-mail válido.'
  }
  const digits = form.whatsapp.replace(/\D/g, '')
  if (digits.length < 10) errors.whatsapp = 'Informe um WhatsApp válido com DDD.'
  if (form.message.trim().length < 10) {
    errors.message = 'Conte um pouco mais (mínimo de 10 caracteres).'
  }
  return errors
}

function fieldClass(hasError: boolean) {
  return cn(
    'w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-mist-600',
    'transition-all duration-300 focus:border-electric-500/60 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-electric-500/20',
    hasError
      ? 'border-red-500/50 focus:border-red-500/60 focus:ring-red-500/20'
      : 'border-white/[0.09] hover:border-white/[0.16]',
  )
}

interface FieldProps {
  id: keyof FormState
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}

function Field({ id, label, required, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[13px] font-medium text-mist-300">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-electric-400">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

/**
 * Formulário de contato.
 * Sem backend: envia a mensagem direto para o WhatsApp da Hypex
 * (número configurável em src/data/site.ts).
 */
export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  const setField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) return

    setStatus('sending')
    const lines = [
      `Olá, Hypex Acess! Tenho interesse nos seus serviços.`,
      ``,
      `Nome: ${form.name.trim()}`,
      form.company.trim() ? `Empresa: ${form.company.trim()}` : '',
      `E-mail: ${form.email.trim()}`,
      `WhatsApp: ${form.whatsapp.trim()}`,
      form.service ? `Serviço desejado: ${form.service}` : '',
      ``,
      `Mensagem: ${form.message.trim()}`,
    ].filter(Boolean)

    window.open(buildWhatsAppLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
    setStatus('sent')
    setTimeout(() => {
      setForm(initialForm)
      setStatus('idle')
    }, 6000)
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass rounded-2xl p-6 sm:p-8"
      aria-label="Formulário de contato"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Nome" required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Seu nome"
            value={form.name}
            onChange={(e) => setField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={fieldClass(Boolean(errors.name))}
          />
        </Field>

        <Field id="company" label="Empresa" error={errors.company}>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Nome da empresa (opcional)"
            value={form.company}
            onChange={(e) => setField('company', e.target.value)}
            className={fieldClass(Boolean(errors.company))}
          />
        </Field>

        <Field id="email" label="E-mail" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="voce@empresa.com.br"
            value={form.email}
            onChange={(e) => setField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={fieldClass(Boolean(errors.email))}
          />
        </Field>

        <Field id="whatsapp" label="WhatsApp" required error={errors.whatsapp}>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(11) 99999-9999"
            value={form.whatsapp}
            onChange={(e) => setField('whatsapp', e.target.value)}
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? 'whatsapp-error' : undefined}
            className={fieldClass(Boolean(errors.whatsapp))}
          />
        </Field>

        <Field id="service" label="Serviço desejado" error={errors.service}>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={(e) => setField('service', e.target.value)}
            className={cn(fieldClass(Boolean(errors.service)), 'appearance-none')}
          >
            <option value="" className="bg-ink-900">
              Selecione um serviço
            </option>
            {services.map((service) => (
              <option key={service.id} value={service.title} className="bg-ink-900">
                {service.title}
              </option>
            ))}
            <option value="Outro" className="bg-ink-900">
              Outro
            </option>
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field id="message" label="Mensagem" required error={errors.message}>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Conte para a Hypex o que você precisa…"
              value={form.message}
              onChange={(e) => setField('message', e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className={cn(fieldClass(Boolean(errors.message)), 'resize-none')}
            />
          </Field>
        </div>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={status === 'sending'}
          className={cn(
            'group relative inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white',
            'bg-gradient-to-r from-electric-500 to-electric-600 shadow-glow transition-all duration-300',
            'hover:shadow-glow-soft hover:brightness-110',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-400',
            'disabled:cursor-not-allowed disabled:opacity-70',
          )}
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Enviando…
            </>
          ) : (
            <>
              <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
              Enviar mensagem
            </>
          )}
        </button>

        <AnimatePresence>
          {status === 'sent' && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role="status"
              className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] px-4 py-3 text-sm text-emerald-300"
            >
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              Mensagem pronta! Confirmamos no WhatsApp ({site.whatsapp.number.replace(
                /(\d{2})(\d{2})(\d{5})(\d{4})/,
                '+$1 $2 $3-$4',
              )})
            </motion.p>
          )}
        </AnimatePresence>

        <p className="mt-4 text-center text-xs leading-relaxed text-mist-600">
          Ao enviar, você será direcionado ao nosso WhatsApp com a mensagem pronta.
          Respondemos em horário comercial.
        </p>
      </div>
    </form>
  )
}