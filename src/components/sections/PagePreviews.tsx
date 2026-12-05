import { ArrowUpRight, MousePointerClick } from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { PageIcon } from '@/components/common/PageIcon'
import { project } from '@/data/project'
import { flattenSitemap } from '@/lib/pricing'
import { usePreview } from '@/previews/preview-context'
import { PreviewThumbnail } from '@/previews/PreviewThumbnail'

/** One card per page template: the first page that uses each previewId. */
const previewPages = flattenSitemap(project.sitemap.pages).filter(
  (p, i, all) => p.previewId && all.findIndex((q) => q.previewId === p.previewId) === i,
)

/** Card titles: a category page stands for every category, so name the template. */
const cardTitle = (p: (typeof previewPages)[number]) =>
  p.previewId === 'portfolio-category' ? `Kategori sayfası · ${p.title}` : p.title

export function PagePreviews() {
  const { openPreview } = usePreview()

  return (
    <section id="previews" className="relative overflow-x-clip py-section">
      <div
        aria-hidden
        className="glow-brand pointer-events-none absolute top-1/3 -left-60 -z-10 size-[40rem] opacity-50"
      />
      <div className="container-page">
        <SectionHeading
          index="04"
          eyebrow="Önizlemeler"
          title="Sayfa Önizlemeleri"
          description="Her sayfa şablonunun nasıl görünebileceğini gösteren etkileşimli örnekler. Pencereyi açın, menüde gezinin; butonları, slaytı, filtreleri ve formları deneyin — sanki site yayındaymış gibi."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {previewPages.map((page, i) => {
            return (
              <li key={page.id}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-2xl hover:shadow-brand/5 has-focus-visible:ring-2 has-focus-visible:ring-ring">
                    <div className="relative border-b border-border bg-[#1b2440] p-2 pt-0">
                      <div className="flex h-7 items-center gap-1.5 px-1" aria-hidden>
                        <span className="size-2 rounded-full bg-[#ff5f57]" />
                        <span className="size-2 rounded-full bg-[#febc2e]" />
                        <span className="size-2 rounded-full bg-[#28c840]" />
                        <span className="ml-2 truncate text-[10px] text-muted-foreground">
                          {project.client.domain}
                          {page.path === '/' ? '' : page.path}
                        </span>
                      </div>
                      <PreviewThumbnail
                        pageId={page.id}
                        className="rounded-md transition-transform duration-500"
                      />
                      <span className="absolute inset-0 grid place-items-center bg-background/0 opacity-0 transition-all duration-300 group-hover:bg-background/40 group-hover:opacity-100">
                        <span className="flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-foreground">
                          <MousePointerClick className="size-4" aria-hidden /> Önizlemeyi aç
                        </span>
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-5">
                      <span className="flex items-center justify-between gap-3">
                        <h3 className="flex items-center gap-2.5 font-display text-lg font-medium">
                          <PageIcon page={page} className="size-4 text-brand" />
                          {cardTitle(page)}
                        </h3>
                        <ArrowUpRight
                          className="size-4 text-subtle-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                          aria-hidden
                        />
                      </span>
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {page.description}
                      </span>
                      {page.children?.length ? (
                        <span className="mt-auto line-clamp-2 pt-2 text-xs text-subtle-foreground">
                          + {page.children.map((c) => c.title).join(', ')}
                        </span>
                      ) : null}
                    </div>
                    {/* Stretched button: the whole card opens the preview. */}
                    <button
                      type="button"
                      onClick={() => openPreview(page.id)}
                      aria-label={`${cardTitle(page)} önizlemesini aç`}
                      className="absolute inset-0 z-10 rounded-2xl outline-none"
                    />
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
