import { useEffect, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { Avatar, BrandTitle, Figure, Pill } from '@/components/common/Brand'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { project, type Phase } from '@/data/project'
import { phaseMaps } from '@/data/roadmap'
import { PhaseMap } from '@/components/roadmap/PhaseMap'
import { characterColor } from '@/lib/brand'

/*
 * Written for CEOs, in two layers:
 *   1. Overview — what do I get at the end of each phase?
 *   2. Details  — one collapsible row per phase (closed by default) that opens
 *                 its work map (data/roadmap.ts): what runs in parallel and
 *                 where your approval is needed. No dates.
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
              {phaseMaps[phase.id].outcomes.map((o) => (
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

/* ── 2. Detail layer: one collapsible row per phase, opening to its work map ── */

function PhaseDetail({ phase, index }: { phase: Phase; index: number }) {
  const map = phaseMaps[phase.id]
  const approvals = map.lanes.reduce((n, l) => n + (l.approvals?.length ?? 0), 0)
  const heads = [...new Set(map.lanes.map((l) => l.character))]
  return (
    <AccordionItem
      value={phase.id}
      className="border-b border-border first:border-t print:break-inside-avoid print:not-first:break-before-page"
    >
      <AccordionTrigger className="items-center gap-4 rounded-none py-5 hover:no-underline sm:gap-6 sm:py-6 [&>[data-slot=accordion-trigger-icon]]:size-5">
        <span
          aria-hidden
          className="w-8 shrink-0 font-display text-4xl leading-none font-[1000] tabular-nums sm:w-10 sm:text-5xl"
          style={{ color: phaseColor(phase.id) }}
        >
          {index + 1}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex flex-col font-display text-lg leading-snug font-bold sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2 sm:text-xl">
            <span style={{ color: phaseColor(phase.id) }}>{phase.label}</span>
            <span>
              <span aria-hidden className="mr-2 text-subtle-foreground max-sm:hidden">
                ·
              </span>
              {phase.title}
            </span>
          </span>
          <span className="text-sm font-medium text-muted-foreground">
            {map.lanes.length} iş kolu · {approvals ? `${approvals} onay noktası` : 'ara onay yok'}
          </span>
        </span>
        <span aria-hidden className="hidden shrink-0 items-center -space-x-1.5 md:flex">
          {heads.map((c) => (
            <Avatar key={c} character={c} className="h-8" />
          ))}
        </span>
        <span className="hidden shrink-0 text-sm font-medium text-muted-foreground sm:inline print:hidden">
          <span className="group-aria-expanded/accordion-trigger:hidden">Haritayı gör</span>
          <span className="hidden group-aria-expanded/accordion-trigger:inline">Gizle</span>
        </span>
      </AccordionTrigger>
      {/* overflow-y clips the open/close animation; overflow-x stays visible so the
          wide desktop map can break out of the column. */}
      <AccordionContent
        style={{ overflowX: 'visible', overflowY: 'clip' }}
        className="flex h-auto flex-col gap-5 pt-1 pb-8 [&_p:not(:last-child)]:mb-0"
      >
        <p className="max-w-3xl leading-relaxed text-muted-foreground">{phase.description}</p>
        <PhaseMap phase={phase} map={map} />
      </AccordionContent>
    </AccordionItem>
  )
}

/** Open every phase while printing, then restore what the reader had open. */
function usePrintOpenAll(open: string[], setOpen: (v: string[]) => void) {
  const beforePrint = useRef<string[] | null>(null)
  useEffect(() => {
    const onBefore = () => {
      beforePrint.current ??= open
      flushSync(() => setOpen(phases.map((p) => p.id)))
    }
    const onAfter = () => {
      setOpen(beforePrint.current ?? [])
      beforePrint.current = null
    }
    window.addEventListener('beforeprint', onBefore)
    window.addEventListener('afterprint', onAfter)
    return () => {
      window.removeEventListener('beforeprint', onBefore)
      window.removeEventListener('afterprint', onAfter)
    }
  }, [open, setOpen])
}

function PhaseDetails() {
  const [open, setOpen] = useState<string[]>([])
  usePrintOpenAll(open, setOpen)
  return (
    <Accordion type="multiple" value={open} onValueChange={setOpen}>
      {phases.map((phase, i) => (
        <PhaseDetail key={phase.id} phase={phase} index={i} />
      ))}
    </Accordion>
  )
}

export function Roadmap() {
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
            lead="Bir aşamaya tıklayın, iş akışı haritası açılır: alt alta duran işler aynı anda yürür, çubukların konumu yalnızca sırayı gösterir. Onayınız olmadan bir sonraki adıma geçilmez."
          />
          <PhaseDetails />
        </Reveal>
      </div>
    </section>
  )
}
