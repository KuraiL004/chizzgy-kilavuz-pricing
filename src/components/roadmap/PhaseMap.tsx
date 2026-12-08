import type { CSSProperties, ReactNode } from 'react'
import { motion } from 'motion/react'
import { Check, ChevronDown, Play, Square } from 'lucide-react'
import type { Phase } from '@/data/types'
import type { MapApproval, MapLane, MapNote, MapStep, PhaseMapData } from '@/data/roadmap'
import { characterColor } from '@/lib/brand'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/common/Brand'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

/*
 * Horizontal work map of one phase: one lane per priced item, bars left to
 * right. Bars sit on an invisible order grid (`PhaseMapData.cols`), so their
 * position shows only ORDER and what runs in PARALLEL: no dates, weeks or
 * durations. Client approvals are lime diamonds where a bar ends.
 * Below lg the same data is drawn as a vertical timeline (MobileMap): lanes
 * stacked as cards, steps top to bottom, approvals and notes in place.
 * No money here: payments are shown only in the Investment section.
 */

const ease = [0.22, 1, 0.36, 1] as const
/** Narrowest a grid column may get before the board scrolls sideways (px). */
const minCol = (cols: number) => (cols >= 10 ? 84 : 110)
/** Row heights inside a lane (px). */
const APPROVAL_ROW = 38
const BAR_ROW = 46

const laneStyle = (lane: MapLane) => ({ '--c': characterColor(lane.character) }) as CSSProperties

function Bar({ step, delay }: { step: MapStep; delay: number }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.button
          type="button"
          data-draw
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay, ease }}
          className="relative mx-1 flex h-[46px] min-w-0 items-center self-center overflow-hidden rounded-[10px] border border-[color-mix(in_oklab,var(--c)_45%,transparent)] bg-[color-mix(in_oklab,var(--c)_16%,transparent)] pr-2 pl-3.5 text-left text-[12.5px] leading-[1.12] font-bold transition-colors outline-none hover:bg-[color-mix(in_oklab,var(--c)_26%,transparent)] focus-visible:ring-2 focus-visible:ring-ring"
          style={{ gridColumn: `${step.start} / span ${step.span}`, gridRow: 'bars' }}
        >
          <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-[var(--c)]" />
          <span className="line-clamp-3">{step.label}</span>
        </motion.button>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-64 text-[13px] leading-snug">
        {step.detail ?? step.label}
      </TooltipContent>
    </Tooltip>
  )
}

/** Lime diamond on the line above the bars, where column `col` ends. */
function Approval({ approval }: { approval: MapApproval }) {
  const right = approval.side === 'right'
  return (
    <div className="relative" style={{ gridColumn: approval.col, gridRow: 'approvals' }}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            className="absolute top-1/2 right-0 z-10 grid size-7 translate-x-1/2 -translate-y-1/2 place-items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={approval.label}
          >
            <span className="grid size-5 rotate-45 place-items-center rounded-[5px] bg-brand shadow-[0_0_0_4px_var(--surface)]">
              <Check
                className="size-3 -rotate-45 text-brand-foreground"
                strokeWidth={3.5}
                aria-hidden
              />
            </span>
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-64 text-[13px] leading-snug">
          {approval.detail ?? approval.label}
        </TooltipContent>
      </Tooltip>
      {/* short stem down to the bar */}
      <span
        aria-hidden
        className="absolute right-0 w-0.5 translate-x-1/2 bg-brand"
        style={{ top: APPROVAL_ROW / 2 + 12, height: APPROVAL_ROW / 2 - 8 }}
      />
      <span
        className={cn(
          'absolute top-1/2 -translate-y-1/2 text-xs font-bold whitespace-nowrap text-brand',
          right ? 'left-[calc(100%+18px)]' : 'right-[18px]',
        )}
      >
        {approval.label}
      </span>
    </div>
  )
}

function Note({ note }: { note: MapNote }) {
  return (
    <p
      className="self-start pl-2.5 text-xs leading-snug text-muted-foreground"
      style={{ gridColumn: `${note.start} / span ${note.span}`, gridRow: 'notes' }}
    >
      <span aria-hidden className="text-subtle-foreground">
        ↳{' '}
      </span>
      {note.text}
    </p>
  )
}

