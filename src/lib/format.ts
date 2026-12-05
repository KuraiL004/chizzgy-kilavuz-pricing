import type { CurrencyCode } from '@/data/types'

/**
 * Format money for display, e.g. 8640 → "8.640 ₼" (AZN, az-AZ locale).
 * Whole amounts drop the decimals; fractional amounts keep two.
 */
export function formatCurrency(amount: number, currency: CurrencyCode = 'AZN'): string {
  const isWhole = Number.isInteger(Math.round(amount * 100) / 100)
  return new Intl.NumberFormat('az-AZ', {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: isWhole ? 0 : 2,
  }).format(amount)
}

/** "2026-12-05" → "5 December 2026" (labels are English). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(y, m - 1, d))
}

export function formatWeeks(weeks: number): string {
  return `${weeks} ${weeks === 1 ? 'week' : 'weeks'}`
}
