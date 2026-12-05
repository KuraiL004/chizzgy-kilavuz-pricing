import { useState } from 'react'
import { MessageCircle, Search, X } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { cn } from '@/lib/utils'
import { crumbsFor } from '../kit/site'
import { MiniButton, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const topics = ['Tümü', 'Sipariş', 'Üretim', 'Teslimat', 'Ödeme'] as const

const faqs: { q: string; a: string; topic: (typeof topics)[number] }[] = [
  {
    q: 'Minimum sipariş adedi var mı?',
    a: 'Hayır, tek adet bayrak da üretiyoruz. Adet arttıkça birim fiyat düşer.',
    topic: 'Sipariş',
  },
  {
    q: 'Nasıl teklif alabilirim?',
    a: 'Teklif formunu doldurabilir ya da WhatsApp hattımıza ölçü, adet ve logonuzu gönderebilirsiniz. Aynı iş günü içinde dönüş yapıyoruz.',
    topic: 'Sipariş',
  },
  {
    q: 'Üretim ne kadar sürer?',
    a: 'Standart siparişler 2–7 iş gününde hazırlanır. Acil işler için 48 saatlik ekspres üretim seçeneğimiz vardır.',
    topic: 'Üretim',
  },
  {
    q: 'Hangi kumaşları kullanıyorsunuz?',
    a: 'Kullanım alanına göre raşel, saten, polyester ve mesh kumaş kullanıyoruz. Dış mekân ürünleri UV dayanımlıdır.',
    topic: 'Üretim',
  },
  {
    q: 'Renkler logomla birebir aynı olur mu?',
    a: 'Üretim öncesi dijital prova gönderiyoruz; Pantone kodlarınıza göre renk kalibrasyonu yapılır.',
    topic: 'Üretim',
  },
  {
    q: 'Şehir dışına gönderim yapıyor musunuz?',
    a: 'Evet, tüm siparişler takipli kargo ile gönderilir. Büyük projelerde kendi aracımızla teslim ve montaj yapıyoruz.',
    topic: 'Teslimat',
  },
  {
    q: 'Direk montajı yapıyor musunuz?',
    a: 'Fiberglass ve çelik direklerin zemin etüdü, temel ve montajını ekibimiz yerinde yapar.',
    topic: 'Teslimat',
  },
  {
    q: 'Hangi ödeme yöntemleri geçerli?',
    a: 'Havale/EFT, kredi kartı ve kurumsal müşteriler için vadeli ödeme seçenekleri sunuyoruz.',
    topic: 'Ödeme',
  },
]

const normalize = (s: string) => s.toLocaleLowerCase('tr-TR')

export function FaqPreview({ page, navigate }: PreviewProps) {
  const [topic, setTopic] = useState<(typeof topics)[number]>('Tümü')
  const [query, setQuery] = useState('')
  const q = normalize(query.trim())
  const visible = faqs.filter(
    (f) =>
      (topic === 'Tümü' || f.topic === topic) &&
      (!q || normalize(f.q).includes(q) || normalize(f.a).includes(q)),
  )

  return (
    <>
      <MiniPageHeader
        crumbs={crumbsFor(page)}
        title="Sıkça Sorulan Sorular"
        lead="Sipariş, üretim, teslimat ve ödeme hakkında merak ettikleriniz."
        onCrumb={navigate}
      />
      <MiniSection>
        <div className="mx-auto max-w-3xl">
          <label className="relative block">
            <span className="sr-only">Sorularda ara</span>
            <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-preview-fg-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Sorularda ara… (ör. kumaş, kargo)"
              className="w-full rounded-full border border-preview-border bg-preview-surface py-3 pr-11 pl-11 text-sm outline-none focus:border-preview-fg focus:ring-2 focus:ring-preview-accent/60"
            />
            {query && (
              <button
                type="button"
                aria-label="Aramayı temizle"
                onClick={() => setQuery('')}
                className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-full hover:bg-preview-muted"
              >
                <X className="size-4" />
              </button>
            )}
          </label>

          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Konuya göre filtrele">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={topic === t}
                onClick={() => setTopic(t)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  topic === t
                    ? 'border-preview-fg bg-preview-fg text-white'
                    : 'border-preview-border text-preview-fg-muted hover:border-preview-fg hover:text-preview-fg',
                )}
              >
                {t}
              </button>
            ))}
          </div>

          {visible.length ? (
            <Accordion type="single" collapsible className="mt-6">
              {visible.map((f) => (
                <AccordionItem
                  key={f.q}
                  value={f.q}
                  className="border-preview-border not-last:border-b"
                >
                  <AccordionTrigger className="py-4 font-display text-base text-preview-fg hover:no-underline">
                    <span>
                      <span className="mr-2 rounded-full bg-preview-muted px-2 py-0.5 text-[11px] font-medium text-preview-fg-muted">
                        {f.topic}
                      </span>
                      {f.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-preview-fg-muted">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <p className="mt-6 rounded-2xl border border-dashed border-preview-border p-8 text-center text-sm text-preview-fg-muted">
              “{query}” için sonuç bulunamadı.
            </p>
          )}

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl bg-preview-muted p-6 @2xl:flex-row @2xl:items-center">
            <div>
              <p className="font-display text-lg font-semibold">
                Sorunuzun cevabını bulamadınız mı?
              </p>
              <p className="text-sm text-preview-fg-muted">
                Ekibimiz WhatsApp’ta hemen yanıtlasın.
              </p>
            </div>
            <div className="flex gap-2">
              <MiniButton variant="outline">
                <MessageCircle /> WhatsApp
              </MiniButton>
              <MiniButton variant="dark" onClick={() => navigate('contact')}>
                Bize yazın
              </MiniButton>
            </div>
          </div>
        </div>
      </MiniSection>
    </>
  )
}
