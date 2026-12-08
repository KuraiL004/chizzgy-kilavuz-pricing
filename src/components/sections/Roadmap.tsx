import { useEffect, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { BrandTitle, Figure, Pill } from '@/components/common/Brand'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { project, type Phase } from '@/data/project'
import { PhaseMap } from '@/components/roadmap/PhaseMap'
import { laneName } from '@/lib/phaseMap'
import { characterColor } from '@/lib/brand'

/*
 * Written for CEOs, in two layers:
 *   1. Overview — what do I get at the end of each phase?
 *   2. Details  — closed "Detayları gör" panels with each phase's map:
 *                 which work runs in parallel and where your approval is needed.
 * Money lives only in the Investment section.
 */

const { roadmap } = project
const phases = roadmap.phases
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
        <span className="text-char-pink" data-cube-roll>
          Tasarım
        </span>
        {line1.slice('Tasarım'.length)}
      </>,
      line2,
    ]
  }
  return [line1, line2]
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

/* ── 1. Overview: all phases side by side ─────────────────────────────── */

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
          </li>
        )
      })}
    </ol>
  )
}

/* ── 2. Detail layer (closed by default) ──────────────────────────────── */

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
          index="04"
          eyebrow="Yol Haritası"
          accent="green"
          title={['Proje yol', 'haritası.']}
          description="Üç aşama, sırasıyla. Her aşama sizin onayınızla ilerler ve teslim toplantısıyla kapanır."
          className="print:mb-6"
        />

        <Reveal>
          <Overview />
        </Reveal>

        <Reveal className="mt-14 print:mt-0 print:break-before-page print:pt-8">
          <BlockHeading
            title="Detaylar"
            lead="Her aşamanın haritası: hangi işler aynı anda yürür, onayınız nerede alınır (ayrıntı için adımların üzerine gelin). Her adımda kontrol sizde; onayınız olmadan bir sonraki adıma geçilmez."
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
