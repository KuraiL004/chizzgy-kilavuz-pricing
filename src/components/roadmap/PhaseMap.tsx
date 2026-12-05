import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Check, Flag, Repeat, Wallet } from 'lucide-react'
import { paymentSchedule, project } from '@/data/project'
import type { Character, Phase } from '@/data/types'
import { formatCurrency } from '@/lib/format'
import { laneName, layoutPhase, type Lane, type PhaseLayout, type PlacedStep } from '@/lib/phaseMap'
import { characterColor } from '@/lib/brand'
import { cn } from '@/lib/utils'
import { Avatar, Pill } from '@/components/common/Brand'

/*
 * Visual map of one phase: payment gate → parallel package lanes → delivery.
 * Desktop (xl): lanes left to right on a shared column grid so steps line up
 * and dependency arrows can be drawn with percentages (no measuring, so print
 * lays out the same). Below xl: a vertical timeline, lanes grouped.
 */

const money = (n: number) => formatCurrency(n, project.client.currency)
const installment = (id: string, kind: 'advance' | 'delivery') =>
  paymentSchedule.find((p) => p.phaseId === id && p.kind === kind)

/** Very dark, muted tint of a character colour for a lane band. */
const laneTint = (c: Character) => `color-mix(in oklab, ${characterColor(c)} 9%, var(--surface))`

/* Desktop geometry (px). Lanes have a fixed height so the arrows can be placed. */
const LANE_H = 100
const GAP = 10
const LINE_Y = 40
const STUB = 20
const LABEL_W = 116
const ROW = LANE_H + GAP
const ease = [0.22, 1, 0.36, 1] as const

/** Draws once, left to right, when the panel opens. Print shows it drawn. */
function DrawLine({
  delay = 0,
  vertical = false,
  style,
}: {
  delay?: number
  vertical?: boolean
  style: CSSProperties
}) {
  return (
    <motion.span
      aria-hidden
      data-draw
      initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: vertical ? 0.4 : 0.7, delay, ease }}
      className={cn('absolute bg-foreground/30', vertical ? 'w-px origin-top' : 'h-px origin-left')}
      style={style}
    />
  )
}

/** Hover / tap bubble. Pure CSS so it works with touch focus and never prints. */
function Bubble({ title, text, align }: { title: string; text: string; align: string }) {
  return (
    <span
      role="tooltip"
      className={cn(
        'pointer-events-none invisible absolute top-[calc(100%-0.5rem)] z-30 w-56 rounded-xl border border-border-strong bg-popover p-3 text-left opacity-0 shadow-xl transition-opacity duration-150 print:hidden',
        'group-hover/node:visible group-hover/node:opacity-100 group-focus/node:visible group-focus/node:opacity-100',
        align,
      )}
    >
      <span className="block text-[10px] font-medium tracking-[0.16em] text-subtle-foreground uppercase">
        {title}
      </span>
      <span className="mt-1 block text-sm leading-snug text-popover-foreground">{text}</span>
    </span>
  )
}

function Marker({ step }: { step: PlacedStep }) {
  if (step.approval) {
    return (
      <span className="relative grid size-[30px] place-items-center">
        <span className="absolute inset-[4px] rotate-45 rounded-[5px] border-2 border-brand bg-background shadow-[0_0_0_4px_var(--background)]" />
        <Check className="relative size-3.5 text-brand" strokeWidth={3} aria-hidden />
      </span>
    )
  }
  return (
    <span className="grid size-[26px] place-items-center rounded-full border border-foreground/35 bg-background font-display text-[11px] font-medium text-foreground/80 tabular-nums shadow-[0_0_0_4px_var(--background)]">
      {step.n}
    </span>
  )
}

const bubbleTitle = (step: PlacedStep) =>
  step.approval ? 'Sizin onayınız' : `Paket ${step.code} · ${step.n}. adım`

