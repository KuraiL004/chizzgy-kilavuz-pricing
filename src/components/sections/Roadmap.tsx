import { Fragment, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  CircleAlert,
  Handshake,
  KeyRound,
  Repeat,
  Wallet,
} from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { paymentSchedule, pricingSummary, project, type Phase } from '@/data/project'
import type { WorkPackage } from '@/data/types'
import { formatCurrency, formatWeeks } from '@/lib/format'
import { getTotalWeeks } from '@/lib/pricing'
import { cn } from '@/lib/utils'

const phases = project.roadmap.phases
const currency = project.client.currency
const money = (n: number) => formatCurrency(n, currency)
const phaseTotal = (id: string) => pricingSummary.phases.find((p) => p.phaseId === id)?.total ?? 0
const installmentsOf = (id: string) => paymentSchedule.filter((p) => p.phaseId === id)
const totalWeeks = getTotalWeeks(phases)

const ease = [0.22, 1, 0.36, 1] as const

/** One step: "a → b → ara görüşme: c" rendered as a chain with checkpoints. */
function Step({ text }: { text: string }) {
  const parts = text.split(/\s*→\s*/)
  return (
    <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
      {parts.map((part, i) => {
        const checkpoint = /^ara görüşme/i.test(part)
        return (
          <Fragment key={i}>
            {i > 0 && (
              <ArrowRight className="size-3.5 shrink-0 text-subtle-foreground" aria-label="sonra" />
            )}
            {checkpoint ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand/12 px-2 py-0.5 text-xs font-medium text-brand">
                <BadgeCheck className="size-3.5" aria-hidden />
                {part.replace(/^ara görüşme:\s*/i, 'Ara görüşme: ')}
              </span>
            ) : (
              <span>{part}</span>
            )}
          </Fragment>
        )
      })}
    </span>
  )
}

function PackageCard({ pkg, index }: { pkg: WorkPackage; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 + index * 0.05, duration: 0.4, ease }}
      className="flex flex-col rounded-2xl border border-border bg-background/40 p-5"
    >
      <header className="flex items-start gap-3">
        {pkg.code && (
          <span className="shrink-0 rounded-md bg-secondary px-2 py-1 font-display text-xs font-semibold text-brand">
            Paket {pkg.code}
          </span>
        )}
        <h4 className="font-display text-base leading-snug font-semibold">{pkg.title}</h4>
      </header>
      <ol className="mt-4 flex flex-col gap-2.5 text-sm leading-snug text-foreground/90">
        {pkg.steps.map((step, i) => (
          <li key={step} className="flex gap-3">
            <span className="mt-0.5 font-display text-xs text-subtle-foreground tabular-nums">
              {i + 1}.
            </span>
            <Step text={step} />
          </li>
        ))}
      </ol>
      {pkg.note && (
        <p className="mt-4 flex items-start gap-2 border-t border-border pt-3 text-sm text-muted-foreground">
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
          <span>
            <span className="font-medium text-foreground">Dikkat: </span>
            {pkg.note}
          </span>
        </p>
      )}
    </motion.article>
  )
}

