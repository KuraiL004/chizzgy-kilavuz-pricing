import { useState } from 'react'
import { ArrowRight, Layers } from 'lucide-react'
import { subtreeIds } from '@/lib/sitemap'
import { cn } from '@/lib/utils'
import { Art } from '../kit/art'
import { PROJECTS, projectsFor } from '../kit/content'
import { ProjectGallery } from '../kit/projects'
import { crumbsFor } from '../kit/site'
import { MiniEyebrow, MiniHeading, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

export function PortfolioPreview({ page, navigate }: PreviewProps) {
  const categories = (page.children ?? []).filter((c) => !c.template)
  const [filter, setFilter] = useState<string>('all')
  const active = categories.find((c) => c.id === filter)
  const visible = active ? projectsFor(subtreeIds(active)) : PROJECTS

  return (
    <>
      <MiniPageHeader
        dark
        crumbs={crumbsFor(page)}
        title="Portfolyo"
        lead="Bayraktan dijital baskıya, stadyumdan fuara kadar tüm ürün gruplarımız ve bu alanlarda imza attığımız projeler."
        onCrumb={navigate}
      />

      <MiniSection>
        <MiniEyebrow>Ürün grupları</MiniEyebrow>
        <MiniHeading>Kategoriye göre keşfedin</MiniHeading>
        <div className="mt-8 grid gap-4 @2xl:grid-cols-2 @4xl:grid-cols-4">
          {categories.map((c, i) => {
            const count = projectsFor(subtreeIds(c)).length
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => navigate(c.id)}
                className="group overflow-hidden rounded-2xl border border-preview-border bg-preview-surface text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-preview-fg/5"
              >
                <div className="relative overflow-hidden">
                  <Art
                    index={i}
                    className="aspect-[16/10] transition-transform duration-500 group-hover:scale-105"
                  />
                  {c.featured && (
                    <span className="absolute top-3 left-3 rounded-full bg-preview-accent px-2.5 py-1 text-[11px] font-semibold text-preview-accent-fg">
                      Öne çıkan
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-display leading-snug font-semibold">{c.title}</p>
                  <p className="mt-2 flex items-center justify-between text-xs text-preview-fg-muted">
                    <span className="flex items-center gap-1.5">
                      <Layers className="size-3.5" />
                      {c.children?.length ? `${c.children.length} alt kategori` : `${count} proje`}
                    </span>
                    <ArrowRight className="size-4 text-preview-fg transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </MiniSection>

      <MiniSection className="bg-preview-muted">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <MiniEyebrow>Projeler</MiniEyebrow>
            <MiniHeading>Tüm projeler</MiniHeading>
          </div>
          <p className="text-sm text-preview-fg-muted tabular-nums">{visible.length} proje</p>
        </div>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Projeleri filtrele">
          {[{ id: 'all', title: 'Tümü' }, ...categories].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-all',
                filter === c.id
                  ? 'border-preview-fg bg-preview-fg text-white'
                  : 'border-preview-border bg-preview-surface text-preview-fg-muted hover:border-preview-fg hover:text-preview-fg',
              )}
            >
              {c.title}
            </button>
          ))}
        </div>
        {visible.length ? (
          <ProjectGallery items={visible} navigate={navigate} />
        ) : (
          <p className="rounded-2xl border border-dashed border-preview-border p-8 text-center text-sm text-preview-fg-muted">
            Bu kategoriye ait projeler eklendiğinde burada otomatik olarak görünecek.
          </p>
        )}
      </MiniSection>
    </>
  )
}