function DesktopNode({ step, cols }: { step: PlacedStep; cols: number }) {
  const align =
    step.col === 0 ? 'left-0' : step.col === cols - 1 ? 'right-0' : 'left-1/2 -translate-x-1/2'
  return (
    <button
      type="button"
      data-node={step.id}
      className="group/node relative z-10 flex h-full flex-col items-center px-1 text-center outline-none"
      style={{ gridColumn: step.col + 1, gridRow: 1 }}
    >
      {step.approval && (
        <Pill tone="lime" className="absolute top-[6px] h-4 px-1.5 text-[8.5px]">
          Sizin onayınız
        </Pill>
      )}
      <span
        className="flex items-center justify-center"
        style={{ marginTop: LINE_Y - (step.approval ? 15 : 13) }}
      >
        <Marker step={step} />
      </span>
      <span
        className={cn(
          'mt-2 line-clamp-2 max-w-[7.5rem] text-[11.5px] leading-[1.25] group-hover/node:text-foreground group-focus-visible/node:underline',
          step.approval ? 'font-medium text-foreground' : 'text-foreground/75',
        )}
      >
        {step.label}
      </span>
      <Bubble title={bubbleTitle(step)} text={step.detail ?? step.label} align={align} />
    </button>
  )
}

function LaneLabel({ lane }: { lane: Lane }) {
  const pkg = lane.packages[0]
  return (
    <div
      className="absolute z-10"
      style={{ left: STUB + 6, top: LINE_Y - 10, width: LABEL_W - 14 }}
    >
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--lane)] pr-1 shadow-[0_0_0_4px_var(--lane)]">
        <Avatar character={pkg.character} className="-my-1 h-7" />
        <Pill color={pkg.character}>Paket {pkg.code}</Pill>
      </span>
      <p
        className="mt-1.5 line-clamp-2 text-xs leading-tight text-muted-foreground"
        title={pkg.note}
      >
        {laneName(pkg.title)}
      </p>
    </div>
  )
}

/** Where a lane's first column sits inside the lane row (CSS calc). */
const colX = (col: number, cols: number) =>
  `calc(${STUB + LABEL_W}px + (100% - ${STUB * 2 + LABEL_W}px) * ${(col + 0.5) / cols})`

function LaneRow({
  lane,
  row,
  layout,
  phase,
}: {
  lane: Lane
  row: number
  layout: PhaseLayout
  phase: Phase
}) {
  const { cols } = layout
  const entry = phase.map.entry?.code === lane.packages[0].code ? phase.map.entry : undefined
  const first = lane.steps[0]
  return (
    <div
      className="relative"
      style={{ height: LANE_H, '--lane': laneTint(lane.packages[0].character) } as CSSProperties}
    >
      <div
        className="absolute inset-y-0 rounded-xl bg-[var(--lane)]"
        style={{ left: STUB, right: STUB }}
      />
      {lane.late ? (
        <DrawLine
          delay={0.5 + row * 0.12}
          style={{ top: LINE_Y, left: colX(first.col, cols), right: 0 }}
        />
      ) : (
        <DrawLine delay={row * 0.12} style={{ top: LINE_Y, left: 0, right: 0 }} />
      )}
      <LaneLabel lane={lane} />
      <div
        className="absolute inset-y-0 grid"
        style={{
          left: STUB + LABEL_W,
          right: STUB,
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        }}
      >
        {entry && (
          <div
            className="relative z-10 flex flex-col items-center"
            style={{ gridColumn: 1, gridRow: 1 }}
          >
            <span
              className="inline-flex items-center gap-1 rounded-full border border-brand/60 bg-background px-2 py-1 text-[10.5px] leading-none font-medium text-brand"
              style={{ marginTop: LINE_Y - 11 }}
            >
              <Check className="size-3" strokeWidth={3} aria-hidden />
              {entry.label}
            </span>
            <span className="mt-1.5 text-[10px] text-subtle-foreground">Aşama 1’den</span>
          </div>
        )}
        {lane.steps.map((step, i) => (
          <DesktopNode key={`${step.code}-${i}`} step={step} cols={cols} />
        ))}
      </div>
      {lane.continuations.map(({ pkg, col }) => (
        <Fragment key={pkg.code}>
          <span
            aria-hidden
            className="absolute z-0 border-l border-dashed border-foreground/30"
            style={{ left: colX(col - 0.5, cols), top: 22, bottom: 8 }}
          />
          <span
            className="absolute z-10 flex items-center gap-1.5 text-[11px] whitespace-nowrap text-muted-foreground"
            style={{ left: `calc(${colX(col - 0.5, cols)} + 6px)`, top: 6 }}
          >
            <Pill color={pkg.character}>Paket {pkg.code}</Pill>
            {laneName(pkg.title)}
          </span>
        </Fragment>
      ))}
    </div>
  )
}

