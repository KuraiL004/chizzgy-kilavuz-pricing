import { useEffect, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { FlipText } from '@/components/common/FlipText'
import { BrandTitle, Figure, Pill } from '@/components/common/Brand'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { paymentSchedule, pricingSummary, project, type Phase } from '@/data/project'
import { PhaseMap } from '@/components/roadmap/PhaseMap'
import { formatCurrency, formatWeeks } from '@/lib/format'
import { getTotalWeeks } from '@/lib/pricing'
import { approvalsOf, laneName } from '@/lib/phaseMap'
import { characterColor } from '@/lib/brand'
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

/** Each phase carries the colour of its lead character everywhere on the page. */
const phaseColor = (id: string) => {
  const p = phases.find((ph) => ph.id === id)
  return p ? characterColor(p.characters[0]) : undefined
}

/** Colour the word "Tasarım" pink when it opens a phase's first line. */
function phaseHeadline(phase: Phase): [ReactNode, ReactNode] {
  const [line1, line2] = phase.headline
  if (line1.startsWith('Tasarım')) {
    return [
      <>
        <FlipText text="Tasarım" className="text-char-pink" />
        {line1.slice('Tasarım'.length)}
      </>,
      line2,
    ]
  }
  return [line1, line2]
}

const approvalCount = phases.reduce((n, p) => n + approvalsOf(p).length, 0)

/** Small label above a block, as a rounded pill (deck name-card style). */
function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('leading-none', className)}>
      <Pill>{children}</Pill>
    </p>
  )
}

function BlockHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-8 max-w-2xl">
      <h3 className="font-display text-2xl font-black tracking-[-0.01em] uppercase md:text-3xl">
        {title}
      </h3>
      {lead && <p className="mt-2 text-muted-foreground">{lead}</p>}
    </div>
  )
}

/* ── 1. Executive summary ─────────────────────────────────────────────── */

