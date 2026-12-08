import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Quote } from 'lucide-react'
import { cn } from '@/lib/utils'
import { REFERENCES, TESTIMONIALS } from '../kit/content'
import { crumbsFor } from '../kit/site'
import { MiniButton, MiniEyebrow, MiniHeading, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const sectors = ['Tümü', 'Spor', 'Kurumsal', 'Kamu', 'Etkinlik'] as const

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')

export function ReferencesPreview({ page, navigate }: PreviewProps) {
  const [sector, setSector] = useState<(typeof sectors)[number]>('Tümü')
  const visible = REFERENCES.filter((r) => sector === 'Tümü' || r.sector === sector)

  return (
    <>
      <MiniPageHeader
        crumbs={crumbsFor(page)}
        title="Bize güvenen kurumlar"
        lead="Spor kulüplerinden kamu kurumlarına, holdinglerden fuar organizatörlerine kadar yüzlerce markayla çalıştık."
        onCrumb={navigate}
      />

      <MiniSection>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Sektöre göre filtrele">
            {sectors.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={sector === s}
                onClick={() => setSector(s)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  sector === s
                    ? 'border-kv-red bg-kv-red text-white'
                    : 'border-kv-border text-kv-text-muted hover:border-kv-blue-dark hover:text-kv-text',
                )}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="text-sm text-kv-text-muted tabular-nums">{visible.length} referans</p>
        </div>

        <motion.ul layout className="grid grid-cols-2 gap-3 @2xl:grid-cols-3 @4xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((r) => (
              <motion.li
                key={r.name}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25 }}
                className="group flex aspect-[3/2] flex-col items-center justify-center gap-2 rounded-2xl border border-kv-border bg-kv-bg p-4 grayscale transition-all hover:border-kv-blue-dark/30 hover:shadow-lg hover:grayscale-0"
              >
                <span className="grid size-12 place-items-center rounded-full bg-kv-red-soft font-display text-sm font-semibold text-kv-red-dark">
                  {initials(r.name)}
                </span>
                <span className="text-center font-display text-sm font-semibold">{r.name}</span>
                <span className="text-[11px] text-kv-text-muted">{r.sector}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </MiniSection>

      <MiniSection className="bg-kv-bg-alt">
        <MiniEyebrow>Müşteri yorumları</MiniEyebrow>
        <MiniHeading>Onların cümleleriyle</MiniHeading>
        <div className="mt-8 grid gap-4 @3xl:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-3xl bg-kv-bg p-6">
              <Quote className="size-7 text-kv-navy/15" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="block font-semibold">{t.name}</span>
                <span className="text-xs text-kv-text-muted">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </MiniSection>

      <MiniSection>
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-kv-navy p-8 text-white @3xl:flex-row @3xl:items-center">
          <div>
            <h3 className="font-display text-2xl font-semibold">Projelerimizi yakından görün</h3>
            <p className="mt-1 text-sm text-white/60">
              Referanslarımız için yaptığımız işleri portfolyoda inceleyin.
            </p>
          </div>
          <MiniButton onClick={() => navigate('portfolio')}>
            Portfolyo <ArrowRight />
          </MiniButton>
        </div>
      </MiniSection>
    </>
  )
}
