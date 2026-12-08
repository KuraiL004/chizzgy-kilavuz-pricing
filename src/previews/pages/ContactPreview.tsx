import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Paperclip,
  Phone,
  Printer,
  Send,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { CONTACT } from '../kit/content'
import { crumbsFor } from '../kit/site'
import { MiniButton, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const topics = ['Bayrak', 'Bayrak direği', 'Dijital baskı', 'Promosyon', 'Diğer'] as const

interface FormState {
  name: string
  email: string
  phone: string
  quantity: string
  message: string
  topic: (typeof topics)[number]
}

type Errors = Partial<Record<keyof FormState, string>>

const EMPTY: FormState = {
  name: '',
  email: '',
  phone: '',
  quantity: '',
  message: '',
  topic: 'Bayrak',
}

function validate(values: FormState): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Lütfen adınızı girin.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Geçerli bir e-posta adresi girin.'
  if (values.message.trim().length < 10) errors.message = 'Mesaj en az 10 karakter olmalı.'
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
      <label htmlFor={htmlFor} className="text-xs font-semibold text-kv-text">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="text-xs text-kv-red-dark"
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
    'w-full rounded-xl border bg-kv-bg px-3.5 py-2.5 text-sm text-kv-text transition-colors outline-none placeholder:text-kv-text-muted/80 focus:border-kv-red focus:ring-2 focus:ring-kv-red/60',
    invalid ? 'border-kv-red' : 'border-kv-border',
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
      className="group flex w-full items-center gap-3 rounded-2xl border border-kv-border bg-kv-bg p-4 text-left transition-colors hover:border-kv-blue-dark/30"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-kv-red-soft text-kv-red">
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-kv-text-muted">{label}</span>
        <span className="block truncate text-sm font-medium">{value}</span>
      </span>
      <span className="text-xs text-kv-text-muted">
        {copied ? (
          <span className="flex items-center gap-1 text-kv-blue-dark">
            <Check className="size-3.5" /> Kopyalandı
          </span>
        ) : (
          <Copy className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
        )}
      </span>
    </button>
  )
}