function Links({ phase, layout }: { phase: Phase; layout: PhaseLayout }) {
  const links = phase.map.links ?? []
  if (!links.length) return null
  const { cols, at } = layout
  const x = (col: number) => `${((col + 0.5) / cols) * 100}%`
  const pct = (col: number) => ((col + 0.5) / cols) * 100
  const h = layout.lanes.length * ROW - GAP
  return (
    <motion.div
      data-draw
      aria-hidden
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.9 }}
      className="pointer-events-none absolute top-0 z-20"
      style={{ left: STUB + LABEL_W, right: STUB, height: h }}
    >
      <svg className="absolute inset-0 size-full overflow-visible">
        <defs>
          <marker
            id={`arrow-${phase.id}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0L10 5L0 10z" fill="var(--muted-foreground)" />
          </marker>
        </defs>
        {links.map((l) => {
          const a = at.get(l.from)
          const b = at.get(l.to)
          if (!a || !b) return null
          const down = b.row > a.row
          const ys = down ? a.row * ROW + LANE_H - 4 : a.row * ROW + LINE_Y - 15
          const midY = down ? b.row * ROW - GAP / 2 : (b.row + 1) * ROW - GAP / 2
          const yt = down ? b.row * ROW + LINE_Y - 17 : b.row * ROW + LANE_H - 4
          const segs: [string, number, string, number][] =
            a.col === b.col
              ? [[x(a.col), ys, x(b.col), yt]]
              : [
                  [x(a.col), ys, x(a.col), midY],
                  [x(a.col), midY, x(b.col), midY],
                  [x(b.col), midY, x(b.col), yt],
                ]
          return (
            <g
              key={l.from + l.to}
              stroke="var(--muted-foreground)"
              strokeWidth="1.25"
              strokeDasharray="4 4"
              fill="none"
            >
              {segs.map(([x1, y1, x2, y2], i) => (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  markerEnd={i === segs.length - 1 ? `url(#arrow-${phase.id})` : undefined}
                />
              ))}
            </g>
          )
        })}
      </svg>
      {links.map((l) => {
        const a = at.get(l.from)
        const b = at.get(l.to)
        if (!a || !b) return null
        const down = b.row > a.row
        const same = a.col === b.col
        const midY = same
          ? (a.row * ROW + LANE_H + b.row * ROW + LINE_Y) / 2
          : down
            ? b.row * ROW - GAP / 2
            : (b.row + 1) * ROW - GAP / 2
        const left = same ? pct(a.col) : (pct(a.col) + pct(b.col)) / 2
        const flip = same && a.col > cols / 2
        return (
          <span
            key={l.from + l.to}
            className={cn(
              'absolute -translate-y-1/2 rounded-full border border-dashed border-border-strong bg-background px-2 py-0.5 text-[10.5px] whitespace-nowrap text-muted-foreground',
              same
                ? flip
                  ? '-translate-x-[calc(100%+12px)]'
                  : 'translate-x-3'
                : '-translate-x-1/2',
            )}
            style={{ left: `${left}%`, top: midY }}
          >
            {l.label}
          </span>
        )
      })}
    </motion.div>
  )
}