function LaneLabel({ lane }: { lane: MapLane }) {
  return (
    <div className="sticky left-0 z-20 flex items-center gap-2.5 bg-surface py-4 pr-3 md:pr-4">
      <Avatar character={lane.character} className="h-7 md:h-9" />
      <div className="min-w-0">
        <p className="text-[13px] leading-tight font-bold md:text-[15px]">{lane.name}</p>
        {lane.sub && (
          <p className="mt-1 text-[11px] leading-snug text-muted-foreground md:text-xs">
            {lane.sub}
          </p>
        )}
      </div>
    </div>
  )
}

function Lane({ lane, index, cols }: { lane: MapLane; index: number; cols: number }) {
  const rows = [
    lane.approvals?.length && `[approvals] ${APPROVAL_ROW}px`,
    `[bars] ${BAR_ROW}px`,
    lane.notes?.length && '[notes] auto',
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <div
      className="grid grid-cols-[var(--label-w)_minmax(0,1fr)] border-t border-border"
      style={laneStyle(lane)}
    >
      <LaneLabel lane={lane} />
      <div
        className={cn(
          'grid content-center gap-y-1 py-3.5',
          index % 2 === 1 && 'bg-foreground/[0.025]',
        )}
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridTemplateRows: rows }}
      >
        {lane.approvals?.map((a) => (
          <Approval key={a.label} approval={a} />
        ))}
        {lane.steps.map((s) => (
          <Bar key={s.label} step={s} delay={0.05 * (s.start - 1) + 0.08 * index} />
        ))}
        {lane.notes?.map((n) => (
          <Note key={n.text} note={n} />
        ))}
      </div>
    </div>
  )
}

function Milestones({ phase, map }: { phase: Phase; map: PhaseMapData }) {
  return (
    <div className="grid grid-cols-[var(--label-w)_minmax(0,1fr)]">
      <div className="sticky left-0 z-20 bg-surface" />
      <div className="flex items-start justify-between gap-6 pb-3">
        <div className="flex items-center gap-2">
          <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-brand text-brand-foreground">
            <Play className="size-3 fill-current" aria-hidden />
          </span>
          <span className="text-[13px] leading-tight font-bold">
            Başlangıç
            <small className="block text-xs font-medium text-muted-foreground">{map.start}</small>
          </span>
        </div>
        <div className="flex flex-row-reverse items-center gap-2 text-right">
          <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-foreground text-background">
            <Square className="size-2.5 fill-current" aria-hidden />
          </span>
          <span className="text-[13px] leading-tight font-bold">
            Teslim toplantısı
            <small className="block text-xs font-medium text-muted-foreground">
              {phase.delivery.text}
            </small>
          </span>
        </div>
      </div>
    </div>
  )
}

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] text-muted-foreground">
      <span className="flex items-center gap-2">
        <span className="h-2.5 w-[22px] rounded-[5px] bg-subtle-foreground" />
        İş adımı
      </span>
      <span className="flex items-center gap-2">
        <span className="size-[11px] rotate-45 rounded-[2px] bg-brand" />
        Sizin onayınız
      </span>
    </div>
  )
}

/* ── Phone and tablet (below lg): a vertical timeline ──────────────────── */

type MobileItem =
  { kind: 'step'; step: MapStep; note?: MapNote } | { kind: 'approval'; approval: MapApproval }

/** Steps top to bottom; a note follows the step it starts at, an approval the step it closes. */
function mobileItems(lane: MapLane): MobileItem[] {
  const items: MobileItem[] = []
  const notes = [...(lane.notes ?? [])]
  const approvals = [...(lane.approvals ?? [])]
  for (const step of [...lane.steps].sort((x, y) => x.start - y.start)) {
    const n = notes.findIndex((x) => x.start === step.start)
    items.push({ kind: 'step', step, note: n >= 0 ? notes.splice(n, 1)[0] : undefined })
    const end = step.start + step.span - 1
    for (
      let i = approvals.findIndex((x) => x.col === end);
      i >= 0;
      i = approvals.findIndex((x) => x.col === end)
    ) {
      items.push({ kind: 'approval', approval: approvals.splice(i, 1)[0] })
    }
  }
  approvals.forEach((approval) => items.push({ kind: 'approval', approval }))
  return items
}