function PaymentCard({ phase }: { phase: Phase }) {
  const installments = installmentsOf(phase.id)
  return (
    <div className="flex h-fit flex-col gap-4 rounded-2xl border border-brand/30 bg-brand/[0.07] p-5">
      <div className="flex items-center gap-2 text-xs tracking-[0.18em] text-subtle-foreground uppercase">
        <Wallet className="size-4" aria-hidden /> {phase.label} ödemesi
      </div>
      <p className="font-display text-3xl font-semibold text-brand tabular-nums">
        {money(phaseTotal(phase.id))}
      </p>
      <ul className="flex flex-col gap-2">
        {installments.map((p) => (
          <li key={p.kind} className="rounded-xl bg-background/50 p-3">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm text-foreground/90">
                {p.kind === 'advance' ? 'İşin başında' : 'Teslimde'} %{p.percent}
              </span>
              <span className="font-display font-semibold whitespace-nowrap tabular-nums">
                {money(p.amount)}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">{p.trigger}</p>
          </li>
        ))}
      </ul>
      <dl className="flex flex-col gap-1.5 border-t border-border pt-3 text-sm">
        {phase.payments.map((item) => (
          <div key={item.title} className="flex justify-between gap-3">
            <dt className="text-muted-foreground">
              {item.title}
              {item.description && (
                <span className="block text-xs text-subtle-foreground">{item.description}</span>
              )}
              {item.note && <span className="block text-xs text-brand/80">{item.note}</span>}
            </dt>
            <dd className="font-display whitespace-nowrap tabular-nums">{money(item.price)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/** Shared body of an expanded phase (desktop panel + mobile accordion). */
function PhaseDetails({ phase }: { phase: Phase }) {
  return (
    <div className="flex flex-col gap-6">
      <p className="max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
        {phase.description}
      </p>
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-brand/40 bg-brand/10 px-4 py-3">
        <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-brand uppercase">
          <KeyRound className="size-4" aria-hidden /> Kapı
        </span>
        <span className="font-medium">{phase.gate}</span>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:gap-8">
        <div className="flex flex-col gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            {phase.packages.map((pkg, i) => (
              <PackageCard key={pkg.title} pkg={pkg} index={i} />
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border border-border-strong bg-surface-raised p-4">
              <Handshake className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
              <div>
                <p className="font-display font-semibold">{phase.delivery.title}</p>
                <p className="text-sm text-muted-foreground">{phase.delivery.text}</p>
              </div>
            </div>
            {phase.followUps?.map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-3 rounded-2xl border border-dashed border-border-strong p-4"
              >
                <Repeat className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                <div>
                  <p className="font-display font-semibold">{f.title}</p>
                  <p className="text-sm text-muted-foreground">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <PaymentCard phase={phase} />
      </div>
    </div>
  )
}

function PhaseMeta({ phase }: { phase: Phase }) {
  return (
    <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
      <span className="text-xs text-subtle-foreground">
        {phase.packages.length} iş paketi
        {phase.durationWeeks ? ` · ${formatWeeks(phase.durationWeeks)}` : ''}
      </span>
      <span className="inline-flex items-center rounded-full bg-brand/12 px-2.5 py-1 font-display text-xs font-medium whitespace-nowrap text-brand tabular-nums">
        {money(phaseTotal(phase.id))}
      </span>
    </span>
  )
}

function DesktopRoadmap({
  activeId,
  onSelect,
}: {
  activeId: string
  onSelect: (id: string) => void
}) {
  const activeIndex = phases.findIndex((p) => p.id === activeId)
  const active = phases[activeIndex]
  const progress = phases.length > 1 ? activeIndex / (phases.length - 1) : 1

  return (
    <div className="hidden lg:block">
      <div className="relative" role="tablist" aria-label="Proje aşamaları">
        <div
          aria-hidden
          className="absolute top-6 h-px bg-border-strong"
          style={{ left: `${50 / phases.length}%`, right: `${50 / phases.length}%` }}
        >
          <motion.div
            className="h-full origin-left bg-brand"
            animate={{ scaleX: progress }}
            transition={{ duration: 0.6, ease }}
          />
        </div>

        <ol
          className="relative grid"
          style={{ gridTemplateColumns: `repeat(${phases.length}, 1fr)` }}
        >
          {phases.map((phase, i) => {
            const isActive = phase.id === activeId
            const isDone = i < activeIndex
            return (
              <li key={phase.id} className="flex justify-center">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="roadmap-panel"
                  id={`phase-tab-${phase.id}`}
                  onClick={() => onSelect(phase.id)}
                  className="group flex flex-col items-center gap-2.5 rounded-xl px-2 pb-2 text-center outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    className={cn(
                      'relative grid size-12 place-items-center rounded-full border font-display text-sm font-semibold tabular-nums transition-colors duration-300',
                      isActive
                        ? 'border-brand bg-brand text-brand-foreground'
                        : isDone
                          ? 'border-brand/60 bg-background text-brand'
                          : 'border-border-strong bg-background text-muted-foreground group-hover:border-brand/50 group-hover:text-foreground',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="phase-ring"
                        className="absolute -inset-1.5 rounded-full border border-brand/40"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {i + 1}
                  </span>
                  <span className="text-xs tracking-[0.18em] text-subtle-foreground uppercase">
                    {phase.label}
                  </span>
                  <span
                    className={cn(
                      'font-display text-lg font-medium transition-colors',
                      isActive
                        ? 'text-foreground'
                        : 'text-muted-foreground group-hover:text-foreground',
                    )}
                  >
                    {phase.title}
                  </span>
                  <PhaseMeta phase={phase} />
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <div
        id="roadmap-panel"
        role="tabpanel"
        aria-labelledby={`phase-tab-${activeId}`}
        className="mt-10 overflow-hidden rounded-3xl border border-border bg-surface/70 p-8 xl:p-10"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="mb-4 flex items-baseline gap-4">
              <span className="font-display text-sm text-brand">{active.label}</span>
              <h3 className="text-3xl font-semibold">{active.title}</h3>
            </div>
            <PhaseDetails phase={active} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function MobileRoadmap({
  activeId,
  onSelect,
}: {
  activeId: string | null
  onSelect: (id: string | null) => void
}) {
  return (
    <ol className="relative flex flex-col gap-3 lg:hidden">
      <span aria-hidden className="absolute top-6 bottom-6 left-6 w-px bg-border-strong" />
      {phases.map((phase, i) => {
        const isOpen = phase.id === activeId
        return (
          <li key={phase.id} className="relative">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`phase-panel-${phase.id}`}
              onClick={() => onSelect(isOpen ? null : phase.id)}
              className="flex w-full items-center gap-4 rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  'relative z-10 grid size-12 shrink-0 place-items-center rounded-full border font-display text-sm font-semibold tabular-nums transition-colors',
                  isOpen
                    ? 'border-brand bg-brand text-brand-foreground'
                    : 'border-border-strong bg-background text-muted-foreground',
                )}
              >
                {i + 1}
              </span>
              <span className="flex min-w-0 flex-1 flex-col items-start gap-1 py-2">
                <span className="text-xs tracking-[0.18em] text-subtle-foreground uppercase">
                  {phase.label}
                </span>
                <span className="font-display text-lg font-medium">{phase.title}</span>
                <PhaseMeta phase={phase} />
              </span>
              <ChevronDown
                className={cn(
                  'size-5 shrink-0 text-muted-foreground transition-transform duration-300',
                  isOpen && 'rotate-180 text-brand',
                )}
                aria-hidden
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`phase-panel-${phase.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className="overflow-hidden"
                >
                  <div className="relative z-10 mt-3 rounded-2xl border border-border bg-surface p-4 sm:ml-16 sm:p-5">
                    <PhaseDetails phase={phase} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ol>
  )
}

export function Roadmap() {
  const [desktopActive, setDesktopActive] = useState(phases[0]?.id ?? '')
  const [mobileActive, setMobileActive] = useState<string | null>(phases[0]?.id ?? null)

  return (
    <section id="roadmap" className="py-section">
      <div className="container-page">
        <SectionHeading
          index="02"
          eyebrow="Yol Haritası"
          title="Proje Teslim Planı"
          description={`Proje ${phases.length} aşamadan oluşur${totalWeeks ? ` ve yaklaşık ${totalWeeks} hafta sürer` : ''}. Her aşama bir “kapı” ile başlar ve teslim toplantısıyla kapanır. Paketleri, ara onay görüşmelerini ve ödemeleri görmek için bir aşamaya tıklayın.`}
        />
        <Reveal>
          <DesktopRoadmap activeId={desktopActive} onSelect={setDesktopActive} />
          <MobileRoadmap activeId={mobileActive} onSelect={setMobileActive} />
        </Reveal>
      </div>
    </section>
  )
}