function StartNode({ phase }: { phase: Phase }) {
  const pay = installment(phase.id, 'advance')
  return (
    <div className="relative pr-4">
      <div className="rounded-2xl border border-brand/50 bg-brand/[0.06] p-3.5">
        <p className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-brand uppercase">
          <Wallet className="size-3.5" aria-hidden /> Başlangıç
          <Pill tone="lime" className="h-4 px-1.5 text-[8.5px]">
            Ödeme
          </Pill>
        </p>
        <p className="mt-2 text-[13px] leading-snug font-medium">{phase.gate}</p>
        {pay && (
          <p className="mt-2 font-display text-xl font-semibold whitespace-nowrap text-brand tabular-nums">
            {money(pay.amount)}
          </p>
        )}
      </div>
      <span aria-hidden className="absolute top-1/2 right-0 h-px w-4 bg-foreground/30" />
    </div>
  )
}

function EndNode({ phase, hasNext }: { phase: Phase; hasNext: boolean }) {
  const pay = installment(phase.id, 'delivery')
  return (
    <div className={cn('relative pl-4', hasNext && 'pr-6')}>
      <span aria-hidden className="absolute top-1/2 left-0 h-px w-4 bg-foreground/30" />
      <div className="rounded-2xl border border-brand/50 bg-brand/[0.06] p-3.5">
        <p className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-brand uppercase">
          <Flag className="size-3.5" aria-hidden /> Bitiş
          <Pill tone="lime" className="h-4 px-1.5 text-[8.5px]">
            Ödeme
          </Pill>
        </p>
        <p className="mt-2 text-[13px] leading-snug font-semibold">{phase.delivery.title}</p>
        <p className="mt-1 text-xs leading-snug text-muted-foreground">{phase.delivery.text}</p>
        {pay && (
          <p className="mt-2 font-display text-xl font-semibold whitespace-nowrap text-brand tabular-nums">
            {money(pay.amount)}
          </p>
        )}
      </div>
      {hasNext && (
        <span
          aria-hidden
          className="absolute top-1/2 right-0 w-6 border-t border-dashed border-foreground/40"
        />
      )}
    </div>
  )
}

function FollowUpNode({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-border-strong p-3.5">
      <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-subtle-foreground uppercase">
        <Repeat className="size-3.5" aria-hidden /> Sonrasında
      </p>
      <p className="mt-2 text-[13px] leading-snug font-semibold">{title}</p>
      <p className="mt-1 text-xs leading-snug text-muted-foreground">{text}</p>
      <p className="mt-2 text-[11px] text-subtle-foreground">Süregelen, aylık</p>
    </div>
  )
}

function Legend() {
  const item = (mark: ReactNode, label: string) => (
    <span className="flex items-center gap-1.5">
      {mark}
      {label}
    </span>
  )
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-muted-foreground">
      {item(<span className="size-3 rounded-full border border-foreground/40" />, 'Adım')}
      {item(
        <span className="size-2.5 rotate-45 rounded-[2px] border-[1.5px] border-brand" />,
        'Onay noktası',
      )}
      {item(<span className="font-display text-xs font-semibold text-brand">₼</span>, 'Ödeme')}
      {item(<span className="w-5 border-t border-dashed border-foreground/50" />, 'Bağımlılık')}
    </div>
  )
}