/** A bar; when it has more to say, a tap opens the explanation underneath. */
function MobileBar({ step }: { step: MapStep }) {
  const base =
    'relative overflow-hidden rounded-[10px] border border-[color-mix(in_oklab,var(--c)_45%,transparent)] bg-[color-mix(in_oklab,var(--c)_14%,transparent)]'
  const label = (
    <>
      <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-[var(--c)]" />
      <span className="flex-1">{step.label}</span>
    </>
  )
  const row =
    'flex min-h-11 items-center gap-2 py-2.5 pr-3 pl-4 text-[13.5px] leading-snug font-bold'
  if (!step.detail) {
    return (
      <div className={base}>
        <div className={row}>{label}</div>
      </div>
    )
  }
  return (
    <details className={cn(base, 'group')}>
      <summary
        className={cn(
          row,
          'cursor-pointer list-none outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden',
        )}
      >
        {label}
        <ChevronDown
          className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <p className="-mt-1 pr-3 pb-3 pl-4 text-[13px] leading-snug text-muted-foreground">
        {step.detail}
      </p>
    </details>
  )
}

function MobileApproval({ approval }: { approval: MapApproval }) {
  return (
    <div className="flex items-center gap-3 py-1.5 pl-1">
      <span className="grid size-[18px] shrink-0 rotate-45 place-items-center rounded-[4px] bg-brand">
        <Check className="size-3 -rotate-45 text-brand-foreground" strokeWidth={3.5} aria-hidden />
      </span>
      <span className="leading-tight">
        <span className="block text-[13.5px] font-bold text-brand">{approval.label}</span>
        <span className="text-xs text-subtle-foreground">Sizin onayınız</span>
      </span>
    </div>
  )
}

/** A dot or pin centred on the timeline spine (spine at 11.5px from the left). */
const SPINE = 'absolute left-[-28px]'

function MobileLane({ lane }: { lane: MapLane }) {
  return (
    <li className="relative" style={laneStyle(lane)}>
      <span
        aria-hidden
        className={cn(SPINE, 'top-[22px] ml-[6.5px] size-2.5 rounded-full bg-[var(--c)]')}
      />
      <div className="rounded-2xl border border-border bg-foreground/[0.025] p-3.5">
        <div className="mb-3 flex items-center gap-2.5">
          <Avatar character={lane.character} className="h-8" />
          <div className="min-w-0">
            <p className="text-[15px] leading-tight font-bold">{lane.name}</p>
            {lane.sub && <p className="mt-0.5 text-xs text-muted-foreground">{lane.sub}</p>}
          </div>
        </div>
        <ol className="flex flex-col gap-1.5">
          {mobileItems(lane).map((item) =>
            item.kind === 'approval' ? (
              <li key={`a-${item.approval.label}`}>
                <MobileApproval approval={item.approval} />
              </li>
            ) : (
              <li key={item.step.label}>
                <MobileBar step={item.step} />
                {item.note && (
                  <p className="mt-1.5 mb-0.5 pl-2.5 text-xs leading-snug text-muted-foreground">
                    <span aria-hidden className="text-subtle-foreground">
                      ↳{' '}
                    </span>
                    {item.note.text}
                  </p>
                )}
              </li>
            ),
          )}
        </ol>
      </div>
    </li>
  )
}

function MobilePin({
  icon,
  title,
  text,
  tone,
}: {
  icon: ReactNode
  title: string
  text: string
  tone: 'start' | 'end'
}) {
  return (
    <div className="relative flex min-h-[26px] items-center">
      <span
        className={cn(
          SPINE,
          'top-1/2 grid size-[23px] -translate-y-1/2 place-items-center rounded-full shadow-[0_0_0_4px_var(--surface)]',
          tone === 'start' ? 'bg-brand text-brand-foreground' : 'bg-foreground text-background',
        )}
      >
        {icon}
      </span>
      <p className="text-sm leading-tight font-bold">
        {title}
        <small className="block text-xs font-medium text-muted-foreground">{text}</small>
      </p>
    </div>
  )
}

