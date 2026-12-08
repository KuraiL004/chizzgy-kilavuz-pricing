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
    a: 'Teklif formunu doldurabilir ya da +90 212 324 75 75 numaralı hattımızı arayabilirsiniz. Ölçü, adet ve logonuzu göndermeniz yeterli.',
    topic: 'Sipariş',
  },
  {
    q: 'Üretim ne kadar sürer?',
    a: 'Üretim süresi ürüne, adede ve ölçüye göre değişir; kesin teslim tarihini teklifle birlikte bildiririz.',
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
    a: 'Evet. Projeye özel montaj ve sevkiyat hizmeti veriyoruz; montajı yapılan tüm ürünler garantilidir.',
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
            <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-kv-text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Sorularda ara… (ör. kumaş, kargo)"
              className="w-full rounded-full border border-kv-border bg-kv-bg py-3 pr-11 pl-11 text-sm outline-none focus:border-kv-red focus:ring-2 focus:ring-kv-red/60"
            />
            {query && (
              <button
                type="button"
                aria-label="Aramayı temizle"
                onClick={() => setQuery('')}
                className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-full hover:bg-kv-bg-alt"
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
                    ? 'border-kv-red bg-kv-red text-white'
                    : 'border-kv-border text-kv-text-muted hover:border-kv-blue-dark hover:text-kv-text',
                )}
              >
                {t}
              </button>
            ))}
          </div>

          {visible.length ? (
            <Accordion type="single" collapsible className="mt-6">
              {visible.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-kv-border not-last:border-b">
                  <AccordionTrigger className="py-4 font-display text-base text-kv-text hover:no-underline">
                    <span>
                      <span className="mr-2 rounded-full bg-kv-blue-soft px-2 py-0.5 text-[11px] font-medium text-kv-text-muted">
                        {f.topic}
                      </span>
                      {f.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-kv-text-muted">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <p className="mt-6 rounded-2xl border border-dashed border-kv-border p-8 text-center text-sm text-kv-text-muted">
              “{query}” için sonuç bulunamadı.
            </p>
          )}

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl bg-kv-bg-alt p-6 @2xl:flex-row @2xl:items-center">
            <div>
              <p className="font-display text-lg font-semibold">
                Sorunuzun cevabını bulamadınız mı?
              </p>
              <p className="text-sm text-kv-text-muted">Ekibimiz WhatsApp’ta hemen yanıtlasın.</p>
            </div>
            <div className="flex gap-2">
              <MiniButton variant="outline">
                <MessageCircle /> WhatsApp
              </MiniButton>
              <MiniButton onClick={() => navigate('contact')}>Bize yazın</MiniButton>
            </div>
          </div>
        </div>
      </MiniSection>
    </>
  )
}
