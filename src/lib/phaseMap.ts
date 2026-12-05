import type { Phase, Step, WorkPackage } from '@/data/types'

/** A step with its place on the map. */
export interface PlacedStep extends Step {
  col: number
  /** Step number inside its package; approvals are not numbered. */
  n?: number
  code: string
}

export interface Lane {
  packages: WorkPackage[]
  steps: PlacedStep[]
  /** Fed by a link instead of the payment gate. */
  late: boolean
  /** Packages that continue the lane: [code, first column]. */
  continuations: { pkg: WorkPackage; col: number }[]
}

export interface PhaseLayout {
  lanes: Lane[]
  cols: number
  /** Step id → lane row and column. */
  at: Map<string, { row: number; col: number; step: PlacedStep }>
}

/** "2 Brandbook (her biri için)" → "2 Brandbook". */
export const laneName = (title: string) => title.replace(/\s*\([^)]*\)/g, '').trim()

export function layoutPhase(phase: Phase): PhaseLayout {
  const byCode = new Map(phase.packages.map((p) => [p.code, p]))
  const at: PhaseLayout['at'] = new Map()
  let cols = 1

  const lanes = phase.map.rows.map((codes, row): Lane => {
    const packages = codes.map((c) => {
      const pkg = byCode.get(c)
      if (!pkg) throw new Error(`${phase.id}: map row uses unknown package "${c}"`)
      return pkg
    })
    const steps: PlacedStep[] = []
    const continuations: Lane['continuations'] = []
    let cursor = 0
    packages.forEach((pkg, i) => {
      let n = 0
      pkg.steps.forEach((step, j) => {
        const col = step.at ?? cursor
        cursor = col + 1
        const placed: PlacedStep = {
          ...step,
          col,
          code: pkg.code,
          n: step.approval ? undefined : ++n,
        }
        if (i > 0 && j === 0) continuations.push({ pkg, col })
        steps.push(placed)
        if (step.id) at.set(step.id, { row, col, step: placed })
        cols = Math.max(cols, col + 1)
      })
    })
    return {
      packages,
      steps,
      late: phase.map.lateStart?.includes(codes[0]) ?? false,
      continuations,
    }
  })

  return { lanes, cols, at }
}

/** Approval steps of a phase, for the "Sizden beklenenler" checklist. */
export function approvalsOf(phase: Phase) {
  return phase.packages.flatMap((pkg) =>
    pkg.steps
      .filter((s) => s.approval)
      .map((s) => ({
        text: /onay/i.test(s.label) ? s.label : `${s.label} onayı`,
        context: pkg.plainTitle ?? laneName(pkg.title),
      })),
  )
}
