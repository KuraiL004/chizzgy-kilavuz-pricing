import { ArrowUpRight, Globe } from 'lucide-react'
import { motion } from 'motion/react'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { PageIcon } from '@/components/common/PageIcon'
import { project, type SitemapPage } from '@/data/project'
import { countPages } from '@/lib/pricing'
import { cn } from '@/lib/utils'
import { usePreview } from '@/previews/preview-context'

const { pages } = project.sitemap

function NodeCard({ page, child = false }: { page: SitemapPage; child?: boolean }) {
  const { openPreview } = usePreview()
  return (
    <motion.button
      type="button"
      onClick={() => openPreview(page.id)}
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={cn(
        'group relative flex w-full flex-col gap-2 rounded-xl border bg-surface text-left transition-colors outline-none hover:border-brand/50 hover:bg-surface-raised focus-visible:ring-2 focus-visible:ring-ring',
        child ? 'border-border p-3' : 'border-border-strong p-4',
      )}
      aria-label={`${page.title} — open preview`}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2.5">
          <span
            className={cn(
              'grid shrink-0 place-items-center rounded-lg transition-colors group-hover:bg-brand group-hover:text-brand-foreground',
              child ? 'size-7 bg-secondary/70' : 'size-8 bg-secondary',
            )}
          >
            <PageIcon page={page} className={child ? 'size-3.5' : 'size-4'} />
          </span>
          <span
            className={cn(
              'font-display font-medium',
              child ? 'text-sm leading-tight break-words' : 'truncate text-base',
            )}
          >
            {page.title}
          </span>
        </span>
        <ArrowUpRight
          className="size-4 shrink-0 text-subtle-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
          aria-hidden
        />
      </span>
      <span className="font-mono text-[11px] text-subtle-foreground">
        {/* Allow line breaks only after slashes. */}
        {page.path.split(/(?<=\/)/).map((part, i) => (
          <span key={i}>
            {part}
            <wbr />
          </span>
        ))}
      </span>
      {!child && (
        <span className="line-clamp-3 text-sm leading-snug text-muted-foreground">
          {page.description}
        </span>
      )}
    </motion.button>
  )
}

/** Desktop: org-chart style tree with connector lines. */
function DesktopTree() {
  return (
    <div className="hidden lg:block">
      <div className="flex justify-center">
        <div className="flex items-center gap-3 rounded-full border border-brand/40 bg-brand/10 px-5 py-2.5 font-display font-medium text-brand">
          <Globe className="size-4" aria-hidden />
          {project.client.domain}
        </div>
      </div>
      <div aria-hidden className="mx-auto h-8 w-px bg-border-strong" />
      <ol
        className="grid gap-4"
        style={{ gridTemplateColumns: `repeat(${pages.length}, minmax(0, 1fr))` }}
      >
        {pages.map((page, i) => (
          <li key={page.id} className="relative flex flex-col items-stretch pt-8">
            {/* horizontal connector across columns + vertical stub */}
            <span
              aria-hidden
              className={cn(
                'absolute top-0 h-px bg-border-strong',
                i === 0 ? 'left-1/2' : '-left-2',
                i === pages.length - 1 ? 'right-1/2' : '-right-2',
              )}
            />
            <span aria-hidden className="absolute top-0 left-1/2 h-8 w-px bg-border-strong" />
            <Reveal delay={i * 0.06} y={16}>
              <NodeCard page={page} />
            </Reveal>
            {page.children?.length ? (
              <ul className="relative mt-3 ml-3 flex flex-col gap-3 border-l border-dashed border-border-strong pl-3">
                {page.children.map((child) => (
                  <li key={child.id} className="relative">
                    <span
                      aria-hidden
                      className="absolute top-1/2 -left-3 h-px w-3 border-t border-dashed border-border-strong"
                    />
                    <Reveal delay={i * 0.06 + 0.1} y={12}>
                      <NodeCard page={child} child />
                    </Reveal>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Mobile / tablet: indented tree list. */
function CompactTree() {
  return (
    <div className="lg:hidden">
      <div className="flex items-center gap-3 font-display font-medium text-brand">
        <span className="grid size-9 place-items-center rounded-full border border-brand/40 bg-brand/10">
          <Globe className="size-4" aria-hidden />
        </span>
        {project.client.domain}
      </div>
      <ul className="mt-3 ml-[1.125rem] flex flex-col gap-3 border-l border-border-strong pl-5 md:grid md:grid-cols-2 md:gap-4">
        {pages.map((page) => (
          <li key={page.id} className="relative">
            <span
              aria-hidden
              className="absolute top-7 -left-5 h-px w-5 bg-border-strong md:hidden"
            />
            <NodeCard page={page} />
            {page.children?.length ? (
              <ul className="mt-2 ml-5 flex flex-col gap-2 border-l border-dashed border-border-strong pl-4">
                {page.children.map((child) => (
                  <li key={child.id}>
                    <NodeCard page={child} child />
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Sitemap() {
  const total = countPages(project.sitemap)
  return (
    <section id="sitemap" className="relative py-section">
      <div className="container-page">
        <SectionHeading
          index="03"
          eyebrow="Sitemap"
          title="Your Website Structure"
          description={`Saytınız ${pages.length} əsas bölmə və cəmi ${total} səhifədən ibarət olacaq. Bu, dizayn deyil — yalnız strukturdur. İstənilən səhifəyə klikləyərək onun interaktiv nümunəsinə baxa bilərsiniz.`}
        />
        <DesktopTree />
        <CompactTree />
      </div>
    </section>
  )
}
