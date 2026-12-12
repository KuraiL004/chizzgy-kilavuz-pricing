import { ArrowDown, Eye, MessageCircle, MousePointerClick } from 'lucide-react'
import { motion } from 'motion/react'
import { Pill } from '@/components/common/Brand'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { PageIcon } from '@/components/common/PageIcon'
import { project, type SitemapPage } from '@/data/project'
import { pageCounts } from '@/lib/pricing'
import { cn } from '@/lib/utils'
import { usePreview } from '@/previews/preview-context'

const { pages } = project.sitemap
const [home, ...menu] = pages

const hasGrandchildren = (p: SitemapPage) => (p.children ?? []).some((c) => c.children?.length)
/** Top-level pages deep enough to get their own structure block (e.g. Portfolyo). */
const deepPages = menu.filter(hasGrandchildren)
const listed = (p: SitemapPage) => (p.children ?? []).filter((c) => !c.template)

/** Allow line breaks only after slashes. */
function PathText({ path }: { path: string }) {
  return (
    <span className="font-mono text-[11px] text-subtle-foreground group-[.is-featured]:text-brand-foreground/70">
      {path.split(/(?<=\/)/).map((part, i) => (
        <span key={i}>
          {part}
          <wbr />
        </span>
      ))}
    </span>
  )
}

/** A main node: top-level page or portfolio category. */
function NodeCard({ page, className }: { page: SitemapPage; className?: string }) {
  const { openPreview } = usePreview()
  return (
    <motion.button
      type="button"
      onClick={() => openPreview(page.id)}
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      aria-label={`${page.title} — önizlemeyi aç`}
      className={cn(
        'group flex w-full flex-col gap-1.5 rounded-xl border p-3.5 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-char-blue',
        page.featured
          ? 'is-featured border-char-blue bg-char-blue text-brand-foreground hover:bg-char-blue/90'
          : 'border-border-strong bg-surface-raised hover:border-char-blue/60',
        className,
      )}
    >
      <span className="flex items-start justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2.5">
          <PageIcon page={page} className="size-4 shrink-0 opacity-80" />
          <span className="font-display text-[15px] leading-tight font-semibold">{page.title}</span>
        </span>
        <Eye
          className={cn(
            'size-4 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
            page.featured ? 'opacity-70' : 'text-subtle-foreground group-hover:text-char-blue',
          )}
          aria-label="Önizle"
        />
      </span>
      <PathText path={page.path} />
    </motion.button>
  )
}

/** A sub-page row under a node. */
function NodeRow({ page }: { page: SitemapPage }) {
  const { openPreview } = usePreview()
  return (
    <button
      type="button"
      onClick={() => openPreview(page.id)}
      title={page.path}
      className={cn(
        'group flex w-full items-center justify-between gap-2 border-l-[3px] bg-surface/70 px-3 py-2 text-left text-sm leading-snug transition-colors outline-none hover:bg-surface-raised focus-visible:ring-2 focus-visible:ring-char-blue',
        page.featured ? 'border-char-blue' : 'border-border-strong hover:border-char-blue/60',
      )}
    >
      <span className="text-foreground/90">{page.title}</span>
      <Eye
        className="size-3.5 shrink-0 text-subtle-foreground opacity-0 transition-opacity group-hover:text-char-blue group-hover:opacity-100"
        aria-label="Önizle"
      />
    </button>
  )
}

function TemplateNode({ page }: { page: SitemapPage }) {
  const { openPreview } = usePreview()
  return (
    <button
      type="button"
      onClick={() => openPreview(page.id)}
      className="group flex flex-col items-center gap-1 rounded-xl border-2 border-dashed border-char-blue/50 px-8 py-4 text-center transition-colors outline-none hover:border-char-blue hover:bg-char-blue/5 focus-visible:ring-2 focus-visible:ring-char-blue"
    >
      <span className="flex items-center gap-2 font-display font-semibold">
        <PageIcon page={page} className="size-4 text-char-blue" /> {page.title}
      </span>
      <span className="max-w-sm text-xs text-muted-foreground">{page.description}</span>
    </button>
  )
}

function Divider({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span aria-hidden className="h-8 w-0.5 bg-border-strong" />
      <span className="py-2 text-xs tracking-[0.3em] text-subtle-foreground uppercase">
        {label}
      </span>
      <span aria-hidden className="h-0.5 w-full bg-border-strong" />
    </div>
  )
}

function Legend() {
  return (
    <ul className="mb-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
      <li className="flex items-center gap-2">
        <span className="size-3.5 rounded bg-char-blue" /> Öncelikli sayfa
      </li>
      <li className="flex items-center gap-2">
        <span className="size-3.5 rounded border border-border-strong bg-surface-raised" /> Ana
        bölüm / kategori
      </li>
      <li className="flex items-center gap-2">
        <span className="size-3.5 rounded border-2 border-dashed border-char-blue/60" /> Şablon
        sayfa
      </li>
      <li className="flex items-center gap-2">
        <MousePointerClick className="size-4 text-char-blue" aria-hidden /> Tıklayınca önizleme
        açılır
      </li>
    </ul>
  )
}

