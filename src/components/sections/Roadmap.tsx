import { Fragment, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { paymentSchedule, pricingSummary, project, type Phase } from '@/data/project'
import type { WorkPackage } from '@/data/types'
import { formatCurrency, formatWeeks } from '@/lib/format'
import { getTotalWeeks } from '@/lib/pricing'
import { cn } from '@/lib/utils'

/*
 * Written for CEOs: four layers, each answering one question.
 *   1. Executive summary   — what is it, how much, how many steps?
 *   2. Overview            — what do I get at the end of each phase?
 *   3. Payment flow        — when do I pay how much?
 *   4. Your part           — which meetings / approvals need me?
 * The work packages and steps (technical terms included) sit underneath in
 * closed "Detayları gör" panels.
 */

const { roadmap, client } = project
const phases = roadmap.phases
const money = (n: number) => formatCurrency(n, client.currency)
const phaseTotal = (id: string) => pricingSummary.phases.find((p) => p.phaseId === id)?.total ?? 0
const installment = (id: string, kind: 'advance' | 'delivery') =>
  paymentSchedule.find((p) => p.phaseId === id && p.kind === kind)
const totalWeeks = getTotalWeeks(phases)
/** Highlighted in lime: the phase the client is in (or about to start). */
const activeId = roadmap.activePhaseId ?? phases[0]?.id

const CHECKPOINT = /^ara görüşme:\s*/i
/** "Görsel yön onayı (moodboard)" → "Görsel yön onayı". */
const plain = (s: string) => s.replace(/\s*\([^)]*\)/g, '').trim()

/** Approval meetings of a phase, read from the "ara görüşme: …" step segments. */
function approvalsOf(phase: Phase) {
  return phase.packages.flatMap((pkg) =>
    pkg.steps.flatMap((step) =>
      step
        .split(/\s*→\s*/)
        .filter((part) => CHECKPOINT.test(part))
        .map((part) => ({
          text: plain(part.replace(CHECKPOINT, '')),
          context: pkg.plainTitle ?? plain(pkg.title),
        })),
    ),
  )
}
const approvalCount = phases.reduce((n, p) => n + approvalsOf(p).length, 0)

function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'text-xs font-medium tracking-[0.18em] text-subtle-foreground uppercase',
        className,
      )}
    >
      {children}
    </p>
  )
}

function BlockHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-8 max-w-2xl">
      <h3 className="text-2xl font-semibold md:text-3xl">{title}</h3>
      {lead && <p className="mt-2 text-muted-foreground">{lead}</p>}
    </div>
  )
}

/* ── 1. Executive summary ─────────────────────────────────────────────── */

