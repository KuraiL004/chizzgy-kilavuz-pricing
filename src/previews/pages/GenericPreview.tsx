import { useState } from 'react'
import { ArrowLeft, ArrowRight, Heart, Link2, Mail, Share2, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Art } from '../kit/art'
import { MiniButton, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const share: [LucideIcon, string][] = [
  [Share2, 'Share'],
  [Mail, 'Send by email'],
  [Link2, 'Copy link'],
]

/**
 * Fallback for sitemap pages without a dedicated mockup (case study,
 * article, …): a long-form content page built from the page's title and
 * description in project.ts.
 */
export function GenericPreview({ page, parent, navigate }: PreviewProps) {
  const [liked, setLiked] = useState(false)

  return (
    <>
      <MiniPageHeader
        crumbs={[
          { label: 'Home', pageId: 'home' },
          ...(parent ? [{ label: parent.title, pageId: parent.id }] : []),
          { label: page.title },
        ]}
        title={page.title}
        lead={page.description}
        onCrumb={navigate}
      />
      <MiniSection>
        <Art index={2} className="aspect-[16/7] rounded-3xl" label={page.title} />
        <div className="mx-auto mt-10 grid max-w-3xl gap-8 @3xl:grid-cols-[auto_1fr]">
          <div className="flex gap-2 @3xl:sticky @3xl:top-20 @3xl:h-fit @3xl:flex-col">
            <button
              type="button"
              aria-pressed={liked}
              aria-label="Like"
              onClick={() => setLiked((v) => !v)}
              className={cn(
                'grid size-10 place-items-center rounded-full border transition-colors',
                liked
                  ? 'border-red-200 bg-red-50 text-red-500'
                  : 'border-preview-border hover:border-preview-fg',
              )}
            >
              <Heart
                className={cn('size-4 transition-transform', liked && 'scale-110 fill-current')}
              />
            </button>
            {share.map(([Icon, label]) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-preview-border transition-colors hover:border-preview-fg hover:bg-preview-muted"
              >
                <Icon className="size-4" />
              </button>
            ))}
          </div>
          <article className="text-[15px] leading-relaxed text-preview-fg/85">
            <h2 className="font-display text-2xl font-semibold text-preview-fg">The challenge</h2>
            <p className="mt-3">
              Bu bölmədə layihənin və ya məqalənin əsas mövzusu təqdim olunur. Real məzmun hazır
              olduqda mətn, şəkillər və sitatlar bu şablona yerləşdiriləcək.
            </p>
            <blockquote className="my-8 border-l-4 border-preview-accent pl-5 font-display text-xl text-preview-fg">
              “Düzgün bələdçi ilə hər mürəkkəb yol daha aydın görünür.”
            </blockquote>
            <h2 className="font-display text-2xl font-semibold text-preview-fg">Our approach</h2>
            <p className="mt-3">
              Oxunaqlı tipoqrafiya, rahat sətir uzunluğu və aydın başlıqlar sayəsində uzun mətnlər
              də asanlıqla oxunur. Şəkillər, cədvəllər və video da əlavə oluna bilər.
            </p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5">
              <li>Problem və məqsədlərin təsviri</li>
              <li>Həll yolu və tətbiq mərhələləri</li>
              <li>Rəqəmlərlə nəticələr</li>
            </ul>
          </article>
        </div>
        <div className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-between gap-3 border-t border-preview-border pt-6">
          {parent ? (
            <MiniButton variant="outline" onClick={() => navigate(parent.id)}>
              <ArrowLeft /> Back to {parent.title}
            </MiniButton>
          ) : (
            <span />
          )}
          <MiniButton variant="dark" onClick={() => navigate('contact')}>
            Start a project <ArrowRight />
          </MiniButton>
        </div>
      </MiniSection>
    </>
  )
}
