import type {
  Discount,
  PaymentInstallment,
  Phase,
  Pricing,
  PricingSummary,
  Sitemap,
  SitemapPage,
} from '@/data/types'

const roundMoney = (n: number) => Math.round(n * 100) / 100

export function getDiscountAmount(subtotal: number, discount?: Discount): number {
  if (!discount) return 0
  const raw = discount.type === 'percent' ? (subtotal * discount.value) / 100 : discount.value
  return roundMoney(Math.min(Math.max(raw, 0), subtotal))
}

export function summarizePricing(pricing: Pricing): PricingSummary {
  const subtotal = roundMoney(pricing.items.reduce((sum, item) => sum + item.price, 0))
  const discountAmount = getDiscountAmount(subtotal, pricing.discount)
  return { subtotal, discountAmount, total: roundMoney(subtotal - discountAmount) }
}

/**
 * Build the payment schedule from the roadmap. Each phase with a
 * `paymentPercent > 0` becomes an installment. The last installment absorbs
 * rounding so the installments always add up to the exact total.
 */
export function getPaymentSchedule(phases: Phase[], total: number): PaymentInstallment[] {
  const paying = phases.filter((p) => p.paymentPercent > 0)
  let allocated = 0
  return paying.map((phase, i) => {
    const isLast = i === paying.length - 1
    const amount = isLast
      ? roundMoney(total - allocated)
      : roundMoney((total * phase.paymentPercent) / 100)
    allocated = roundMoney(allocated + amount)
    return {
      phaseId: phase.id,
      phaseTitle: phase.title,
      percent: phase.paymentPercent,
      amount,
      trigger: phase.paymentTrigger,
      index: i + 1,
    }
  })
}

export function getTotalWeeks(phases: Phase[]): number {
  return phases.reduce((sum, p) => sum + p.durationWeeks, 0)
}

/** Week ranges per phase, e.g. Discovery → { start: 1, end: 2 }. */
export function getPhaseWeekRanges(
  phases: Phase[],
): Record<string, { start: number; end: number }> {
  let cursor = 1
  const ranges: Record<string, { start: number; end: number }> = {}
  for (const phase of phases) {
    const end = cursor + Math.max(phase.durationWeeks, 1) - 1
    ranges[phase.id] = { start: cursor, end }
    cursor = end + 1
  }
  return ranges
}

export function flattenSitemap(pages: SitemapPage[]): SitemapPage[] {
  return pages.flatMap((page) => [page, ...flattenSitemap(page.children ?? [])])
}

export function countPages(sitemap: Sitemap): number {
  return flattenSitemap(sitemap.pages).length
}

/** Dev-only sanity checks so a broken config is caught while editing. */
export function validateProject(phases: Phase[], sitemap: Sitemap): string[] {
  const problems: string[] = []
  const percentSum = phases.reduce((sum, p) => sum + p.paymentPercent, 0)
  if (percentSum !== 100) {
    problems.push(`roadmap: paymentPercent values add up to ${percentSum}%, expected 100%.`)
  }
  const ids = flattenSitemap(sitemap.pages).map((p) => p.id)
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i)
  if (dupes.length) problems.push(`sitemap: duplicate page ids: ${dupes.join(', ')}.`)
  return problems
}
