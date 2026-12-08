import { useState } from 'react'
import { ArrowRight, Check, Flag, MessageCircle } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { subtreeIds } from '@/lib/sitemap'
import { cn } from '@/lib/utils'
import { Art } from '../kit/art'
import { GROUP_PHOTOS, projectsFor } from '../kit/content'
import { ProjectGallery } from '../kit/projects'
import { crumbsFor } from '../kit/site'
import { MiniButton, MiniEyebrow, MiniHeading, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const features = [
  'Kurumsal renklere birebir uyum',
  'UV ve hava koşullarına dayanıklı',
  'İstenen ölçüde, adet sınırı olmadan',
  'Ücretsiz dijital prova',
]

const specs = [
  ['Ölçüler', 'Standart ve özel ölçü'],
  ['Malzeme', 'Raşel, saten, polyester'],
  ['Baskı', 'Süblimasyon / dijital'],
  ['Teslim', 'Teklifle bildirilir'],
]

/**
 * One template for every portfolio category and sub-category: a product
 * page for SEO (intro, features, specs) plus the gallery of projects tagged
 * with this category or any of its sub-categories.
 */
export function PortfolioCategoryPreview({ page, parent, navigate }: PreviewProps) {
  const [shot, setShot] = useState(0)
  const parentIsCategory = parent?.previewId === 'portfolio-category'
  const siblings = page.children?.length ? page.children : parentIsCategory ? parent!.children! : []
  const own = projectsFor(subtreeIds(page))
  const fallback = own.length === 0 && parent ? projectsFor(subtreeIds(parent)) : []
  // Sub-categories use their product group's photos.
  const photos = GROUP_PHOTOS[page.id] ?? (parent ? GROUP_PHOTOS[parent.id] : undefined) ?? []

  const faqs = [
    {
      q: `${page.title} için minimum sipariş adedi var mı?`,
      a: 'Hayır. Tek adetten binlerce adete kadar üretim yapıyoruz; adet arttıkça birim fiyat düşer.',
    },
    {
      q: 'Üretim ve teslim süresi ne kadar?',
      a: 'Üretim süresi ürüne, adede ve ölçüye göre değişir; kesin teslim tarihi teklifle birlikte bildirilir.',
    },
    {
      q: 'Tasarımı siz mi hazırlıyorsunuz?',
      a: 'Evet. Logonuzu ve renklerinizi göndermeniz yeterli; grafik ekibimiz ücretsiz dijital prova hazırlar.',
    },
  ]

  return (
    <>
      <MiniPageHeader
        crumbs={crumbsFor(page)}
        title={page.title}
        lead={page.description}
        onCrumb={navigate}
      />

      {siblings.length > 0 && (
        <nav
          aria-label="Alt kategoriler"
          className="sticky top-16 z-20 scrollbar-none overflow-x-auto border-b border-kv-border bg-kv-bg/95 px-5 backdrop-blur @3xl:px-12"
        >
          <ul className="mx-auto flex max-w-6xl gap-1 py-2">
            {parentIsCategory && !page.children?.length && (
              <li>
                <button
                  type="button"
                  onClick={() => navigate(parent!.id)}
                  className="rounded-full px-3.5 py-1.5 text-sm whitespace-nowrap text-kv-text-muted hover:bg-kv-bg-alt hover:text-kv-text"
                >
                  ← Tümü
                </button>
              </li>
            )}
            {siblings.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => navigate(s.id)}
                  aria-current={s.id === page.id ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-sm whitespace-nowrap transition-colors',
                    s.id === page.id
                      ? 'bg-kv-red text-white'
                      : 'text-kv-text-muted hover:bg-kv-bg-alt hover:text-kv-text',
                  )}
                >
                  {s.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Product section (SEO page) */}
      <MiniSection>
        <div className="grid gap-10 @4xl:grid-cols-[1.1fr_1fr]">
          <div>
            <Art
              index={shot}
              icon={Flag}
              src={photos[shot]}
              label={`${page.title} görsel ${shot + 1}`}
              className="aspect-[4/3] rounded-3xl"
            />
            <div className="mt-3 grid grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Görsel ${i + 1}`}
                  aria-pressed={shot === i}
                  onClick={() => setShot(i)}
                  className={cn(
                    'overflow-hidden rounded-xl ring-2 ring-offset-2 ring-offset-kv-bg transition',
                    shot === i ? 'ring-kv-red' : 'ring-transparent hover:ring-kv-border',
                  )}
                >
                  <Art index={i} src={photos[i]} className="aspect-square" />
                </button>
              ))}
            </div>
          </div>
          <div>
            <MiniEyebrow>Ürün bilgisi</MiniEyebrow>
            <MiniHeading>{page.title}</MiniHeading>
            <p className="mt-4 text-sm leading-relaxed text-kv-text-muted">
              Bu alanda kategoriye özel, arama motorları için hazırlanmış tanıtım metni yer alır:
              ürünün kullanım alanları, ölçü seçenekleri ve neden bizi tercih etmeniz gerektiği.
            </p>
            <ul className="mt-6 grid gap-2.5 @2xl:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-kv-red">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <dl className="mt-6 divide-y divide-kv-border rounded-2xl border border-kv-border text-sm">
              {specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-kv-text-muted">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <MiniButton onClick={() => navigate('contact')}>
                Bu ürün için teklif al <ArrowRight />
              </MiniButton>
              <MiniButton variant="outline">
                <MessageCircle /> WhatsApp
              </MiniButton>
            </div>
          </div>
        </div>
      </MiniSection>

      {/* Sub-categories */}
      {page.children?.length ? (
        <MiniSection className="pt-0">
          <MiniHeading className="text-2xl @3xl:text-3xl">Alt kategoriler</MiniHeading>
          <div className="mt-6 grid grid-cols-2 gap-3 @3xl:grid-cols-3 @5xl:grid-cols-4">
            {page.children.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => navigate(c.id)}
                className="group flex items-center gap-3 rounded-2xl border border-kv-border bg-kv-bg p-3 text-left transition-colors hover:border-kv-blue-dark/40"
              >
                <Art index={i} className="size-12 shrink-0 rounded-xl" />
                <span className="flex-1 text-sm leading-snug font-medium">{c.title}</span>
                <ArrowRight className="size-4 shrink-0 opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
              </button>
            ))}
          </div>
        </MiniSection>
      ) : null}

      {/* Projects tagged with this category */}
      <MiniSection className="bg-kv-bg-alt">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <MiniEyebrow>Bu kategorideki projeler</MiniEyebrow>
            <MiniHeading className="text-2xl @3xl:text-3xl">
              {own.length ? `${own.length} proje` : 'Benzer projeler'}
            </MiniHeading>
          </div>
          {!own.length && (
            <p className="max-w-xs text-xs text-kv-text-muted">
              Bu kategori etiketiyle girilen projeler burada otomatik olarak listelenir.
            </p>
          )}
        </div>
        <ProjectGallery items={own.length ? own : fallback.slice(0, 3)} navigate={navigate} />
      </MiniSection>

      <MiniSection>
        <div className="grid gap-8 @3xl:grid-cols-[1fr_1.5fr]">
          <div>
            <MiniEyebrow>SSS</MiniEyebrow>
            <MiniHeading className="text-2xl @3xl:text-3xl">Sık sorulanlar</MiniHeading>
            <MiniButton variant="outline" className="mt-6" onClick={() => navigate('faq')}>
              Tüm sorular <ArrowRight />
            </MiniButton>
          </div>
          <Accordion type="single" collapsible defaultValue="faq-0">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`faq-${i}`}
                className="border-kv-border not-last:border-b"
              >
                <AccordionTrigger className="py-4 font-display text-base text-kv-text hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-kv-text-muted">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </MiniSection>
    </>
  )
}
