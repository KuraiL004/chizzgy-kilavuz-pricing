import type { CurrencyCode } from '@/data/types'

const SYMBOLS: Record<CurrencyCode, string> = { AZN: '₼', USD: '$', EUR: '€' }

/**
 * Format money for display, e.g. 3662.5 → "3.662,50 ₼". Uses Turkish number
 * formatting with the symbol after the amount, the same in every browser
 * (az-AZ currency data is missing in some). Whole amounts drop the decimals.
 */
export function formatCurrency(amount: number, currency: CurrencyCode = 'AZN'): string {
  const isWhole = Number.isInteger(Math.round(amount * 100) / 100)
  const number = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: isWhole ? 0 : 2,
  }).format(amount)
  return `${number} ${SYMBOLS[currency]}`
}

/** "2026-12-05" → "5 Aralık 2026". */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(y, m - 1, d))
}

export function formatWeeks(weeks: number): string {
  return `${weeks} hafta`
}