function ExecSummary() {
  const facts = [
    { label: 'Toplam yatırım', value: money(pricingSummary.total) },
    { label: 'Aşama', value: String(phases.length), color: characterColor('blue') },
    {
      label: 'Ödeme noktası',
      value: String(paymentSchedule.length),
      color: characterColor('pink'),
    },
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
            <dd
              className="font-display text-4xl leading-none font-black tracking-tight whitespace-nowrap text-brand tabular-nums md:text-5xl"
              style={'color' in f ? { color: f.color } : undefined}
            >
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
            className="flex flex-col rounded-3xl border border-border bg-surface/70 p-6 sm:p-7"
            style={active ? { borderColor: phaseColor(phase.id) } : undefined}
          >
            <div className="flex items-end justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="font-display text-6xl leading-[0.8] font-black tabular-nums"
                  style={{ color: phaseColor(phase.id) }}
                  aria-hidden
                >
                  {i + 1}
                </span>
                {active && <Pill tone="lime">Sıradaki</Pill>}
              </div>
              <span className="flex items-end gap-1 print:hidden" aria-hidden>
                {phase.characters.map((c, j) => (
                  <Figure key={c} character={c} height={64} delay={0.1 * (i + j)} />
                ))}
              </span>
            </div>
            <Pill className="mt-6 self-start">{phase.label}</Pill>
            <BrandTitle
              as="h3"
              lines={phaseHeadline(phase)}
              accent={phase.characters[0]}
              className="mt-3 text-3xl"
            />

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
              <span
                className="font-display text-3xl font-black whitespace-nowrap tabular-nums"
                style={{ color: phaseColor(phase.id) }}
              >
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
            const color = phaseColor(p.phaseId)
            return (
              <li key={`${p.phaseId}-${p.kind}`} className="relative pl-8 md:pr-4 md:pl-0">
                <span
                  aria-hidden
                  className="absolute top-0.5 left-0 block size-3.5 rounded-full border-2 bg-background md:static"
                  style={{ borderColor: color, backgroundColor: advance ? undefined : color }}
                />
                <Eyebrow className="md:mt-5">
                  {p.phaseLabel} · {advance ? 'Başta' : 'Teslimde'}
                </Eyebrow>
                <p
                  className="mt-1.5 font-display text-2xl font-black whitespace-nowrap tabular-nums"
                  style={{ color }}
                >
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
        <span className="font-display text-2xl font-black text-brand tabular-nums">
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
            <Pill color={phase.characters[0]}>{phase.label}</Pill>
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

function PhaseDetail({ phase }: { phase: Phase }) {
  return (
    <details className="group rounded-3xl border border-border bg-surface/40 open:bg-surface/70 print:border-0 print:bg-transparent print:not-first:break-before-page">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl p-5 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-7 sm:py-6 print:py-3 [&::-webkit-details-marker]:hidden">
        <span className="flex flex-col items-start gap-3 print:gap-2">
          <Pill color={phase.characters[0]}>{phase.label}</Pill>
          <BrandTitle
            as="h3"
            lines={phaseHeadline(phase)}
            accent={phase.characters[0]}
            className="text-2xl sm:text-3xl print:text-2xl"
          />
        </span>
        <span className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground print:hidden">
          <span className="group-open:hidden">Detayları gör</span>
          <span className="hidden group-open:inline">Gizle</span>
          <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
        </span>
      </summary>

      <div className="flex flex-col gap-8 border-t border-border p-5 sm:p-7">
        <p className="max-w-3xl leading-relaxed text-muted-foreground">{phase.description}</p>

        <PhaseMap phase={phase} />

        {phase.packages.some((p) => p.note) && (
          <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
            {phase.packages
              .filter((p) => p.note)
              .map((p) => (
                <li key={p.code}>
                  <span className="font-medium text-foreground">
                    Paket {p.code} · {laneName(p.title)}:
                  </span>{' '}
                  {p.note}
                </li>
              ))}
          </ul>
        )}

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
              <dd
                className="font-display whitespace-nowrap tabular-nums"
                style={{ color: phaseColor(phase.id) }}
              >
                {money(phaseTotal(phase.id))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </details>
  )
}

/** Open every detail panel while printing, then restore what the reader had open. */
function usePrintOpenDetails() {
  useEffect(() => {
    let closed: HTMLDetailsElement[] = []
    const before = () => {
      closed = [...document.querySelectorAll<HTMLDetailsElement>('#roadmap details:not([open])')]
      closed.forEach((d) => (d.open = true))
    }
    const after = () => closed.forEach((d) => (d.open = false))
    window.addEventListener('beforeprint', before)
    window.addEventListener('afterprint', after)
    return () => {
      window.removeEventListener('beforeprint', before)
      window.removeEventListener('afterprint', after)
    }
  }, [])
}

export function Roadmap() {
  usePrintOpenDetails()
  return (
    <section id="roadmap" className="py-section print:break-before-page">
      <div className="container-page">
        <SectionHeading
          index="02"
          eyebrow="Yol Haritası"
          accent="green"
          title={['Proje yol', 'haritası.']}
          description="Üç aşama, sırasıyla. Her aşama bir ödemeyle başlar ve teslim toplantısıyla kapanır."
          className="print:mb-6"
        />

        <Reveal>
          <ExecSummary />
        </Reveal>
        <Reveal className="mt-5">
          <Overview />
        </Reveal>

        <Reveal className="mt-14 print:mt-0 print:break-before-page print:pt-8">
          <PaymentFlow />
        </Reveal>

        <Reveal className="mt-14 print:mt-10">
          <YourPart />
        </Reveal>

        <Reveal className="mt-14 print:mt-0 print:break-before-page print:pt-8">
          <BlockHeading
            title="Detaylar"
            lead="Her aşamanın haritası: hangi işler aynı anda yürür, onayınız nerede gerekir, ödemeler ne zaman. Düğümlerin üzerine gelince açıklama çıkar."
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
