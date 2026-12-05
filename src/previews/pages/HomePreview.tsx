import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flag,
  MessageCircle,
  Printer,
  Quote,
  Shirt,
  Trophy,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Art } from '../kit/art'
import { PROJECTS, REFERENCES, TESTIMONIALS } from '../kit/content'
import { ProjectGallery } from '../kit/projects'
import { findPage } from '../kit/site'
import { MiniButton, MiniEyebrow, MiniHeading, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const slides = [
  {
    title: 'Bayrağınızı en yükseğe taşıyoruz',
    text: 'Ofis bayrağından dev tribün bayrağına kadar tüm bayrak türlerinde tasarım, üretim ve montaj.',
    art: 0,
    icon: Flag,
  },
  {
    title: 'Stadyumdan fuara büyük format baskı',
    text: 'Branda, kumaş baskı, tabela ve giydirme uygulamalarında hızlı ve kaliteli üretim.',
    art: 2,
    icon: Printer,
  },
  {
    title: 'Taraftarın renkleri, bizim işimiz',
    text: 'Kulüpler için atkı, tekstil ve taraftar ürünlerinde sezon başına yetişen üretim.',
    art: 3,
    icon: Trophy,
  },
]

const stats = [
  { value: '25+', label: 'Yıllık deneyim' },
  { value: '1.200+', label: 'Tamamlanan proje' },
  { value: '48 saat', label: 'Acil üretim süresi' },
  { value: '60.000 m²', label: 'Yıllık baskı kapasitesi' },
]

const steps = [
  { title: 'Teklif', text: 'İhtiyacınızı dinler, aynı gün fiyat veririz.' },
  { title: 'Tasarım onayı', text: 'Dijital prova ile renk ve ölçüyü birlikte onaylarız.' },
  { title: 'Üretim', text: 'Kendi tesisimizde, kalite kontrolüyle üretiriz.' },
  { title: 'Teslim & montaj', text: 'Zamanında teslim eder, gerekirse yerinde montaj yaparız.' },
]

const AUTOPLAY_MS = 5000

function HeroSlider({
  interactive,
  onQuote,
  onPortfolio,
}: {
  interactive: boolean
  onQuote: () => void
  onPortfolio: () => void
}) {
  const [[index, direction], setState] = useState<[number, number]>([0, 1])
  const [paused, setPaused] = useState(false)

  const go = useCallback((delta: number) => {
    setState(([i]) => [(i + delta + slides.length) % slides.length, delta])
  }, [])

  useEffect(() => {
    if (!interactive || paused) return
    const t = window.setTimeout(() => go(1), AUTOPLAY_MS)
    return () => window.clearTimeout(t)
  }, [index, paused, interactive, go])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1)
    else if (info.offset.x > 60) go(-1)
  }

  const slide = slides[index]

  return (
    <div
      className="relative h-[440px] overflow-hidden bg-preview-dark @3xl:h-[520px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={{
            enter: (d: number) => ({ x: `${d * 100}%` }),
            center: { x: 0 },
            exit: (d: number) => ({ x: `${d * -100}%` }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          drag={interactive ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={onDragEnd}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          aria-roledescription="slide"
          aria-label={`${index + 1} / ${slides.length}`}
        >
          <Art index={slide.art} icon={slide.icon} className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-preview-dark/90 via-preview-dark/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 px-5 pb-16 @3xl:px-12 @3xl:pb-20">
            <div className="mx-auto max-w-6xl">
              <h1 className="max-w-xl font-display text-3xl leading-[1.05] font-semibold text-white @3xl:text-6xl">
                {slide.title}
              </h1>
              <p className="mt-4 max-w-md text-sm text-white/75 @3xl:text-base">{slide.text}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <MiniButton onClick={onQuote}>
                  Teklif Al <ArrowRight />
                </MiniButton>
                <MiniButton
                  variant="outline"
                  onClick={onPortfolio}
                  className="border-white/30 bg-white/10 text-white backdrop-blur hover:border-white"
                >
                  Portfolyoyu incele
                </MiniButton>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute right-5 bottom-5 z-10 flex items-center gap-2 @3xl:right-12">
        <button
          type="button"
          aria-label="Önceki slayt"
          onClick={() => go(-1)}
          className="grid size-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-preview-dark"
        >
          <ChevronLeft className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Sonraki slayt"
          onClick={() => go(1)}
          className="grid size-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-preview-dark"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="absolute bottom-7 left-5 z-10 flex gap-2 @3xl:left-12">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-label={`${i + 1}. slayta git`}
            aria-current={i === index}
            onClick={() => setState([i, i > index ? 1 : -1])}
            className={cn(
              'h-1.5 rounded-full transition-all duration-300',
              i === index ? 'w-8 bg-preview-accent' : 'w-3 bg-white/40 hover:bg-white/70',
            )}
          />
        ))}
      </div>
    </div>
  )
}

const CATEGORY_ICONS = [Flag, Flag, Trophy, Shirt, Printer]