function ExecSummary() {
  const facts = [
    { label: 'Toplam yatırım', value: money(pricingSummary.total) },
    { label: 'Aşama', value: String(phases.length) },
    { label: 'Ödeme noktası', value: String(paymentSchedule.length) },
    ...(totalWeeks ? [{ label: 'Süre', value: formatWeeks(totalWeeks) }] : []),
  ]
  return (
    <div className="grid gap-8 rounded-3xl border border-border bg-surface/70 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-14">
      <div>
        <Eyebrow>Yönetici özeti</Eyebrow>
        <p className="mt-3 max-w-xl font-display text-xl leading-snug font-medium text-balance md:text-2xl">
          {roadmap.summary}
        </p>
      </div>
      <dl className="grid grid-cols-2 gap-x-10 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-12">
        {facts.map((f, i) => (
          <div key={f.label} className={cn('flex flex-col-reverse', i === 0 && 'col-span-2')}>
            <dt className="mt-1 text-sm text-muted-foreground">{f.label}</dt>
            <dd className="font-display text-4xl leading-none font-semibold tracking-tight whitespace-nowrap text-brand tabular-nums md:text-5xl">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/* ── 2. Overview: all phases side by side ─────────────────────────────── */

function Overview() {
  return (
    <ol className="grid gap-4 md:grid-cols-3 md:gap-5" aria-label="Aşamalar">
      {phases.map((phase, i) => {
        const active = phase.id === activeId
        return (
          <li
            key={phase.id}
            className={cn(
              'flex flex-col rounded-3xl border bg-surface/70 p-6 sm:p-7',
              active ? 'border-brand/60' : 'border-border',
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className={cn(
                  'font-display text-5xl leading-none font-semibold tabular-nums',
                  active ? 'text-brand' : 'text-foreground/25',
                )}
                aria-hidden
              >
                {i + 1}
              </span>
              {active && (
                <span className="rounded-full border border-brand/50 px-2.5 py-1 text-xs font-medium text-brand">
                  Sıradaki
                </span>
              )}
            </div>
            <Eyebrow className="mt-6">{phase.label}</Eyebrow>
            <h3 className="mt-1 text-2xl font-semibold">{phase.title}</h3>

            <p className="mt-6 text-sm font-medium text-muted-foreground">
              Bu aşamanın sonunda elinizde
            </p>
            <ul className="mt-3 flex flex-1 flex-col gap-2">
              {phase.outcomes.map((o) => (
                <li key={o} className="flex gap-3 leading-snug">
                  <span
                    aria-hidden
                    className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-foreground/40"
                  />
                  {o}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-baseline justify-between gap-3 border-t border-border pt-4">
              <span className="text-sm text-muted-foreground">Tutar</span>
              <span className="font-display text-3xl font-semibold whitespace-nowrap text-brand tabular-nums">
                {money(phaseTotal(phase.id))}
              </span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/* ── 3. Payment flow: every installment on one line ──────────────────── */

function PaymentFlow() {
  return (
    <div id="payment-flow" className="scroll-mt-24">
      <BlockHeading
        title="Ödeme akışı"
        lead={`Her aşamanın yarısı başlarken, kalan yarısı teslim toplantısında ödenir. Toplam ${paymentSchedule.length} ödeme.`}
      />
      <div className="relative">
        {/* Line: vertical on mobile, horizontal from md */}
        <span
          aria-hidden
          className="absolute top-2 bottom-2 left-[6px] w-px bg-border-strong md:top-[6px] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto"
        />
        <ol className="relative grid gap-6 md:grid-cols-6 md:gap-0">
          {paymentSchedule.map((p) => {
            const advance = p.kind === 'advance'
            const active = p.phaseId === activeId
            return (
              <li key={`${p.phaseId}-${p.kind}`} className="relative pl-8 md:pr-4 md:pl-0">
                <span
                  aria-hidden
                  className={cn(
                    'absolute top-0.5 left-0 block size-3.5 rounded-full border-2 md:static',
                    active ? 'border-brand' : 'border-foreground/40',
                    advance ? 'bg-background' : active ? 'bg-brand' : 'bg-foreground/40',
                  )}
                />
                <Eyebrow className="md:mt-5">
                  {p.phaseLabel} · {advance ? 'Başta' : 'Teslimde'}
                </Eyebrow>
                <p className="mt-1.5 font-display text-2xl font-semibold whitespace-nowrap text-brand tabular-nums">
                  {money(p.amount)}
                </p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{p.trigger}</p>
              </li>
            )
          })}
        </ol>
      </div>
      <p className="mt-8 flex items-baseline justify-end gap-3 border-t border-border pt-4">
        <span className="text-sm text-muted-foreground">Toplam</span>
        <span className="font-display text-2xl font-semibold text-brand tabular-nums">
          {money(pricingSummary.total)}
        </span>
      </p>
    </div>
  )
}

/* ── 4. Your part: meetings, approvals and payments per phase ─────────── */

interface Expectation {
  text: string
  context: string
  amount?: number
}

function expectationsOf(phase: Phase): Expectation[] {
  const start = installment(phase.id, 'advance')
  const end = installment(phase.id, 'delivery')
  return [
    {
      text: phase.startEvent,
      context: `Ödeme · işin başında %${start?.percent ?? phase.advancePercent}`,
      amount: start?.amount,
    },
    ...approvalsOf(phase).map((a) => ({
      text: a.text,
      context: `Ara onay toplantısı · ${a.context}`,
    })),
    { text: phase.delivery.title, context: phase.delivery.text, amount: end?.amount },
  ]
}

function YourPart() {
  return (
    <div>
      <BlockHeading
        title="Sizden beklenenler"
        lead={`Toplam ${approvalCount} ara onay toplantısı, ${phases.length} teslim toplantısı ve ${paymentSchedule.length} ödeme. Onay gelmeden sonraki adıma geçilmez.`}
      />
      <div className="grid gap-4 md:grid-cols-3 md:gap-5">
        {phases.map((phase) => (
          <section
            key={phase.id}
            aria-label={`${phase.label}: sizden beklenenler`}
            className="rounded-3xl border border-border bg-surface/70 p-6"
          >
            <Eyebrow>{phase.label}</Eyebrow>
            <h4 className="mt-1 text-lg font-semibold">{phase.title}</h4>
            <ul className="mt-4 divide-y divide-border">
              {expectationsOf(phase).map((item) => (
                <li key={item.text} className="flex gap-3 py-3">
                  <span
                    aria-hidden
                    className="mt-1 size-4 shrink-0 rounded-[5px] border border-border-strong"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-baseline justify-between gap-3">
                      <span className="font-medium">{item.text}</span>
                      {item.amount !== undefined && (
                        <span className="font-display whitespace-nowrap tabular-nums">
                          {money(item.amount)}
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{item.context}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

/* ── 5. Detail layer (closed by default) ──────────────────────────────── */

/** "a → b → ara görüşme: c" as a chain; checkpoints are set apart. */
function Step({ text }: { text: string }) {
  const parts = text.split(/\s*→\s*/)
  return (
    <span>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <span className="px-1.5 text-subtle-foreground" aria-label="sonra">
              →
            </span>
          )}
          {CHECKPOINT.test(part) ? (
            <span className="rounded-md bg-secondary px-1.5 py-0.5 font-medium">
              {part.replace(CHECKPOINT, 'Ara görüşme: ')}
            </span>
          ) : (
            part
          )}
        </Fragment>
      ))}
    </span>
  )
}

function PackageCard({ pkg }: { pkg: WorkPackage }) {
  return (
    <article className="flex flex-col rounded-2xl border border-border bg-background/40 p-5">
      <header>
        {pkg.code && <Eyebrow>Paket {pkg.code}</Eyebrow>}
        <h5 className="mt-1 font-display text-base leading-snug font-semibold">{pkg.title}</h5>
      </header>
      <ol className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-foreground/90">
        {pkg.steps.map((step, i) => (
          <li key={step} className="flex gap-3">
            <span className="font-display text-xs leading-6 text-subtle-foreground tabular-nums">
              {i + 1}.
            </span>
            <Step text={step} />
          </li>
        ))}
      </ol>
      {pkg.note && (
        <p className="mt-4 border-t border-border pt-3 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Dikkat: </span>
          {pkg.note}
        </p>
      )}
    </article>
  )
}

function PhaseDetail({ phase }: { phase: Phase }) {
  return (
    <details className="group rounded-3xl border border-border bg-surface/40 open:bg-surface/70">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl p-5 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-7 [&::-webkit-details-marker]:hidden">
        <span className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
          <Eyebrow>{phase.label}</Eyebrow>
          <span className="font-display text-lg font-semibold">{phase.title}</span>
        </span>
        <span className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground">
          <span className="group-open:hidden">Detayları gör</span>
          <span className="hidden group-open:inline">Gizle</span>
          <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
        </span>
      </summary>

      <div className="flex flex-col gap-8 border-t border-border p-5 sm:p-7">
        <p className="max-w-3xl leading-relaxed text-muted-foreground">{phase.description}</p>

        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-subtle-foreground">Başlangıç koşulu</dt>
            <dd className="mt-1 font-medium">{phase.gate}</dd>
          </div>
          <div>
            <dt className="text-subtle-foreground">Kapanış</dt>
            <dd className="mt-1 font-medium">
              {phase.delivery.title}: {phase.delivery.text}
            </dd>
          </div>
          {phase.followUps?.map((f) => (
            <div key={f.title}>
              <dt className="text-subtle-foreground">Sonrasında</dt>
              <dd className="mt-1 font-medium">
                {f.title}: {f.text}
              </dd>
            </div>
          ))}
        </dl>

        <div>
          <Eyebrow className="mb-3">İş paketleri</Eyebrow>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {phase.packages.map((pkg) => (
              <PackageCard key={pkg.title} pkg={pkg} />
            ))}
          </div>
        </div>

        <div className="max-w-2xl">
          <Eyebrow className="mb-3">Kalemler</Eyebrow>
          <dl className="divide-y divide-border text-sm">
            {phase.payments.map((item) => (
              <div key={item.title} className="flex justify-between gap-4 py-2.5">
                <dt>
                  <span className="font-medium">{item.title}</span>
                  {item.description && (
                    <span className="block text-muted-foreground">{item.description}</span>
                  )}
                  {item.note && <span className="block text-muted-foreground">{item.note}</span>}
                </dt>
                <dd className="font-display whitespace-nowrap tabular-nums">{money(item.price)}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 py-2.5 font-semibold">
              <dt>Aşama toplamı</dt>
              <dd className="font-display whitespace-nowrap text-brand tabular-nums">
                {money(phaseTotal(phase.id))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </details>
  )
}

export function Roadmap() {
  return (
    <section id="roadmap" className="py-section print:break-before-page">
      <div className="container-page">
        <SectionHeading
          index="02"
          eyebrow="Yol Haritası"
          title="Proje Yol Haritası"
          description="Üç aşama, sırasıyla. Her aşama bir ödemeyle başlar ve teslim toplantısıyla kapanır."
          className="print:mb-6"
        />

        <Reveal>
          <ExecSummary />
        </Reveal>
        <Reveal className="mt-5">
          <Overview />
        </Reveal>

        <Reveal className="mt-20 print:mt-0 print:break-before-page print:pt-8">
          <PaymentFlow />
        </Reveal>

        <Reveal className="mt-20 print:mt-10">
          <YourPart />
        </Reveal>

        <Reveal className="mt-20 print:hidden">
          <BlockHeading
            title="Detaylar"
            lead="İş paketleri, adımlar ve kalemler. Teknik terimler parantez içinde."
          />
          <div className="flex flex-col gap-3">
            {phases.map((phase) => (
              <PhaseDetail key={phase.id} phase={phase} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
