import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import {
  Building2,
  ChevronRight,
  Flag,
  FlagTriangleRight,
  Gift,
  Images,
  Minus,
  Plus,
  Printer,
  Shield,
  Tent,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import type { SitemapPage } from '@/data/types'
import { cn } from '@/lib/utils'
import { MiniEyebrow } from './kit/ui'

/*
 * Portfolio mega menu of the mini-site. The portfolio categories are split by
 * `group` in project.ts: products ("Ne arıyorsunuz?") on the left, the
 * selected product group's sub-categories in the middle, sectors ("Hangi
 * alandasınız?") on the right. Mobile: a
 * "Ürünler | Sektörler" switch with an accordion.
 */

const ICONS: Record<string, LucideIcon> = {
  bayraklar: Flag,
  'bayrak-direkleri': FlagTriangleRight,
  'reklam-dijital-baski': Printer,
  'promosyon-taraftar-urunleri': Gift,
  'stadyum-projeleri': Trophy,
  'kulup-projeleri': Shield,
  'kurumsal-projeler': Building2,
  'organizasyon-fuar': Tent,
}
const iconOf = (p: SitemapPage) => ICONS[p.id] ?? Images

/** Menu label: drops a trailing note in parentheses ("Bayrak Direkleri (Fiberglass)"). */
const short = (p: SitemapPage) => p.title.replace(/\s*\([^)]*\)$/, '')

function split(portfolio: SitemapPage) {
  const kids = portfolio.children ?? []
  return {
    products: kids.filter((k) => k.group === 'products'),
    sectors: kids.filter((k) => k.group === 'sectors'),
  }
}

/** Opening delay for hover on the product list, so a diagonal mouse move does not flicker. */
const HOVER_DELAY = 100

interface MegaProps {
  portfolio: SitemapPage
  go: (id: string) => void
  /** Id of the panel element, referenced by the trigger's aria-controls. */
  id: string
}