function DesktopMap({ phase, layout }: { phase: Phase; layout: PhaseLayout }) {
  const { lanes } = layout
  const rowsOf = (code: string) => lanes.findIndex((l) => l.packages.some((p) => p.code === code))
  const normal = lanes.map((l, i) => (l.late ? -1 : i)).filter((i) => i >= 0)
  const busTop = LINE_Y + Math.min(...normal) * ROW
  const busBottom = LINE_Y + Math.max(...normal) * ROW
  const lastRow = LINE_Y + (lanes.length - 1) * ROW
  const followUp = phase.followUps?.[0]
  const par = phase.map.parallel
  const parRows = par ? par.codes.map(rowsOf).sort((a, b) => a - b) : null

  return (
    <div
      className="hidden items-center xl:grid print:grid"
      style={{ gridTemplateColumns: `7.5rem minmax(0,1fr) ${followUp ? '9rem 8.5rem' : '7.5rem'}` }}
    >
      <StartNode phase={phase} />
      <div className="relative" style={{ height: lanes.length * ROW - GAP }}>
        <DrawLine vertical style={{ top: busTop, height: busBottom - busTop + 1, left: 0 }} />
        <DrawLine
          vertical
          delay={0.6}
          style={{ top: busTop, height: lastRow - busTop + 1, right: 0 }}
        />
        <div className="flex flex-col" style={{ gap: GAP }}>
          {lanes.map((lane, i) => (
            <LaneRow key={i} lane={lane} row={i} layout={layout} phase={phase} />
          ))}
        </div>
        {par && parRows && (
          <>
            <span
              aria-hidden
              className="absolute z-10 rounded-r-md border-y-2 border-r-2 border-foreground/25"
              style={{
                left: STUB + LABEL_W - 12,
                width: 7,
                top: parRows[0] * ROW + LINE_Y,
                height: (parRows[1] - parRows[0]) * ROW,
              }}
            />
            <span
              className="absolute z-10 text-[10px] font-medium text-subtle-foreground"
              style={{ left: STUB + 10, top: parRows[0] * ROW + LANE_H - 18 }}
            >
              {par.label}
            </span>
          </>
        )}
        <Links phase={phase} layout={layout} />
      </div>
      <EndNode phase={phase} hasNext={!!followUp} />
      {followUp && <FollowUpNode {...followUp} />}
    </div>
  )
}

/* ── Vertical timeline (below xl) ─────────────────────────────────────── */

function MobileCard({
  icon,
  eyebrow,
  title,
  text,
  amount,
}: {
  icon: ReactNode
  eyebrow: string
  title: string
  text?: string
  amount?: number
}) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-brand/50 bg-brand/[0.06] p-4">
      <div>
        <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-brand uppercase">
          {icon} {eyebrow}
          {amount !== undefined && (
            <Pill tone="lime" className="h-4 px-1.5 text-[8.5px]">
              Ödeme
            </Pill>
          )}
        </p>
        <p className="mt-1.5 text-sm font-semibold">{title}</p>
        {text && <p className="mt-0.5 text-xs text-muted-foreground">{text}</p>}
      </div>
      {amount !== undefined && (
        <p className="font-display text-xl font-semibold whitespace-nowrap text-brand tabular-nums">
          {money(amount)}
        </p>
      )}
    </div>
  )
}

