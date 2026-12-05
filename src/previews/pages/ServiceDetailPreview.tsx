import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check, Compass, Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Art } from '../kit/art'
import { MiniButton, MiniEyebrow, MiniHeading, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const tabs = ['Overview', 'Process', 'Packages'] as const

const benefits = [
  'Bazar və rəqib analizi əsasında aydın hədəflər',
  '3 illik inkişaf yol xəritəsi',
  'Komanda ilə strateji sessiyalar',
  'Rüblük nəticə hesabatları',
]

const process = [
  {
    title: 'Audit',
    text: 'Mövcud vəziyyətin, rəqəmlərin və proseslərin təhlili.',
    weeks: '1–2 həftə',
  },
  { title: 'Workshops', text: 'Rəhbər heyətlə 3 strateji seminar.', weeks: '2 həftə' },
  { title: 'Roadmap', text: 'Prioritetlər, büdcə və məsuliyyətlər üzrə plan.', weeks: '1 həftə' },
  { title: 'Follow-up', text: 'İcranın izlənməsi və aylıq görüşlər.', weeks: '3 ay' },
]

const packages = [
  { name: 'Starter', price: 1500, features: ['Audit', '1 seminar', 'Qısa hesabat'] },
  {
    name: 'Growth',
    price: 3200,
    features: ['Audit', '3 seminar', 'Yol xəritəsi', '1 ay izləmə'],
    featured: true,
  },
  {
    name: 'Partner',
    price: 5800,
    features: ['Audit', '5 seminar', 'Yol xəritəsi', '3 ay izləmə', 'Fərdi məsləhətçi'],
  },
]

export function ServiceDetailPreview({ page, parent, navigate }: PreviewProps) {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Overview')
  const [seats, setSeats] = useState(1)

  return (
    <>
      <MiniPageHeader
        dark
        crumbs={[
          { label: 'Home', pageId: 'home' },
          ...(parent ? [{ label: parent.title, pageId: parent.id }] : []),
          { label: page.title },
        ]}
        title="Business Strategy"
        lead="Şirkətinizin növbəti 3 ili üçün ölçülə bilən hədəflər və real icra planı hazırlayırıq."
        onCrumb={navigate}
      />

      <MiniSection>
        <div className="grid gap-10 @4xl:grid-cols-[1.6fr_1fr]">
          <div>
            <div
              role="tablist"
              aria-label="Service sections"
              className="mb-8 flex gap-6 border-b border-preview-border"
            >
              {tabs.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={cn(
                    'relative pb-3 text-sm font-medium transition-colors',
                    tab === t ? 'text-preview-fg' : 'text-preview-fg-muted hover:text-preview-fg',
                  )}
                >
                  {t}
                  {tab === t && (
                    <motion.span
                      layoutId="detail-tab"
                      className="absolute inset-x-0 -bottom-px h-0.5 bg-preview-fg"
                    />
                  )}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {tab === 'Overview' && (
                  <div>
                    <Art index={0} icon={Compass} className="aspect-[16/8] rounded-2xl" />
                    <MiniHeading className="mt-8 text-2xl @3xl:text-3xl">What you get</MiniHeading>
                    <ul className="mt-5 grid gap-3 @2xl:grid-cols-2">
                      {benefits.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 rounded-xl bg-preview-muted p-3.5 text-sm"
                        >
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-preview-accent">
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {tab === 'Process' && (
                  <ol className="flex flex-col gap-3">
                    {process.map((s, i) => (
                      <li
                        key={s.title}
                        className="flex gap-4 rounded-2xl border border-preview-border p-4"
                      >
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-preview-dark font-display text-sm text-preview-accent">
                          0{i + 1}
                        </span>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-display font-semibold">{s.title}</h3>
                            <span className="text-xs text-preview-fg-muted">{s.weeks}</span>
                          </div>
                          <p className="mt-1 text-sm text-preview-fg-muted">{s.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
                {tab === 'Packages' && (
                  <div className="grid gap-4 @3xl:grid-cols-3">
                    {packages.map((p) => (
                      <div
                        key={p.name}
                        className={cn(
                          'flex flex-col rounded-2xl border p-5',
                          p.featured
                            ? 'border-preview-dark bg-preview-dark text-white'
                            : 'border-preview-border',
                        )}
                      >
                        <p className="font-display font-semibold">{p.name}</p>
                        <p className="mt-2 font-display text-3xl font-semibold">
                          {p.price.toLocaleString('az-AZ')} ₼
                        </p>
                        <ul className="mt-4 flex flex-1 flex-col gap-2 text-sm">
                          {p.features.map((f) => (
                            <li key={f} className="flex items-center gap-2">
                              <Check
                                className={cn('size-4', p.featured ? 'text-preview-accent' : '')}
                              />
                              {f}
                            </li>
                          ))}
                        </ul>
                        <MiniButton
                          variant={p.featured ? 'primary' : 'outline'}
                          className="mt-5"
                          onClick={() => navigate('contact')}
                        >
                          Choose
                        </MiniButton>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <aside className="h-fit rounded-3xl bg-preview-muted p-6 @4xl:sticky @4xl:top-20">
            <MiniEyebrow>Quick estimate</MiniEyebrow>
            <p className="font-display text-lg font-semibold">Team workshops</p>
            <p className="mt-1 text-sm text-preview-fg-muted">İştirakçı qrupların sayını seçin.</p>
            <div className="mt-5 flex items-center justify-between rounded-full bg-preview-surface p-1.5">
              <button
                type="button"
                aria-label="Decrease"
                onClick={() => setSeats((s) => Math.max(1, s - 1))}
                className="grid size-9 place-items-center rounded-full hover:bg-preview-muted"
              >
                <Minus className="size-4" />
              </button>
              <span className="font-display text-lg font-semibold tabular-nums">
                {seats} {seats === 1 ? 'group' : 'groups'}
              </span>
              <button
                type="button"
                aria-label="Increase"
                onClick={() => setSeats((s) => Math.min(10, s + 1))}
                className="grid size-9 place-items-center rounded-full hover:bg-preview-muted"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <p className="mt-5 text-xs text-preview-fg-muted">Təxmini qiymət</p>
            <motion.p
              key={seats}
              initial={{ opacity: 0.4, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-3xl font-semibold tabular-nums"
            >
              {(900 * seats).toLocaleString('az-AZ')} ₼
            </motion.p>
            <MiniButton variant="dark" className="mt-5 w-full" onClick={() => navigate('contact')}>
              Request a proposal <ArrowRight />
            </MiniButton>
          </aside>
        </div>
      </MiniSection>
    </>
  )
}