export function PortfolioMegaPanel({ portfolio, go, id }: MegaProps) {
  const { products, sectors } = split(portfolio)
  const [activeId, setActiveId] = useState(products[0]?.id ?? '')
  const timer = useRef<number | undefined>(undefined)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const base = useId()
  const tabId = (pid: string) => `${base}-tab-${pid}`
  const panelId = `${base}-panel`
  const active = products.find((p) => p.id === activeId) ?? products[0]

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const select = (pid: string) => {
    window.clearTimeout(timer.current)
    setActiveId(pid)
  }
  const onKey = (e: KeyboardEvent, i: number) => {
    const last = products.length - 1
    const next =
      e.key === 'ArrowDown'
        ? i === last
          ? 0
          : i + 1
        : e.key === 'ArrowUp'
          ? i === 0
            ? last
            : i - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : -1
    if (next < 0) return
    e.preventDefault()
    select(products[next].id)
    tabs.current[next]?.focus()
  }

  if (!active) return null
  const subs = active.children ?? []

  return (
    <div
      id={id}
      className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-kv-border bg-kv-bg text-kv-text shadow-2xl shadow-kv-navy/20"
    >
      <div className="grid grid-cols-[14rem_minmax(0,1fr)_14rem] items-start @6xl:grid-cols-[16rem_minmax(0,1fr)_16rem]">
        {/* Products */}
        <div className="p-5">
          <MiniEyebrow>Ne arıyorsunuz?</MiniEyebrow>
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Ürün grupları"
            className="flex flex-col gap-1"
          >
            {products.map((p, i) => {
              const Icon = iconOf(p)
              const on = p.id === active.id
              const count = p.children?.length ?? 0
              return (
                <button
                  key={p.id}
                  ref={(el) => {
                    tabs.current[i] = el
                  }}
                  type="button"
                  role="tab"
                  id={tabId(p.id)}
                  aria-selected={on}
                  aria-controls={panelId}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(p.id)}
                  onFocus={() => select(p.id)}
                  onMouseEnter={() => {
                    window.clearTimeout(timer.current)
                    timer.current = window.setTimeout(() => setActiveId(p.id), HOVER_DELAY)
                  }}
                  onMouseLeave={() => window.clearTimeout(timer.current)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-kv-red/60',
                    on
                      ? 'bg-kv-red-soft font-semibold text-kv-text shadow-[inset_3px_0_0_var(--kv-red)]'
                      : 'text-kv-text-muted hover:bg-kv-bg-alt hover:text-kv-text',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-8 shrink-0 place-items-center rounded-lg',
                      on ? 'bg-kv-bg text-kv-red' : 'bg-kv-bg-alt',
                    )}
                  >
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1 leading-snug">{short(p)}</span>
                  {count > 0 && (
                    <span className="rounded-full border border-kv-border bg-kv-bg px-2 py-px text-xs font-medium text-kv-text-muted tabular-nums">
                      {count}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Selected product group */}
        <div
          role="tabpanel"
          id={panelId}
          aria-labelledby={tabId(active.id)}
          className="border-x border-kv-border p-6"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-xl font-semibold text-kv-navy">{short(active)}</h3>
            <button
              type="button"
              onClick={() => go(active.id)}
              className="shrink-0 text-sm font-semibold text-kv-red underline-offset-4 outline-none hover:text-kv-red-dark hover:underline focus-visible:ring-2 focus-visible:ring-kv-red/60"
            >
              Tümünü gör →
            </button>
          </div>
          <p className="mt-1 text-sm text-kv-text-muted">{active.description}</p>
          {subs.length > 0 ? (
            <ul className="mt-4 columns-2 gap-6">
              {subs.map((s) => (
                <li key={s.id} className="break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => go(s.id)}
                    className="block w-full border-b border-kv-border py-2 text-left text-sm outline-none hover:text-kv-red-dark focus-visible:text-kv-red-dark focus-visible:underline"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <button
              type="button"
              onClick={() => go(active.id)}
              className="mt-4 text-sm font-semibold text-kv-red underline-offset-4 outline-none hover:text-kv-red-dark hover:underline focus-visible:ring-2 focus-visible:ring-kv-red/60"
            >
              Bu gruptaki tüm ürün ve projeleri gör →
            </button>
          )}
        </div>

        {/* Sectors: as tall as its content, no empty block underneath. */}
        <div className="m-3 rounded-xl bg-kv-bg-alt p-4">
          <MiniEyebrow>Hangi alandasınız?</MiniEyebrow>
          <ul className="flex flex-col">
            {sectors.map((s) => {
              const Icon = iconOf(s)
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => go(s.id)}
                    className="flex w-full items-center gap-3 rounded-lg py-2 text-left text-sm outline-none hover:text-kv-red-dark focus-visible:ring-2 focus-visible:ring-kv-red/60"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-kv-border bg-kv-bg text-kv-blue-dark">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    {s.title}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-kv-border px-6 py-3.5 text-sm text-kv-text-muted">
        <span>Aradığınızı bulamadınız mı? Özel ölçü ve tasarım da üretiyoruz.</span>
        <button
          type="button"
          onClick={() => go(portfolio.id)}
          className="shrink-0 font-semibold text-kv-text underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-kv-red/60"
        >
          Tüm portfolyo →
        </button>
      </div>
    </div>
  )
}

/** Mobile: "Ürünler | Sektörler" switch; products as an accordion, sectors as a list. */
export function PortfolioMobileMenu({
  portfolio,
  go,
}: {
  portfolio: SitemapPage
  go: (id: string) => void
}) {
  const { products, sectors } = split(portfolio)
  const [tab, setTab] = useState<'products' | 'sectors'>('products')
  const [open, setOpen] = useState<string | null>(
    products.find((p) => p.children?.length)?.id ?? null,
  )
  const base = useId()

  return (
    <div className="pb-2">
      <div
        role="tablist"
        aria-label="Portfolyo"
        className="mx-5 my-3 grid grid-cols-2 rounded-xl bg-kv-bg-alt p-1"
      >
        {(
          [
            ['products', 'Ürünler'],
            ['sectors', 'Sektörler'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            id={`${base}-${value}`}
            aria-selected={tab === value}
            aria-controls={`${base}-panel`}
            onClick={() => setTab(value)}
            className={cn(
              'rounded-lg py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-kv-red/60',
              tab === value
                ? 'bg-kv-bg font-semibold text-kv-text shadow-sm'
                : 'text-kv-text-muted',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${tab}`}>
        {tab === 'products' ? (
          <ul className="border-t border-kv-border">
            {products.map((p) => {
              const subs = p.children ?? []
              const isOpen = open === p.id
              if (!subs.length) {
                return (
                  <li key={p.id} className="border-b border-kv-border">
                    <button
                      type="button"
                      onClick={() => go(p.id)}
                      className="flex w-full items-center justify-between px-5 py-3 text-left text-sm"
                    >
                      {short(p)}
                      <ChevronRight className="size-4 text-kv-text-muted" aria-hidden />
                    </button>
                  </li>
                )
              }
              return (
                <li key={p.id} className="border-b border-kv-border">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${base}-${p.id}`}
                    onClick={() => setOpen(isOpen ? null : p.id)}
                    className={cn(
                      'flex w-full items-center justify-between px-5 py-3 text-left text-sm',
                      isOpen && 'font-semibold text-kv-red-dark',
                    )}
                  >
                    <span>
                      {short(p)}{' '}
                      <span className="font-normal text-kv-text-muted">({subs.length})</span>
                    </span>
                    {isOpen ? (
                      <Minus className="size-4" aria-hidden />
                    ) : (
                      <Plus className="size-4 text-kv-text-muted" aria-hidden />
                    )}
                  </button>
                  {isOpen && (
                    <ul id={`${base}-${p.id}`} className="pb-2 pl-8">
                      {subs.map((s) => (
                        <li key={s.id}>
                          <button
                            type="button"
                            onClick={() => go(s.id)}
                            className="w-full py-2 pr-5 text-left text-sm"
                          >
                            {s.title}
                          </button>
                        </li>
                      ))}
                      <li>
                        <button
                          type="button"
                          onClick={() => go(p.id)}
                          className="w-full py-2 pr-5 text-left text-sm font-semibold text-kv-red-dark"
                        >
                          Tüm {short(p).toLocaleLowerCase('tr')} →
                        </button>
                      </li>
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          <ul className="border-t border-kv-border">
            {sectors.map((s) => {
              const Icon = iconOf(s)
              return (
                <li key={s.id} className="border-b border-kv-border">
                  <button
                    type="button"
                    onClick={() => go(s.id)}
                    className="flex w-full items-center gap-3 px-5 py-3 text-left text-sm"
                  >
                    <Icon className="size-4 text-kv-blue-dark" aria-hidden />
                    {s.title}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