function MobileMap({ phase, layout }: { phase: Phase; layout: PhaseLayout }) {
  const start = installment(phase.id, 'advance')
  const end = installment(phase.id, 'delivery')
  const incoming = new Map((phase.map.links ?? []).map((l) => [l.to, l]))
  const labelOf = (id: string) => layout.at.get(id)?.step.label ?? ''
  const followUp = phase.followUps?.[0]

  return (
    <div className="flex flex-col gap-3 xl:hidden print:hidden">
      <MobileCard
        icon={<Wallet className="size-3.5" aria-hidden />}
        eyebrow="Başlangıç"
        title={phase.gate}
        amount={start?.amount}
      />
      <p className="pl-4 text-xs text-subtle-foreground">Bu şeritler aynı anda yürür:</p>
      {layout.lanes.map((lane, li) => (
        <div
          key={li}
          className="rounded-2xl p-4"
          style={{ backgroundColor: laneTint(lane.packages[0].character) }}
        >
          {lane.packages.map((pkg, pi) => {
            const steps = lane.steps.filter((s) => s.code === pkg.code)
            const entry = phase.map.entry?.code === pkg.code ? phase.map.entry : undefined
            const parallel =
              phase.map.parallel?.codes[1] === pkg.code ? phase.map.parallel : undefined
            return (
              <Fragment key={pkg.code}>
                <div className={cn('flex flex-wrap items-center gap-2', pi > 0 && 'mt-5')}>
                  {pi === 0 && <Avatar character={pkg.character} className="h-6" />}
                  <Pill color={pkg.character}>Paket {pkg.code}</Pill>
                  <span className="text-sm font-medium">{laneName(pkg.title)}</span>
                  {parallel && (
                    <span className="text-xs text-subtle-foreground">· {parallel.label}</span>
                  )}
                  {pi > 0 && (
                    <span className="text-xs text-subtle-foreground">· önceki paketten sonra</span>
                  )}
                </div>
                {entry && (
                  <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-brand/60 px-2 py-1 text-[11px] font-medium text-brand">
                    <Check className="size-3" strokeWidth={3} aria-hidden /> {entry.label}
                  </span>
                )}
                <ol className="relative mt-3 flex flex-col gap-3 pl-1">
                  <span
                    aria-hidden
                    className="absolute top-3 bottom-3 left-[17px] w-px bg-foreground/25"
                  />
                  {steps.map((step, i) => {
                    const link = step.id ? incoming.get(step.id) : undefined
                    return (
                      <li key={i} className="relative">
                        <button
                          type="button"
                          className="group/node relative flex w-full items-start gap-3 text-left outline-none"
                        >
                          <span className="relative z-10 shrink-0">
                            <Marker step={step} />
                          </span>
                          <span className="pt-1">
                            {step.approval && (
                              <Pill tone="lime" className="mb-1 h-4 px-1.5 text-[8.5px]">
                                Sizin onayınız
                              </Pill>
                            )}
                            <span
                              className={cn(
                                'block text-sm leading-snug',
                                step.approval ? 'font-medium' : 'text-foreground/85',
                              )}
                            >
                              {step.label}
                            </span>
                          </span>
                          <Bubble
                            title={bubbleTitle(step)}
                            text={step.detail ?? step.label}
                            align="left-10"
                          />
                        </button>
                        {link && (
                          <p className="mt-1.5 ml-10 inline-flex rounded-full border border-dashed border-border-strong px-2 py-0.5 text-[11px] text-muted-foreground">
                            ⇠ {labelOf(link.from)}: {link.label}
                          </p>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </Fragment>
            )
          })}
        </div>
      ))}
      <MobileCard
        icon={<Flag className="size-3.5" aria-hidden />}
        eyebrow="Bitiş"
        title={phase.delivery.title}
        text={phase.delivery.text}
        amount={end?.amount}
      />
      {followUp && (
        <div className="rounded-2xl border border-dashed border-border-strong p-4">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-subtle-foreground uppercase">
            <Repeat className="size-3.5" aria-hidden /> Sonrasında · süregelen
          </p>
          <p className="mt-1.5 text-sm font-semibold">{followUp.title}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{followUp.text}</p>
        </div>
      )}
    </div>
  )
}

export function PhaseMap({ phase }: { phase: Phase }) {
  const layout = layoutPhase(phase)
  return (
    <div
      data-phase-map
      className="relative rounded-2xl border border-border bg-background/40 p-4 sm:p-5 xl:left-1/2 xl:w-[calc(100vw-4rem)] xl:max-w-[100rem] xl:-translate-x-1/2 xl:p-6 print:left-1/2 print:w-[calc(100vw-3rem)] print:-translate-x-1/2 print:p-4"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium tracking-[0.18em] text-subtle-foreground uppercase">
          {phase.label} haritası
        </p>
        <Legend />
      </div>
      <DesktopMap phase={phase} layout={layout} />
      <MobileMap phase={phase} layout={layout} />
    </div>
  )
}
