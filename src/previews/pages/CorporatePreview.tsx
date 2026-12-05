import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  Factory,
  HeartHandshake,
  Leaf,
  MapPin,
  Ruler,
  ShieldCheck,
  Timer,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Art } from '../kit/art'
import { crumbsFor, findPage } from '../kit/site'
import { MiniButton, MiniEyebrow, MiniHeading, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const HEADERS: Record<string, { title: string; lead: string }> = {
  kurumsal: {
    title: 'Görsel çözümlerde güvenilir rehberiniz',
    lead: 'Bayrak, dijital baskı ve promosyon ürünlerinde tasarımdan montaja kadar tüm süreci tek elden yönetiyoruz.',
  },
  hakkimizda: {
    title: 'Küçük bir atölyeden büyük projelere',
    lead: 'Kurulduğumuz günden bu yana kalite, hız ve doğru renk ilkesiyle çalışıyoruz.',
  },
  'uretim-kapasite': {
    title: 'Kendi tesisimizde, kendi makinelerimizle',
    lead: 'Dijital baskıdan dikişe, kesimden paketlemeye kadar tüm üretim tek çatı altında.',
  },
  sertifikalar: {
    title: 'Belgelerle kanıtlanmış kalite',
    lead: 'Üretimimiz uluslararası kalite, çevre ve malzeme standartlarına uygun olarak denetlenir.',
  },
  'calisma-surecimiz': {
    title: 'Tekliften teslimata şeffaf süreç',
    lead: 'Her adımda ne olacağını ve ne zaman teslim alacağınızı baştan bilirsiniz.',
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

const milestones = [
  { year: '2001', text: 'İlk bayrak atölyesi 4 kişilik bir ekiple açıldı.' },
  { year: '2010', text: 'Büyük format dijital baskı makineleri devreye alındı.' },
  { year: '2018', text: 'İlk stadyum projesi ve kulüp ürünleri bölümü.' },
  { year: '2026', text: '6.000 m² tesis, 80 kişilik ekip ve 1.200+ proje.' },
]

const machines = [
  { name: 'Süblimasyon kumaş baskı', value: 92, unit: '4.000 m²/gün' },
  { name: 'UV / solvent branda baskı', value: 78, unit: '2.500 m²/gün' },
  { name: 'Dikiş ve konfeksiyon', value: 64, unit: '3.000 adet/gün' },
  { name: 'Lazer ve CNC kesim', value: 55, unit: '1.200 parça/gün' },
]

const certificates = [
  { code: 'ISO 9001', title: 'Kalite Yönetim Sistemi', icon: BadgeCheck, year: '2025' },
  { code: 'ISO 14001', title: 'Çevre Yönetim Sistemi', icon: Leaf, year: '2025' },
  { code: 'OEKO-TEX', title: 'Zararlı madde içermeyen tekstil', icon: ShieldCheck, year: '2026' },
  { code: 'TSE', title: 'Türk Bayrağı standardına uygunluk', icon: Ruler, year: '2024' },
]

const process = [
  {
    title: 'Talep & teklif',
    text: 'Ölçü, adet ve kullanım alanını öğrenir; aynı gün teklif veririz.',
    time: '1 gün',
  },
  {
    title: 'Tasarım & prova',
    text: 'Grafik ekibimiz dosyayı hazırlar, dijital prova onayınıza sunulur.',
    time: '1–2 gün',
  },
  {
    title: 'Üretim',
    text: 'Baskı, dikiş ve kalite kontrolü kendi tesisimizde yapılır.',
    time: '2–7 gün',
  },
  {
    title: 'Paketleme & sevkiyat',
    text: 'Ürünler etiketlenir ve takipli kargo ile gönderilir.',
    time: '1–3 gün',
  },
  {
    title: 'Montaj',
    text: 'Gerekli projelerde ekibimiz yerinde kurulum yapar.',
    time: 'Projeye göre',
  },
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
          <Art index={5} className="aspect-[4/3] rounded-3xl" label="Üretim tesisi" />
          <div>
            <MiniEyebrow>Hikâyemiz</MiniEyebrow>
            <MiniHeading>25 yıldır gökyüzünde</MiniHeading>
            <p className="mt-4 text-sm leading-relaxed text-preview-fg-muted">
              {brand} küçük bir bayrak atölyesi olarak başladı. Bugün kulüplere, kurumlara ve
              ajanslara bayrak, dijital baskı ve promosyon ürünlerinde uçtan uca hizmet veriyor.
            </p>
            <ol className="mt-6 flex flex-col gap-3 border-l border-preview-border pl-5">
              {milestones.map((m) => (
                <li key={m.year} className="relative text-sm">
                  <span className="absolute top-1.5 -left-[25px] size-2.5 rounded-full border-2 border-preview-bg bg-preview-fg" />
                  <span className="font-display font-semibold">{m.year}</span>
                  <span className="text-preview-fg-muted"> — {m.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </MiniSection>
      <MiniSection className="bg-preview-muted">
        <MiniEyebrow>Değerlerimiz</MiniEyebrow>
        <MiniHeading>Bizi farklı kılanlar</MiniHeading>
        <div className="mt-8 grid gap-4 @2xl:grid-cols-2 @4xl:grid-cols-4">
          {values.map(({ title, text, icon: Icon }) => (
            <div
              key={title}
              className="group rounded-2xl bg-preview-surface p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <Icon className="size-6" />
              <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-preview-fg-muted">{text}</p>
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
          <MiniEyebrow>Tesis</MiniEyebrow>
          <MiniHeading>6.000 m² kapalı üretim alanı</MiniHeading>
          <p className="mt-4 text-sm leading-relaxed text-preview-fg-muted">
            Makine parkımız sayesinde acil siparişleri 48 saatte, büyük projeleri ise planlanan
            tarihte teslim ediyoruz.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-3">
            {[
              ['18', 'Baskı makinesi'],
              ['80', 'Çalışan'],
              ['5 m', 'Maks. baskı eni'],
              ['7/24', 'Vardiya düzeni'],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-preview-muted p-4">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-2xl font-semibold">{v}</dd>
                <dd className="text-xs text-preview-fg-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-col gap-4 rounded-3xl border border-preview-border p-6">
          <p className="flex items-center gap-2 font-display font-semibold">
            <Factory className="size-5" /> Günlük kapasite kullanımı
          </p>
          {machines.map((m, i) => (
            <div key={m.name}>
              <div className="flex justify-between text-sm">
                <span>{m.name}</span>
                <span className="text-preview-fg-muted">{m.unit}</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-preview-muted">
                <motion.div
                  className="h-full rounded-full bg-preview-dark"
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
        {certificates.map(({ code, title, icon: Icon, year }) => (
          <button
            key={code}
            type="button"
            onClick={() => setOpen(code)}
            className="group flex flex-col rounded-2xl border border-preview-border bg-preview-surface p-5 text-left transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="grid aspect-[3/4] place-items-center rounded-xl bg-preview-muted">
              <Icon className="size-12 text-preview-fg/70" strokeWidth={1.25} />
            </div>
            <p className="mt-4 font-display text-lg font-semibold">{code}</p>
            <p className="text-sm text-preview-fg-muted">{title}</p>
            <span className="mt-3 text-xs font-medium group-hover:underline">
              Belgeyi görüntüle · {year}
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
            className="mt-6 flex items-start gap-5 rounded-3xl bg-preview-dark p-6 text-white"
          >
            <active.icon className="size-10 shrink-0 text-preview-accent" />
            <div className="flex-1">
              <p className="font-display text-xl font-semibold">
                {active.code} — {active.title}
              </p>
              <p className="mt-1 text-sm text-white/60">
                Belge geçerlilik yılı {active.year}. Gerçek sitede PDF olarak büyütülüp
                indirilebilecek.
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
                    ? 'border-preview-dark bg-preview-dark text-white'
                    : 'border-preview-border hover:border-preview-fg/40',
                )}
              >
                <span
                  className={cn(
                    'grid size-9 shrink-0 place-items-center rounded-full font-display text-sm',
                    step === i ? 'bg-preview-accent text-preview-accent-fg' : 'bg-preview-muted',
                  )}
                >
                  0{i + 1}
                </span>
                <span className="flex-1 font-display font-semibold">{s.title}</span>
                <span
                  className={cn('text-xs', step === i ? 'text-white/60' : 'text-preview-fg-muted')}
                >
                  {s.time}
                </span>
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
            className="rounded-3xl bg-preview-muted p-6"
          >
            <Art index={step} className="aspect-[16/9] rounded-2xl" />
            <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-preview-fg-muted uppercase">
              Adım 0{step + 1} · {process[step].time}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold">{process[step].title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-preview-fg-muted">
              {process[step].text}
            </p>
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
            <li key={j.title} className="rounded-2xl border border-preview-border">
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
                  <span className="rounded-full bg-preview-muted px-2.5 py-1">{j.type}</span>
                  <span className="flex items-center gap-1 rounded-full bg-preview-muted px-2.5 py-1">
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
                    <div className="flex flex-wrap items-end justify-between gap-4 border-t border-preview-border p-5">
                      <p className="max-w-lg text-sm leading-relaxed text-preview-fg-muted">
                        Pozisyon tanımı, aranan nitelikler ve yan haklar burada yer alacak.
                        Başvurular özgeçmiş ile birlikte form üzerinden alınır.
                      </p>
                      <MiniButton variant="dark" onClick={() => navigate('contact')}>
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
          className="sticky top-16 z-20 scrollbar-none overflow-x-auto border-b border-preview-border bg-preview-bg/95 px-5 backdrop-blur @3xl:px-12"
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
                      ? 'bg-preview-dark text-white'
                      : 'text-preview-fg-muted hover:bg-preview-muted hover:text-preview-fg',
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
