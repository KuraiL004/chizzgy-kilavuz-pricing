import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, CheckCircle2, Clock, Copy, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { cn } from '@/lib/utils'
import { MiniButton, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const topics = ['Consulting', 'Finance', 'Training', 'Other'] as const

interface FormState {
  name: string
  email: string
  phone: string
  message: string
  topic: (typeof topics)[number]
}

type Errors = Partial<Record<keyof FormState, string>>

const EMPTY: FormState = { name: '', email: '', phone: '', message: '', topic: 'Consulting' }

function validate(values: FormState): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Adınızı daxil edin.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Düzgün e-poçt ünvanı daxil edin.'
  if (values.message.trim().length < 10) errors.message = 'Mesaj ən azı 10 simvol olmalıdır.'
  return errors
}

function Field({
  label,
  error,
  children,
  htmlFor,
}: {
  label: string
  error?: string
  children: ReactNode
  htmlFor: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-xs font-semibold text-preview-fg">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="text-xs text-red-600"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputClass = (invalid?: boolean) =>
  cn(
    'w-full rounded-xl border bg-preview-surface px-3.5 py-2.5 text-sm text-preview-fg transition-colors outline-none placeholder:text-preview-fg-muted/60 focus:border-preview-fg focus:ring-2 focus:ring-preview-accent/60',
    invalid ? 'border-red-400' : 'border-preview-border',
  )

function CopyRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mail
  label: string
  value: string
}) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      /* Clipboard may be blocked; still show feedback in the mockup. */
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group flex w-full items-center gap-3 rounded-2xl border border-preview-border bg-preview-surface p-4 text-left transition-colors hover:border-preview-fg/30"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-preview-muted">
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-preview-fg-muted">{label}</span>
        <span className="block truncate text-sm font-medium">{value}</span>
      </span>
      <span className="text-xs text-preview-fg-muted">
        {copied ? (
          <span className="flex items-center gap-1 text-green-700">
            <Check className="size-3.5" /> Copied
          </span>
        ) : (
          <Copy className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
        )}
      </span>
    </button>
  )
}

export function ContactPreview({ page, navigate, brand, domain }: PreviewProps) {
  const [values, setValues] = useState<FormState>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('sending')
    timer.current = window.setTimeout(() => setStatus('sent'), 1400)
  }

  return (
    <>
      <MiniPageHeader
        crumbs={[{ label: 'Home', pageId: 'home' }, { label: page.title }]}
        title="Let’s talk about your goals"
        lead="Formu doldurun, komandamız bir iş günü ərzində sizinlə əlaqə saxlayacaq."
        onCrumb={navigate}
      />

      <MiniSection>
        <div className="grid gap-8 @4xl:grid-cols-[1.4fr_1fr]">
          <div className="relative rounded-3xl border border-preview-border bg-preview-surface p-5 @3xl:p-8">
            <AnimatePresence mode="wait" initial={false}>
              {status === 'sent' ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-80 flex-col items-center justify-center text-center"
                  role="status"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 16, delay: 0.1 }}
                    className="grid size-16 place-items-center rounded-full bg-preview-accent"
                  >
                    <CheckCircle2 className="size-8 text-preview-accent-fg" />
                  </motion.span>
                  <h3 className="mt-5 font-display text-2xl font-semibold">Message sent!</h3>
                  <p className="mt-2 max-w-sm text-sm text-preview-fg-muted">
                    Təşəkkür edirik, {values.name.split(' ')[0]}. Müraciətiniz qəbul olundu —
                    tezliklə {values.email} ünvanına cavab yazacağıq.
                  </p>
                  <MiniButton
                    variant="outline"
                    className="mt-6"
                    onClick={() => {
                      setValues(EMPTY)
                      setStatus('idle')
                    }}
                  >
                    Send another message
                  </MiniButton>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-5"
                >
                  <div>
                    <p className="mb-2 text-xs font-semibold">Topic</p>
                    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Topic">
                      {topics.map((t) => (
                        <button
                          key={t}
                          type="button"
                          role="radio"
                          aria-checked={values.topic === t}
                          onClick={() => set('topic', t)}
                          className={cn(
                            'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                            values.topic === t
                              ? 'border-preview-fg bg-preview-fg text-white'
                              : 'border-preview-border hover:border-preview-fg',
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-5 @2xl:grid-cols-2">
                    <Field label="Full name" error={errors.name} htmlFor="c-name">
                      <input
                        id="c-name"
                        value={values.name}
                        onChange={(e) => set('name', e.target.value)}
                        placeholder="Adınız və soyadınız"
                        aria-invalid={!!errors.name}
                        className={inputClass(!!errors.name)}
                      />
                    </Field>
                    <Field label="Email" error={errors.email} htmlFor="c-email">
                      <input
                        id="c-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => set('email', e.target.value)}
                        placeholder="ad@şirkət.az"
                        aria-invalid={!!errors.email}
                        className={inputClass(!!errors.email)}
                      />
                    </Field>
                  </div>
                  <Field label="Phone (optional)" htmlFor="c-phone">
                    <input
                      id="c-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => set('phone', e.target.value)}
                      placeholder="+994 __ ___ __ __"
                      className={inputClass()}
                    />
                  </Field>
                  <Field label="Message" error={errors.message} htmlFor="c-message">
                    <textarea
                      id="c-message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => set('message', e.target.value)}
                      placeholder="Layihəniz və ya sualınız barədə qısa yazın…"
                      aria-invalid={!!errors.message}
                      className={cn(inputClass(!!errors.message), 'resize-none')}
                    />
                  </Field>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-preview-fg-muted">
                      Məlumatlarınız üçüncü tərəflərlə paylaşılmır.
                    </p>
                    <MiniButton type="submit" variant="dark" disabled={status === 'sending'}>
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="animate-spin" /> Sending…
                        </>
                      ) : (
                        <>
                          Send message <Send />
                        </>
                      )}
                    </MiniButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <aside className="flex flex-col gap-3">
            <CopyRow icon={Mail} label="Email" value={`info@${domain}`} />
            <CopyRow icon={Phone} label="Phone" value="+994 12 000 00 00" />
            <div className="flex items-center gap-3 rounded-2xl border border-preview-border bg-preview-surface p-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-preview-muted">
                <Clock className="size-4" />
              </span>
              <span>
                <span className="block text-xs text-preview-fg-muted">Working hours</span>
                <span className="block text-sm font-medium">B.e. – Cümə, 09:00 – 18:00</span>
              </span>
            </div>
            {/* Map placeholder */}
            <div className="relative min-h-48 flex-1 overflow-hidden rounded-2xl border border-preview-border bg-[#e9ecdf]">
              <div
                aria-hidden
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    'linear-gradient(#d3d8c4 1px, transparent 1px), linear-gradient(90deg, #d3d8c4 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div
                aria-hidden
                className="absolute top-1/3 -left-4 h-3 w-[120%] -rotate-12 bg-white/80"
              />
              <div
                aria-hidden
                className="absolute top-0 left-2/3 h-full w-3 rotate-6 bg-white/80"
              />
              <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
                <span className="rounded-full bg-preview-dark px-3 py-1 text-[11px] font-medium whitespace-nowrap text-white shadow-lg">
                  {brand} Office
                </span>
                <motion.span
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                >
                  <MapPin className="size-8 fill-preview-accent text-preview-dark" />
                </motion.span>
              </div>
              <p className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-2.5 py-1.5 text-xs backdrop-blur">
                Nizami küç. 00, Bakı
              </p>
            </div>
          </aside>
        </div>
      </MiniSection>
    </>
  )
}