export function ContactPreview({ page, navigate, brand, domain }: PreviewProps) {
  const [file, setFile] = useState<string | null>(null)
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
        crumbs={crumbsFor(page)}
        title="Teklif alın, birlikte üretelim"
        lead="Formu doldurun ya da bizi arayın; ekibimiz size dönüş yapsın."
        onCrumb={navigate}
      />

      <MiniSection>
        <div className="grid gap-8 @4xl:grid-cols-[1.4fr_1fr]">
          <div className="relative rounded-3xl border border-kv-border bg-kv-bg p-5 @3xl:p-8">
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
                    className="grid size-16 place-items-center rounded-full bg-kv-red"
                  >
                    <CheckCircle2 className="size-8 text-white" />
                  </motion.span>
                  <h3 className="mt-5 font-display text-2xl font-semibold">Talebiniz alındı!</h3>
                  <p className="mt-2 max-w-sm text-sm text-kv-text-muted">
                    Teşekkürler {values.name.split(' ')[0]}. {values.topic} talebiniz için
                    teklifimizi kısa süre içinde {values.email} adresine göndereceğiz.
                  </p>
                  <MiniButton
                    variant="outline"
                    className="mt-6"
                    onClick={() => {
                      setValues(EMPTY)
                      setFile(null)
                      setStatus('idle')
                    }}
                  >
                    Yeni talep gönder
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
                    <p className="mb-2 text-xs font-semibold">Ürün grubu</p>
                    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Ürün grubu">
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
                              ? 'border-kv-red bg-kv-red text-white'
                              : 'border-kv-border hover:border-kv-blue-dark',
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-5 @2xl:grid-cols-2">
                    <Field label="Ad soyad" error={errors.name} htmlFor="c-name">
                      <input
                        id="c-name"
                        value={values.name}
                        onChange={(e) => set('name', e.target.value)}
                        placeholder="Adınız ve soyadınız"
                        aria-invalid={!!errors.name}
                        className={inputClass(!!errors.name)}
                      />
                    </Field>
                    <Field label="E-posta" error={errors.email} htmlFor="c-email">
                      <input
                        id="c-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => set('email', e.target.value)}
                        placeholder="ad@sirket.com"
                        aria-invalid={!!errors.email}
                        className={inputClass(!!errors.email)}
                      />
                    </Field>
                  </div>
                  <div className="grid gap-5 @2xl:grid-cols-2">
                    <Field label="Telefon" htmlFor="c-phone">
                      <input
                        id="c-phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        placeholder="+90 5__ ___ __ __"
                        className={inputClass()}
                      />
                    </Field>
                    <Field label="Adet / ölçü (isteğe bağlı)" htmlFor="c-qty">
                      <input
                        id="c-qty"
                        value={values.quantity}
                        onChange={(e) => set('quantity', e.target.value)}
                        placeholder="ör. 50 adet, 100 × 150 cm"
                        className={inputClass()}
                      />
                    </Field>
                  </div>
                  <Field label="Mesajınız" error={errors.message} htmlFor="c-message">
                    <textarea
                      id="c-message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => set('message', e.target.value)}
                      placeholder="Projenizi, kullanım alanını ve teslim tarihini kısaca yazın…"
                      aria-invalid={!!errors.message}
                      className={cn(inputClass(!!errors.message), 'resize-none')}
                    />
                  </Field>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setFile(file ? null : 'logo-ve-olculer.pdf')}
                      className="flex items-center gap-2 text-xs text-kv-text-muted hover:text-kv-text"
                    >
                      <Paperclip className="size-4" />
                      {file ? `${file} · kaldır` : 'Logo / tasarım dosyası ekle'}
                    </button>
                    <MiniButton type="submit" disabled={status === 'sending'}>
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="animate-spin" /> Gönderiliyor…
                        </>
                      ) : (
                        <>
                          Teklif iste <Send />
                        </>
                      )}
                    </MiniButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <aside className="flex flex-col gap-3">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-3 rounded-2xl border border-kv-border bg-kv-bg p-4 transition-transform hover:-translate-y-0.5"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#25d366] text-white">
                <MessageCircle className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-kv-text-muted">WhatsApp hattı</span>
                <span className="block text-sm font-semibold">[doğrulanacak]</span>
              </span>
            </a>
            <CopyRow icon={Mail} label="E-posta" value={`info@${domain}`} />
            <CopyRow icon={Phone} label="Telefon" value={CONTACT.phone} />
            <CopyRow icon={Printer} label="Faks" value={CONTACT.fax} />
            <div className="flex items-center gap-3 rounded-2xl border border-kv-border bg-kv-bg p-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-kv-red-soft text-kv-red">
                <Clock className="size-4" />
              </span>
              <span>
                <span className="block text-xs text-kv-text-muted">Çalışma saatleri</span>
                <span className="block text-sm font-medium">{CONTACT.hours}</span>
              </span>
            </div>
            {/* Map placeholder */}
            <div className="relative min-h-48 flex-1 overflow-hidden rounded-2xl border border-kv-border bg-kv-bg-alt">
              <div
                aria-hidden
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    'linear-gradient(color-mix(in srgb, var(--kv-blue) 22%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--kv-blue) 22%, transparent) 1px, transparent 1px)',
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
                <span className="rounded-full bg-kv-red px-3 py-1 text-[11px] font-medium whitespace-nowrap text-white shadow-lg">
                  {brand} Genel Merkez
                </span>
                <motion.span
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                >
                  <MapPin className="size-8 fill-kv-red text-kv-navy" />
                </motion.span>
              </div>
              <p className="absolute right-3 bottom-3 left-3 rounded-lg bg-white/90 px-2.5 py-1.5 text-xs backdrop-blur">
                {CONTACT.offices[0].address}
              </p>
            </div>
          </aside>
        </div>
      </MiniSection>

      {/* Offices */}
      <MiniSection className="bg-kv-bg-alt">
        <div className="grid gap-4 @3xl:grid-cols-3">
          {CONTACT.offices.map((o) => (
            <div key={o.name} className="flex flex-col gap-3 rounded-2xl bg-kv-bg p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-kv-red-soft text-kv-red">
                <MapPin className="size-4" />
              </span>
              <p className="font-display text-lg font-semibold">{o.name}</p>
              <p className="flex-1 text-sm leading-relaxed text-kv-text-muted">{o.address}</p>
              <p className="flex items-center gap-2 text-sm font-medium">
                <Phone className="size-4 text-kv-red" /> Telefon: {o.phone}
              </p>
            </div>
          ))}
        </div>
      </MiniSection>
    </>
  )
}
