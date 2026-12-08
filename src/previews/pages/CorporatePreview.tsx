import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  Factory,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Timer,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Art } from '../kit/art'
import { PHOTOS } from '../kit/content'
import { crumbsFor, findPage } from '../kit/site'
import { MiniButton, MiniEyebrow, MiniHeading, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const HEADERS: Record<string, { title: string; lead: string }> = {
  kurumsal: {
    title: 'Görsel çözümlerde güvenilir rehberiniz',
    lead: 'Bayrak, dijital baskı ve promosyon ürünlerinde tasarımdan montaja kadar tüm süreci tek elden yönetiyoruz.',
  },
  hakkimizda: {
    title: '1995’ten bu yana görsel çözümler',
    lead: 'Üretim ve iç/dış mekân reklam alanında 30 yılı aşkın deneyim; İstanbul, Bakü ve Kopenhag’da.',
  },
  'uretim-kapasite': {
    title: 'Günde 5.000 m² kumaş, 3.000 m² dijital baskı',
    lead: 'Kumaş baskı ve solvent / UV dijital baskıda yüksek günlük üretim kapasitesi.',
  },
  sertifikalar: {
    title: 'Belgelerle kanıtlanmış kalite',
    lead: 'ISO 9001 uluslararası kalite sistem standardına uygun işletme (Meyer, TÜRKAK onaylı).',
  },
  'calisma-surecimiz': {
    title: 'Tasarımdan satış sonrasına 5 adım',
    lead: 'Her adımda ne olacağını baştan bilirsiniz.',
  },
  kariyer: {
    title: 'Ekibimize katılın',
    lead: 'Üretimden tasarıma, büyüyen ekibimizde yeni yol arkadaşları arıyoruz.',
  },
}

const values = [
  { title: 'Doğru renk', text: 'Kurumsal renkleri her baskıda aynı tonla üretiriz.', icon: Award },
  {
    title: 'Zamanında teslim',
    text: 'Maç, fuar ya da tören; tarih bizim için kesindir.',
    icon: Timer,
  },
  {
    title: 'Dayanıklılık',
    text: 'UV ve hava koşullarına dayanıklı malzemeler kullanırız.',
    icon: ShieldCheck,
  },
  {
    title: 'Çözüm ortaklığı',
    text: 'Projenin başından montajına kadar yanınızdayız.',
    icon: HeartHandshake,
  },
]

/** Only 1995 is a known year; the later steps are shown in order, without years. */
const milestones = [
  { year: '1995', text: 'Üretim ve iç/dış mekân reklam alanında faaliyete başladı.' },
  {
    year: '',
    text: 'Fiberglass bayrak direkleri, kaliteli üreticilerden ithal edilerek Kılavuz markasıyla sunulmaya başlandı.',
  },
  { year: '', text: 'İlk yurt dışı yatırım: Bakü’de makine parkuru kuruldu.' },
  { year: '', text: 'Danimarka’da Kopenhag şubesi açıldı.' },
  { year: '', text: 'ISO 9001 kalite sistem standardı (Meyer, TÜRKAK onaylı).' },
]

/** Daily capacity from kilavuzgorsel.com.tr; bars are relative to the larger one. */
const machines = [
  { name: 'Kumaş baskı', value: 100, unit: '5.000 m²/gün' },
  { name: 'Dijital baskı (solvent, UV)', value: 60, unit: '3.000 m²/gün' },
]

const certificates = [
  {
    code: 'ISO 9001',
    title: 'Uluslararası kalite sistem standardı',
    icon: BadgeCheck,
    issuer: 'Meyer · TÜRKAK onaylı',
  },
]

const process = [
  { title: 'Tasarım', text: 'Markanın kurumsal kimliğine uygun tasarımlar.' },
  { title: 'Projelendirme', text: 'Detaylı keşif ve ölçülendirme çalışmaları.' },
  { title: 'Üretim', text: 'Uluslararası kalite standartlarında üretim.' },
  { title: 'Sevkiyat', text: 'Projeye özel montaj ve sevkiyat hizmeti.' },
  { title: 'Satış sonrası', text: 'Montajı yapılan tüm ürünler için garanti.' },
]

const jobs = [
  { title: 'Grafik Tasarımcı', type: 'Tam zamanlı', place: 'Merkez ofis' },
  { title: 'Dijital Baskı Operatörü', type: 'Tam zamanlı', place: 'Üretim tesisi' },
  { title: 'Satış Temsilcisi (Kurumsal)', type: 'Tam zamanlı', place: 'Merkez ofis' },
]

function About({ brand }: { brand: string }) {
  return (
    <>
      <MiniSection>
        <div className="grid items-center gap-8 @3xl:grid-cols-2">
          <Art
            index={5}
            src={PHOTOS.operator}
            className="aspect-[4/3] rounded-3xl"
            label="Üretim tesisi"
          />
          <div>
            <MiniEyebrow>Hikâyemiz</MiniEyebrow>
            <MiniHeading>1995’ten bu yana gökyüzünde</MiniHeading>
            <p className="mt-4 text-sm leading-relaxed text-kv-text-muted">
              {brand} 1995’te üretim ve iç/dış mekân reklam alanında faaliyete başladı. Bugün
              bayrak, reklam, promosyon ve organizasyon alanlarında Türkiye genelinde 100’ü aşkın
              kuruma hizmet veriyor.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-kv-text-muted">
              Türkiye Milli Takımı’nın çözüm ortağı ve destekçisi; Vodafone, Shell ve Nissan gibi
              global markaların resmi tedarikçisi ve çözüm ortağıdır.
            </p>
            <ol className="mt-6 flex flex-col gap-3 border-l border-kv-border pl-5">
              {milestones.map((m) => (
                <li key={m.text} className="relative text-sm">
                  <span className="absolute top-1.5 -left-[25px] size-2.5 rounded-full border-2 border-kv-bg bg-kv-red" />
                  {m.year && <span className="font-display font-semibold">{m.year} — </span>}
                  <span className="text-kv-text-muted">{m.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </MiniSection>
      <MiniSection className="bg-kv-bg-alt">
        <MiniEyebrow>Değerlerimiz</MiniEyebrow>
        <MiniHeading>Bizi farklı kılanlar</MiniHeading>
        <div className="mt-8 grid gap-4 @2xl:grid-cols-2 @4xl:grid-cols-4">
          {values.map(({ title, text, icon: Icon }) => (
            <div
              key={title}
              className="group rounded-2xl bg-kv-bg p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <Icon className="size-6" />
              <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-kv-text-muted">{text}</p>
            </div>
          ))}
        </div>
      </MiniSection>
    </>
  )
}

function Production({ interactive }: { interactive: boolean }) {
  return (
    <MiniSection>
      <div className="grid gap-10 @4xl:grid-cols-[1fr_1.2fr]">
        <div>
          <MiniEyebrow>Üretim</MiniEyebrow>
          <MiniHeading>İç mekân ve dış cephe baskıda yüksek kapasite</MiniHeading>
          <p className="mt-4 text-sm leading-relaxed text-kv-text-muted">
            Kumaş baskı ve solvent / UV dijital baskı uygulamaları. İlk yurt dışı makine parkuru
            Bakü’de kuruldu.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-3">
            {[
              ['5.000 m²', 'Günlük kumaş baskı'],
              ['3.000 m²', 'Günlük dijital baskı'],
              ['Solvent · UV', 'Dijital baskı'],
              ['3 ülke', 'Türkiye, Azerbaycan, Danimarka'],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-kv-blue-soft p-4">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-2xl font-semibold">{v}</dd>
                <dd className="text-xs text-kv-text-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-col gap-4 rounded-3xl border border-kv-border p-6">
          <p className="flex items-center gap-2 font-display font-semibold">
            <Factory className="size-5" /> Günlük üretim kapasitesi
          </p>
          {machines.map((m, i) => (
            <div key={m.name}>
              <div className="flex justify-between text-sm">
                <span>{m.name}</span>
                <span className="text-kv-text-muted">{m.unit}</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-kv-blue-soft">
                <motion.div
                  className="h-full rounded-full bg-kv-red"
                  initial={{ width: interactive ? 0 : `${m.value}%` }}
                  animate={{ width: `${m.value}%` }}
                  transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </MiniSection>
  )
}

function Certificates() {
  const [open, setOpen] = useState<string | null>(null)
  const active = certificates.find((c) => c.code === open)
  return (
    <MiniSection>
      <div className="grid gap-4 @2xl:grid-cols-2 @4xl:grid-cols-4">
        {certificates.map(({ code, title, icon: Icon, issuer }) => (
          <button
            key={code}
            type="button"
            onClick={() => setOpen(code)}
            className="group flex flex-col rounded-2xl border border-kv-border bg-kv-bg p-5 text-left transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="grid aspect-[3/4] place-items-center rounded-xl bg-kv-blue-soft">
              <Icon className="size-12 text-kv-text/70" strokeWidth={1.25} />
            </div>
            <p className="mt-4 font-display text-lg font-semibold">{code}</p>
            <p className="text-sm text-kv-text-muted">{title}</p>
            <span className="mt-3 text-xs font-medium group-hover:underline">
              Belgeyi görüntüle · {issuer}
            </span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="mt-6 flex items-start gap-5 rounded-3xl border border-kv-border bg-kv-bg p-6"
          >
            <active.icon className="size-10 shrink-0 text-kv-red" />
            <div className="flex-1">
              <p className="font-display text-xl font-semibold">
                {active.code} — {active.title}
              </p>
              <p className="mt-1 text-sm text-kv-text-muted">
                {active.issuer}. Gerçek sitede belge PDF olarak büyütülüp indirilebilecek.
              </p>
            </div>
            <button type="button" aria-label="Kapat" onClick={() => setOpen(null)}>
              <X className="size-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </MiniSection>
  )
}

function Process() {
  const [step, setStep] = useState(0)
  return (
    <MiniSection>
      <div className="grid gap-8 @4xl:grid-cols-[1fr_1.3fr]">
        <ol className="flex flex-col gap-2">
          {process.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => setStep(i)}
                aria-pressed={step === i}
                className={cn(
                  'flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors',
                  step === i
                    ? 'border-kv-red bg-kv-red text-white'
                    : 'border-kv-border hover:border-kv-blue-dark/40',
                )}
              >
                <span
                  className={cn(
                    'grid size-9 shrink-0 place-items-center rounded-full font-display text-sm',
                    step === i ? 'bg-kv-red text-white' : 'bg-kv-blue-soft',
                  )}
                >
                  0{i + 1}
                </span>
                <span className="flex-1 font-display font-semibold">{s.title}</span>
              </button>
            </li>
          ))}
        </ol>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl bg-kv-bg-alt p-6"
          >
            <Art
              index={step}
              src={process[step].title === 'Üretim' ? PHOTOS.printer : undefined}
              className="aspect-[16/9] rounded-2xl"
            />
            <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-kv-red-dark uppercase">
              Adım 0{step + 1}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold">{process[step].title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-kv-text-muted">{process[step].text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </MiniSection>
  )
}

function Careers({ navigate }: { navigate: (id: string) => void }) {
  const [open, setOpen] = useState<string | null>(jobs[0].title)
  return (
    <MiniSection>
      <MiniEyebrow>Açık pozisyonlar</MiniEyebrow>
      <ul className="mt-4 flex flex-col gap-3">
        {jobs.map((j) => {
          const isOpen = open === j.title
          return (
            <li key={j.title} className="rounded-2xl border border-kv-border">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : j.title)}
                className="flex w-full flex-wrap items-center justify-between gap-3 p-5 text-left"
              >
                <span className="flex items-center gap-3">
                  <Briefcase className="size-5" />
                  <span className="font-display text-lg font-semibold">{j.title}</span>
                </span>
                <span className="flex gap-2 text-xs">
                  <span className="rounded-full bg-kv-blue-soft px-2.5 py-1">{j.type}</span>
                  <span className="flex items-center gap-1 rounded-full bg-kv-blue-soft px-2.5 py-1">
                    <MapPin className="size-3" /> {j.place}
                  </span>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-wrap items-end justify-between gap-4 border-t border-kv-border p-5">
                      <p className="max-w-lg text-sm leading-relaxed text-kv-text-muted">
                        Pozisyon tanımı, aranan nitelikler ve yan haklar burada yer alacak.
                        Başvurular özgeçmiş ile birlikte form üzerinden alınır.
                      </p>
                      <MiniButton onClick={() => navigate('contact')}>
                        Başvur <ArrowRight />
                      </MiniButton>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
    </MiniSection>
  )
}

/**
 * Kurumsal and its sub-pages share one template: a header, a sub-menu of
 * sibling pages, and a body chosen by page id.
 */
export function CorporatePreview({ page, navigate, brand, interactive }: PreviewProps) {
  const section = findPage('corporate')
  const subPages = section?.children ?? []
  const header = HEADERS[page.id] ?? { title: page.title, lead: page.description }
  const activeSub = page.id === section?.id ? subPages[0]?.id : page.id

  const body: Record<string, ReactNode> = {
    'uretim-kapasite': <Production interactive={interactive} />,
    sertifikalar: <Certificates />,
    'calisma-surecimiz': <Process />,
    kariyer: <Careers navigate={navigate} />,
  }

  return (
    <>
      <MiniPageHeader
        crumbs={crumbsFor(page)}
        title={header.title}
        lead={header.lead}
        onCrumb={navigate}
      />
      {subPages.length > 0 && (
        <nav
          aria-label={`${section?.title} alt menüsü`}
          className="sticky top-16 z-20 scrollbar-none overflow-x-auto border-b border-kv-border bg-kv-bg/95 px-5 backdrop-blur @3xl:px-12"
        >
          <ul className="mx-auto flex max-w-6xl gap-1 py-2">
            {subPages.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => navigate(s.id)}
                  aria-current={activeSub === s.id ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-sm whitespace-nowrap transition-colors',
                    activeSub === s.id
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
      {body[page.id] ?? <About brand={brand} />}
    </>
  )
}
