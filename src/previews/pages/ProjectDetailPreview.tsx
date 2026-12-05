import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, MessageCircle, Tag } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Art } from '../kit/art'
import { PROJECTS } from '../kit/content'
import { ProjectGallery } from '../kit/projects'
import { crumbsFor, findPage } from '../kit/site'
import { MiniButton, MiniEyebrow, MiniHeading, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const story = [
  {
    title: 'İhtiyaç',
    text: 'Açılış maçında tribünün tamamını kaplayacak, uzaktan okunabilen ve kısa sürede açılıp toplanabilen bir bayrak isteniyordu.',
  },
  {
    title: 'Çözüm',
    text: 'Bayrak 12 parça halinde üretildi, açılış sırası için numaralandırıldı ve stadyumda iki prova yapıldı.',
  },
  {
    title: 'Sonuç',
    text: 'Bayrak 40 saniyede açıldı; görüntüler ulusal yayında ve sosyal medyada geniş yer buldu.',
  },
]

/**
 * Project detail template. Every project is entered once with this layout;
 * its tags decide which category pages list it.
 */
export function ProjectDetailPreview({ page, navigate }: PreviewProps) {
  const project = PROJECTS[0]
  const [shot, setShot] = useState(0)
  const tags = project.tags.map((t) => findPage(t)).filter((p) => p !== undefined)
  const related = PROJECTS.filter(
    (p) => p !== project && p.tags.some((t) => project.tags.includes(t)),
  ).slice(0, 3)
  const portfolio = findPage('portfolio')

  const info = [
    ['Müşteri', project.client],
    ['Yıl', project.year],
    ['Ölçü', project.size],
    ['Malzeme', project.material],
    ['Adet', project.quantity],
  ]

  return (
    <>
      <MiniPageHeader
        dark
        crumbs={[...crumbsFor(page).slice(0, -1), { label: project.title }]}
        title={project.title}
        lead={project.text}
        onCrumb={navigate}
      />

      <MiniSection>
        <div className="grid gap-10 @4xl:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="relative overflow-hidden rounded-3xl">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={shot}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Art
                    index={project.art + shot}
                    icon={project.icon}
                    label={`${project.title} — görsel ${shot + 1}`}
                    className="aspect-[16/10]"
                  />
                </motion.div>
              </AnimatePresence>
              <span className="absolute right-3 bottom-3 rounded-full bg-black/50 px-2.5 py-1 text-xs text-white tabular-nums backdrop-blur">
                {shot + 1} / 5
              </span>
            </div>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Görsel ${i + 1}`}
                  aria-pressed={shot === i}
                  onClick={() => setShot(i)}
                  className={cn(
                    'overflow-hidden rounded-xl ring-2 ring-offset-2 ring-offset-preview-bg transition',
                    shot === i ? 'ring-preview-fg' : 'ring-transparent hover:ring-preview-border',
                  )}
                >
                  <Art index={project.art + i} className="aspect-[4/3]" />
                </button>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-8">
              {story.map((s, i) => (
                <div key={s.title} className="grid gap-2 @3xl:grid-cols-[10rem_1fr]">
                  <p className="font-display text-sm font-semibold text-preview-fg-muted">
                    0{i + 1} · {s.title}
                  </p>
                  <p className="text-[15px] leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="flex h-fit flex-col gap-4 @4xl:sticky @4xl:top-20">
            <div className="rounded-3xl bg-preview-muted p-6">
              <MiniEyebrow>Proje bilgileri</MiniEyebrow>
              <dl className="divide-y divide-preview-border text-sm">
                {info.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-preview-fg-muted">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-3xl border border-preview-border p-6">
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-preview-fg-muted uppercase">
                <Tag className="size-3.5" /> Etiketler
              </p>
              <p className="mt-1 text-xs text-preview-fg-muted">
                Proje bu kategorilerde otomatik görünür.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => navigate(t.id)}
                    className="rounded-full border border-preview-border px-3 py-1.5 text-xs font-medium transition-colors hover:border-preview-fg hover:bg-preview-fg hover:text-white"
                  >
                    {t.title}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-preview-dark p-6 text-white">
              <p className="font-display text-lg font-semibold">
                Benzer bir proje mi planlıyorsunuz?
              </p>
              <MiniButton className="mt-4 w-full" onClick={() => navigate('contact')}>
                Teklif Al <ArrowRight />
              </MiniButton>
              <MiniButton
                variant="outline"
                className="mt-2 w-full border-white/20 bg-white/5 text-white hover:border-white"
              >
                <MessageCircle /> WhatsApp
              </MiniButton>
            </div>
          </aside>
        </div>
      </MiniSection>

      <MiniSection className="bg-preview-muted">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <MiniEyebrow>İlgili projeler</MiniEyebrow>
            <MiniHeading className="text-2xl @3xl:text-3xl">
              Bunlar da ilginizi çekebilir
            </MiniHeading>
          </div>
          {portfolio && (
            <MiniButton variant="outline" onClick={() => navigate(portfolio.id)}>
              <ArrowLeft /> Portfolyoya dön
            </MiniButton>
          )}
        </div>
        <ProjectGallery items={related} navigate={navigate} />
      </MiniSection>
    </>
  )
}
