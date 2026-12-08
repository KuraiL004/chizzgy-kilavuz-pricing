import type { PaymentInstallment, Phase, PricingSummary, Sitemap, SitemapPage } from '@/data/types'

const roundMoney = (n: number) => Math.round(n * 100) / 100

function getPhaseTotal(phase: Phase): number {
  return roundMoney(phase.payments.reduce((sum, item) => sum + item.price, 0))
}

export function summarizePricing(phases: Phase[]): PricingSummary {
  const totals = phases.map((p) => ({ phaseId: p.id, total: getPhaseTotal(p) }))
  return { phases: totals, total: roundMoney(totals.reduce((sum, t) => sum + t.total, 0)) }
}

/**
 * Two installments per phase: the advance (due at the phase gate) and the
 * remainder (due at the delivery meeting). The remainder absorbs rounding,
 * so each phase's installments add up to its exact total.
 */
export function getPaymentSchedule(phases: Phase[]): PaymentInstallment[] {
  const out: PaymentInstallment[] = []
  for (const phase of phases) {
    const total = getPhaseTotal(phase)
    const advance = roundMoney((total * phase.advancePercent) / 100)
    const parts = [
      {
        kind: 'advance' as const,
        percent: phase.advancePercent,
        amount: advance,
        trigger: phase.startEvent,
      },
      {
        kind: 'delivery' as const,
        percent: 100 - phase.advancePercent,
        amount: roundMoney(total - advance),
        trigger: phase.delivery.title,
      },
    ]
    for (const part of parts) {
      if (part.amount <= 0) continue
      out.push({
        phaseId: phase.id,
        phaseLabel: phase.label,
        ...part,
        index: out.length + 1,
      })
    }
  }
  return out
}

/** Total weeks, or undefined if any phase has no duration. */
export function getTotalWeeks(phases: Phase[]): number | undefined {
  if (phases.some((p) => !p.durationWeeks)) return undefined
  return phases.reduce((sum, p) => sum + (p.durationWeeks ?? 0), 0)
}

export function flattenSitemap(pages: SitemapPage[]): SitemapPage[] {
  return pages.flatMap((page) => [page, ...flattenSitemap(page.children ?? [])])
}

export function countPages(sitemap: Sitemap): number {
  return flattenSitemap(sitemap.pages).length
}

/** Page count shown in the proposal: the quoted number if set, else the real count. */
export function quotedPages(sitemap: Sitemap): number {
  return sitemap.quotedPageCount ?? countPages(sitemap)
}

/** Dev-only sanity checks so a broken config is caught while editing. */
export function validateProject(phases: Phase[], sitemap: Sitemap): string[] {
  const problems: string[] = []
  for (const p of phases) {
    if (p.advancePercent < 0 || p.advancePercent > 100) {
      problems.push(`roadmap: ${p.id} advancePercent must be between 0 and 100.`)
    }
  }
  const ids = flattenSitemap(sitemap.pages).map((p) => p.id)
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i)
  if (dupes.length) problems.push(`sitemap: duplicate page ids: ${dupes.join(', ')}.`)
  if (sitemap.quotedPageCount !== undefined && sitemap.quotedPageCount !== ids.length) {
    problems.push(
      `sitemap: quotedPageCount is ${sitemap.quotedPageCount} but the sitemap has ${ids.length} pages.`,
    )
  }
  return problems
}