/** Ana Sayfa → üst menü → each section with its sub-pages. */
function Overview() {
  return (
    <div>
      <Reveal className="flex justify-center">
        <NodeCard page={home} className="max-w-xs items-center text-center" />
      </Reveal>
      <Divider label="Üst menü" />
      <ol className="mt-6 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {menu.map((page, i) => (
          <li key={page.id} className="flex flex-col gap-2">
            <Reveal delay={i * 0.05} y={16}>
              <NodeCard page={page} />
            </Reveal>
            {listed(page).length > 0 && (
              <Reveal delay={i * 0.05 + 0.08} y={12}>
                <ul className="flex flex-col gap-1.5">
                  {listed(page).map((child) => (
                    <li key={child.id}>
                      <NodeRow page={child} />
                    </li>
                  ))}
                </ul>
                {hasGrandchildren(page) && (
                  <a
                    href={`#sitemap-${page.id}`}
                    className="mt-2 flex items-center gap-1.5 text-sm font-medium text-char-blue underline-offset-4 hover:underline"
                  >
                    Detay aşağıda <ArrowDown className="size-3.5" aria-hidden />
                  </a>
                )}
              </Reveal>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

/** One labelled row of categories, each with its sub-pages underneath. */
function CategoryGroup({ label, categories }: { label: string; categories: SitemapPage[] }) {
  return (
    <>
      <Divider label={label} />
      <div className="mt-6 grid items-start gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat, i) => (
          <Reveal key={cat.id} delay={(i % 4) * 0.05} y={12}>
            <NodeCard page={cat} />
            {cat.children?.length ? (
              <ul className="mt-2 flex flex-col gap-1.5">
                {cat.children.map((sub) => (
                  <li key={sub.id}>
                    <NodeRow page={sub} />
                  </li>
                ))}
              </ul>
            ) : null}
          </Reveal>
        ))}
      </div>
    </>
  )
}

/** Structure of a section with sub-categories (e.g. Portfolyo), split into products and sectors. */
function DeepStructure({ page, index }: { page: SitemapPage; index: number }) {
  const categories = listed(page)
  const products = categories.filter((c) => c.group === 'products')
  const sectors = categories.filter((c) => c.group === 'sectors')
  const ungrouped = categories.filter((c) => !c.group)
  const grouped = products.length > 0 || sectors.length > 0
  const templates = (page.children ?? []).filter((c) => c.template)
  return (
    <div id={`sitemap-${page.id}`} className="scroll-mt-24">
      <Reveal className="mb-8 max-w-3xl">
        <Pill color="blue">03.{index + 1}</Pill>
        <h3 className="mt-3 font-display text-3xl font-black tracking-[-0.01em] uppercase md:text-4xl">
          {page.title} <span className="text-char-blue">Yapısı</span>
        </h3>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          {grouped
            ? 'Ziyaretçi portfolyoya ya ürün grubundan ya da kendi sektöründen girer. Projeler tek şablonla girilir ve etiketlerine göre hem ürün hem sektör sayfalarında otomatik görünür.'
            : `${page.description} Projeler tek bir şablonla girilir ve etiketlerine göre ilgili kategorilerde otomatik görünür.`}
        </p>
      </Reveal>
      <Reveal className="flex justify-center">
        <NodeCard page={page} className="max-w-xs" />
      </Reveal>
      {grouped ? (
        <>
          <CategoryGroup label={`Ürünler · ${products.length} grup`} categories={products} />
          <CategoryGroup label={`Sektörler · ${sectors.length} alan`} categories={sectors} />
          {ungrouped.length > 0 && (
            <CategoryGroup label={`${ungrouped.length} kategori`} categories={ungrouped} />
          )}
        </>
      ) : (
        <CategoryGroup label={`${categories.length} kategori`} categories={categories} />
      )}
      {templates.map((t) => (
        <Reveal key={t.id} className="mt-4 flex flex-col items-center">
          <span aria-hidden className="h-8 w-0.5 bg-border-strong" />
          <TemplateNode page={t} />
        </Reveal>
      ))}
    </div>
  )
}

export function Sitemap() {
  const pagesCount = pageCounts(project.sitemap)
  return (
    <section id="sitemap" className="relative py-section">
      <div className="container-page">
        <SectionHeading
          index="03"
          eyebrow="Site Haritası"
          accent="blue"
          title={['Web sitenizin', 'yapısı.']}
          description={`Site, üst menüdeki ${menu.length} ana bölüm altında ${pagesCount.main} ana sayfa ve aynı şablondan üretilen ${pagesCount.products} ürün sayfası olmak üzere toplam ${pagesCount.total} sayfadan oluşur. Bu bir tasarım değil, yalnızca yapıdır; bir sayfaya tıklayarak önizlemesini açabilirsiniz.`}
        />
        <Reveal className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface/70 px-5 py-4 text-sm">
          <span className="rounded-full bg-char-blue px-3 py-1 font-display text-xs font-semibold text-brand-foreground">
            Teklif Al
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-[#25d366] px-3 py-1 text-xs font-semibold text-white">
            <MessageCircle className="size-3.5" aria-hidden /> WhatsApp
          </span>
          <span className="text-foreground/90">
            “Teklif Al” butonu ve WhatsApp ikonu tüm sayfalarda sabittir.
          </span>
        </Reveal>
        <Legend />
        <Overview />
        {deepPages.map((page, i) => (
          <div key={page.id} className="mt-16">
            <DeepStructure page={page} index={i} />
          </div>
        ))}
      </div>
    </section>
  )
}