function MobileMap({ phase, map }: { phase: Phase; map: PhaseMapData }) {
  const approvals = map.lanes.flatMap((l) => l.approvals ?? [])
  return (
    <div className="lg:hidden print:hidden">
      <div className="relative pl-7">
        <span aria-hidden className="absolute top-3 bottom-3 left-[11px] w-px bg-foreground/20" />
        <MobilePin
          tone="start"
          icon={<Play className="size-2.5 fill-current" aria-hidden />}
          title="Başlangıç"
          text={map.start}
        />
        {map.lanes.length > 1 && (
          <p className="mt-4 mb-2.5 text-xs text-subtle-foreground">
            Bu {map.lanes.length} iş aynı anda yürür:
          </p>
        )}
        <ul className={cn('flex flex-col gap-3', map.lanes.length === 1 && 'mt-4')}>
          {map.lanes.map((lane) => (
            <MobileLane key={lane.name} lane={lane} />
          ))}
        </ul>
        <div className="mt-4">
          <MobilePin
            tone="end"
            icon={<Square className="size-2 fill-current" aria-hidden />}
            title="Teslim toplantısı"
            text={phase.delivery.text}
          />
        </div>
      </div>

      <div className="mt-5 grid gap-4 border-t border-border pt-4 text-[13.5px] sm:grid-cols-2">
        <div>
          <p className="font-bold">Onayınız gereken anlar</p>
          {approvals.length ? (
            <ul className="mt-2 flex flex-col gap-1.5 text-muted-foreground">
              {approvals.map((a) => (
                <li key={a.label} className="flex items-baseline gap-2">
                  <span className="text-brand">◆</span>
                  {a.label}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-muted-foreground">
              Ara onay yok; teslim toplantısında birlikte gözden geçirilir.
            </p>
          )}
        </div>
        <div>
          <p className="font-bold">Sonunda elinizde</p>
          <ul className="mt-2 flex flex-col gap-1.5 text-muted-foreground">
            {map.outcomes.map((o) => (
              <li key={o} className="flex gap-2">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-brand"
                  strokeWidth={2.5}
                  aria-hidden
                />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export function PhaseMap({ phase, map }: { phase: Phase; map: PhaseMapData }) {
  const approvals = map.lanes.flatMap((l) => l.approvals ?? [])
  return (
    <div
      data-phase-map
      className="relative rounded-[22px] border border-border bg-surface p-5 sm:px-7 sm:pt-6 sm:pb-6 xl:left-1/2 xl:w-[calc(100vw-4rem)] xl:max-w-[90rem] xl:-translate-x-1/2 print:left-0 print:w-auto print:translate-x-0"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">
          {phase.label} haritası
        </p>
        <Legend />
      </div>

      <MobileMap phase={phase} map={map} />

      <div className="-mx-1 hidden overflow-x-auto px-1 pb-1.5 lg:block print:block print:overflow-visible">
        <div
          className="relative [--label-w:8.75rem] md:[--label-w:13.75rem]"
          style={{ minWidth: `calc(var(--label-w) + ${map.cols * minCol(map.cols)}px)` }}
        >
          <Milestones phase={phase} map={map} />
          {map.lanes.map((lane, i) => (
            <Lane key={lane.name} lane={lane} index={i} cols={map.cols} />
          ))}
        </div>
      </div>

      <div className="mt-4 hidden flex-wrap justify-between gap-x-8 gap-y-2 border-t border-border pt-4 text-[13px] text-muted-foreground lg:flex print:flex">
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <b className="font-bold text-foreground">Onayınız gereken anlar:</b>
          {approvals.length ? (
            approvals.map((a) => (
              <span key={a.label}>
                <span className="text-brand">◆</span> {a.label}
              </span>
            ))
          ) : (
            <span>Ara onay yok; teslim toplantısında birlikte gözden geçirilir.</span>
          )}
        </p>
        <p>
          <b className="font-bold text-foreground">Sonunda elinizde:</b> {map.outcomes.join(' · ')}
        </p>
      </div>
    </div>
  )
}