export function HomePreview({ navigate, interactive }: PreviewProps) {
  const [t, setT] = useState(0)
  const portfolio = findPage('portfolio')
  const categories = (portfolio?.children ?? []).filter((c) => !c.template)

  return (
    <>
      <HeroSlider
        interactive={interactive}
        onQuote={() => navigate('contact')}
        onPortfolio={() => navigate('portfolio')}
      />

      {/* References strip */}
      <div className="border-b border-preview-border px-5 py-6 @3xl:px-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 text-sm font-semibold tracking-wide text-preview-fg-muted/70">
          <button
            type="button"
            onClick={() => navigate('references')}
            className="text-[11px] font-medium tracking-[0.18em] uppercase hover:text-preview-fg"
          >
            Referanslarımız →
          </button>
          {REFERENCES.slice(0, 5).map((r) => (
            <span key={r.name} className="font-display">
              {r.name}
            </span>
          ))}
        </div>
      </div>

      {/* Product groups (from the sitemap) */}
      <MiniSection>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <MiniEyebrow>Ürün grupları</MiniEyebrow>
            <MiniHeading>İhtiyacınız olan her şey tek çatı altında</MiniHeading>
          </div>
          <MiniButton variant="outline" onClick={() => navigate('portfolio')}>
            Tüm kategoriler <ArrowRight />
          </MiniButton>
        </div>
        <div className="grid grid-cols-2 gap-3 @3xl:grid-cols-4">
          {categories.map((c, i) => {
            const Icon = CATEGORY_ICONS[i % CATEGORY_ICONS.length]
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => navigate(c.id)}
                className={cn(
                  'group flex min-h-32 flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-preview-fg/5',
                  c.featured
                    ? 'border-preview-dark bg-preview-dark text-white'
                    : 'border-preview-border bg-preview-surface',
                )}
              >
                <span
                  className={cn(
                    'grid size-10 place-items-center rounded-xl transition-colors group-hover:bg-preview-accent group-hover:text-preview-accent-fg',
                    c.featured ? 'bg-white/10' : 'bg-preview-muted',
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span className="mt-4 flex items-end justify-between gap-2">
                  <span className="font-display text-sm leading-snug font-semibold @3xl:text-base">
                    {c.title}
                  </span>
                  <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            )
          })}
        </div>
      </MiniSection>

      {/* Stats */}
      <div className="bg-preview-dark px-5 py-12 text-white @3xl:px-12">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 @3xl:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-preview-accent @3xl:text-5xl">
                {s.value}
              </dd>
              <dd className="mt-1 text-sm text-white/60">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Featured projects */}
      <MiniSection>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <MiniEyebrow>Seçili projeler</MiniEyebrow>
            <MiniHeading>Son dönemde imza attığımız işler</MiniHeading>
          </div>
          <MiniButton variant="outline" onClick={() => navigate('portfolio')}>
            Tüm projeler <ArrowRight />
          </MiniButton>
        </div>
        <ProjectGallery items={PROJECTS.slice(0, 3)} navigate={navigate} />
      </MiniSection>

      {/* Process */}
      <MiniSection className="bg-preview-muted">
        <MiniEyebrow>Nasıl çalışıyoruz</MiniEyebrow>
        <MiniHeading>Tekliften teslimata 4 adım</MiniHeading>
        <ol className="mt-8 grid gap-4 @2xl:grid-cols-2 @4xl:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl bg-preview-surface p-5">
              <span className="font-display text-sm font-semibold text-preview-fg-muted">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-preview-fg-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </MiniSection>

      {/* Testimonials */}
      <MiniSection>
        <div className="grid items-center gap-8 @3xl:grid-cols-[1fr_1.3fr]">
          <div>
            <MiniEyebrow>Müşteri yorumları</MiniEyebrow>
            <MiniHeading>Bizimle çalışanlar ne diyor?</MiniHeading>
            <div className="mt-6 flex gap-2">
              {TESTIMONIALS.map((tm, i) => (
                <button
                  key={tm.name}
                  type="button"
                  onClick={() => setT(i)}
                  aria-label={`${i + 1}. yorumu göster`}
                  className={cn(
                    'rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
                    t === i
                      ? 'border-preview-fg bg-preview-fg text-white'
                      : 'border-preview-border hover:border-preview-fg',
                  )}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
          </div>
          <div className="relative min-h-52 rounded-3xl bg-preview-muted p-6 @3xl:p-8">
            <Quote className="size-8 text-preview-fg/15" />
            <AnimatePresence mode="wait">
              <motion.figure
                key={t}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <blockquote className="mt-3 text-base leading-relaxed @3xl:text-lg">
                  “{TESTIMONIALS[t].quote}”
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold">{TESTIMONIALS[t].name}</span>
                  <span className="text-preview-fg-muted"> · {TESTIMONIALS[t].role}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>
      </MiniSection>

      {/* CTA */}
      <MiniSection className="pt-0">
        <div className="relative overflow-hidden rounded-3xl bg-preview-accent px-6 py-10 @3xl:px-12 @3xl:py-14">
          <div className="relative max-w-lg">
            <MiniHeading className="text-preview-accent-fg">
              Projeniz için hemen teklif alın
            </MiniHeading>
            <p className="mt-3 text-sm text-preview-accent-fg/75">
              Ölçü, adet ve teslim tarihini yazın; aynı iş günü içinde size dönelim.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <MiniButton variant="dark" onClick={() => navigate('contact')}>
                Teklif Al <ArrowRight />
              </MiniButton>
              <MiniButton variant="outline" className="border-preview-accent-fg/20 bg-white/40">
                <MessageCircle /> WhatsApp’tan yazın
              </MiniButton>
            </div>
          </div>
        </div>
      </MiniSection>
    </>
  )
}
