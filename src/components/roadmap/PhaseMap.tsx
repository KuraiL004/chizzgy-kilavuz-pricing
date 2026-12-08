import type { CSSProperties } from 'react'
import { motion } from 'motion/react'
import { Check, Play, Square } from 'lucide-react'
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
 * durations. Client approvals are lime diamonds where a bar ends. On narrow
 * screens the board scrolls sideways while the lane names stay put.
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
        <p className="w-full text-xs text-subtle-foreground md:hidden print:hidden">
          Haritayı görmek için yana kaydırın →
        </p>
      </div>

      <div className="-mx-1 overflow-x-auto px-1 pb-1.5 print:overflow-visible">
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

      <div className="mt-4 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-border pt-4 text-[13px] text-muted-foreground">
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
