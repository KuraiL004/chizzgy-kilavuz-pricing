import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Globe,
  Maximize2,
  Palette,
  Store,
  Truck,
  X,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Art } from '../kit/art'
import { MiniButton, MiniPageHeader, MiniSection } from '../kit/ui'
import { useFrameOverlay } from '../frame-overlay'
import type { PreviewProps } from '../types'

type Category = 'Branding' | 'Web' | 'Strategy'

const filters: ('All' | Category)[] = ['All', 'Branding', 'Web', 'Strategy']

interface Project {
  title: string
  client: string
  category: Category
  year: string
  text: string
  art: number
  icon: LucideIcon
}

const projects: Project[] = [
  {
    title: 'Retail Growth Plan',
    client: 'Nova Retail',
    category: 'Strategy',
    year: '2026',
    text: 'Regional genişlənmə strategiyası: 4 yeni filial, 18 ayda 32% satış artımı.',
    art: 0,
    icon: Store,
  },
  {
    title: 'Logistics Rebrand',
    client: 'Atlas Logistics',
    category: 'Branding',
    year: '2026',
    text: 'Yeni vizual kimlik, loqo və korporativ üslub kitabçası.',
    art: 3,
    icon: Truck,
  },
  {
    title: 'Corporate Portal',
    client: 'Qala Group',
    category: 'Web',
    year: '2025',
    text: 'Holdinq üçün çoxdilli korporativ portal və daxili sənəd sistemi.',
    art: 2,
    icon: Globe,
  },
  {
    title: 'Brand Film',
    client: 'Mərkəz Holding',
    category: 'Branding',
    year: '2025',
    text: '60 saniyəlik brend filmi və sosial media üçün qısa videolar.',
    art: 5,
    icon: Clapperboard,
  },
  {
    title: 'Real Estate Launch',
    client: 'Bridge Estates',
    category: 'Web',
    year: '2025',
    text: 'Yeni yaşayış kompleksi üçün satış saytı və onlayn müraciət sistemi.',
    art: 4,
    icon: Building2,
  },
  {
    title: 'Identity System',
    client: 'Studio Ada',
    category: 'Branding',
    year: '2024',
    text: 'Modul əsaslı vizual sistem və rəqəmsal şablonlar.',
    art: 1,
    icon: Palette,
  },
]

function Lightbox({
  items,
  index,
  onIndex,
  onClose,
  onCaseStudy,
}: {
  items: Project[]
  index: number
  onIndex: (i: number) => void
  onClose: () => void
  onCaseStudy: () => void
}) {
  const item = items[index]

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Stop Escape here so it closes the lightbox, not the whole preview dialog.
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      }
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [index, items.length, onClose, onIndex])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex items-center justify-center bg-preview-dark/85 p-4 backdrop-blur-sm @3xl:p-10"
      onClick={onClose}
      role="dialog"
      aria-label={item.title}
    >
      <motion.div
        key={item.title}
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl overflow-hidden rounded-2xl bg-preview-surface text-preview-fg shadow-2xl"
      >
        <Art index={item.art} icon={item.icon} label={item.title} className="aspect-[16/8]" />
        <div className="flex flex-col gap-4 p-5 @3xl:flex-row @3xl:items-end @3xl:justify-between @3xl:p-6">
          <div>
            <p className="text-xs text-preview-fg-muted">
              {item.client} · {item.category} · {item.year}
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold">{item.title}</h3>
            <p className="mt-2 max-w-md text-sm text-preview-fg-muted">{item.text}</p>
          </div>
          <MiniButton variant="dark" onClick={onCaseStudy} className="shrink-0">
            Case study <ArrowRight />
          </MiniButton>
        </div>
      </motion.div>

      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white hover:text-preview-dark"
      >
        <X className="size-5" />
      </button>
      {items.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous project"
            onClick={(e) => {
              e.stopPropagation()
              onIndex((index - 1 + items.length) % items.length)
            }}
            className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white hover:text-preview-dark"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={(e) => {
              e.stopPropagation()
              onIndex((index + 1) % items.length)
            }}
            className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white hover:text-preview-dark"
          >
            <ChevronRight className="size-5" />
          </button>
        </>
      )}
      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-white/60 tabular-nums">
        {index + 1} / {items.length}
      </p>
    </motion.div>
  )
}

export function PortfolioPreview({ page, navigate }: PreviewProps) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const overlay = useFrameOverlay()
  const visible = projects.filter((p) => filter === 'All' || p.category === filter)

  return (
    <>
      <MiniPageHeader
        dark
        crumbs={[{ label: 'Home', pageId: 'home' }, { label: page.title }]}
        title="Selected work"
        lead="Son illərdə müxtəlif sahələrdən olan müştərilərimizlə həyata keçirdiyimiz layihələrdən seçmələr."
        onCrumb={navigate}
      />

      <MiniSection>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-all',
                  filter === f
                    ? 'border-preview-fg bg-preview-fg text-white'
                    : 'border-preview-border text-preview-fg-muted hover:border-preview-fg hover:text-preview-fg',
                )}
              >
                {f}
                <span className="ml-1.5 text-xs tabular-nums opacity-60">
                  {f === 'All' ? projects.length : projects.filter((p) => p.category === f).length}
                </span>
              </button>
            ))}
          </div>
          <p className="text-sm text-preview-fg-muted tabular-nums">{visible.length} projects</p>
        </div>

        <motion.ul layout className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => (
              <motion.li
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  className="group block w-full overflow-hidden rounded-2xl text-left"
                >
                  <div className="relative overflow-hidden rounded-2xl">
                    <Art
                      index={p.art}
                      icon={p.icon}
                      className="aspect-[4/3] transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 grid size-9 scale-75 place-items-center rounded-full bg-white text-preview-dark opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <Maximize2 className="size-4" />
                    </span>
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-preview-fg backdrop-blur">
                      {p.category}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 px-1 pt-3">
                    <span className="font-display text-base font-semibold">{p.title}</span>
                    <span className="text-xs text-preview-fg-muted">{p.year}</span>
                  </div>
                  <span className="px-1 text-sm text-preview-fg-muted">{p.client}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </MiniSection>

      {overlay &&
        createPortal(
          <AnimatePresence>
            {openIndex !== null && visible[openIndex] && (
              <Lightbox
                items={visible}
                index={openIndex}
                onIndex={setOpenIndex}
                onClose={() => setOpenIndex(null)}
                onCaseStudy={() => {
                  setOpenIndex(null)
                  navigate('case-study')
                }}
              />
            )}
          </AnimatePresence>,
          overlay,
        )}
    </>
  )
}
