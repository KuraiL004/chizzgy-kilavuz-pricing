import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useFrameOverlay } from '../frame-overlay'
import { Art } from './art'
import { primaryCategory, type SampleProject } from './content'
import { MiniButton } from './ui'

function Lightbox({
  items,
  index,
  onIndex,
  onClose,
  onDetail,
}: {
  items: SampleProject[]
  index: number
  onIndex: (i: number) => void
  onClose: () => void
  onDetail: () => void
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

  const arrow =
    'absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white hover:text-preview-dark'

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
        key={item.slug}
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
              {item.client} · {primaryCategory(item)} · {item.year}
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold">{item.title}</h3>
            <p className="mt-2 max-w-md text-sm text-preview-fg-muted">{item.text}</p>
          </div>
          <MiniButton variant="dark" onClick={onDetail} className="shrink-0">
            Proje detayı <ArrowRight />
          </MiniButton>
        </div>
      </motion.div>

      <button
        type="button"
        aria-label="Kapat"
        onClick={onClose}
        className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white hover:text-preview-dark"
      >
        <X className="size-5" />
      </button>
      {items.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Önceki proje"
            onClick={(e) => {
              e.stopPropagation()
              onIndex((index - 1 + items.length) % items.length)
            }}
            className={`${arrow} left-3`}
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Sonraki proje"
            onClick={(e) => {
              e.stopPropagation()
              onIndex((index + 1) % items.length)
            }}
            className={`${arrow} right-3`}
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

export function ProjectCard({ project, onOpen }: { project: SampleProject; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group block w-full overflow-hidden rounded-2xl text-left"
    >
      <div className="relative overflow-hidden rounded-2xl">
        <Art
          index={project.art}
          icon={project.icon}
          className="aspect-[4/3] transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 right-3 grid size-9 scale-75 place-items-center rounded-full bg-white text-preview-dark opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
          <Maximize2 className="size-4" />
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-preview-fg backdrop-blur">
          {primaryCategory(project)}
        </span>
      </div>
      <span className="flex items-baseline justify-between gap-3 px-1 pt-3">
        <span className="font-display text-base leading-snug font-semibold">{project.title}</span>
        <span className="text-xs text-preview-fg-muted">{project.year}</span>
      </span>
      <span className="block px-1 text-sm text-preview-fg-muted">{project.client}</span>
    </button>
  )
}

/**
 * Grid of project cards; clicking one opens a lightbox inside the browser
 * frame, with a link to the project detail template.
 */
export function ProjectGallery({
  items,
  navigate,
  className,
}: {
  items: SampleProject[]
  navigate: (pageId: string) => void
  className?: string
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const overlay = useFrameOverlay()

  return (
    <>
      <motion.ul layout className={className ?? 'grid gap-5 @xl:grid-cols-2 @4xl:grid-cols-3'}>
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={p} onOpen={() => setOpenIndex(i)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {overlay &&
        createPortal(
          <AnimatePresence>
            {openIndex !== null && items[openIndex] && (
              <Lightbox
                items={items}
                index={openIndex}
                onIndex={setOpenIndex}
                onClose={() => setOpenIndex(null)}
                onDetail={() => {
                  setOpenIndex(null)
                  navigate('project-detail')
                }}
              />
            )}
          </AnimatePresence>,
          overlay,
        )}
    </>
  )
}
