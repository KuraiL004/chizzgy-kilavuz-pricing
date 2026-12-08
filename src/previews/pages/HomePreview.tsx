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
import { PHOTOS, PROJECTS, REFERENCES, TESTIMONIAL_CAPTION, TESTIMONIALS } from '../kit/content'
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
    photo: PHOTOS.flagsNissan,
  },
  {
    title: 'Stadyumdan fuara büyük format baskı',
    text: 'Branda, kumaş baskı, tabela ve giydirme uygulamalarında hızlı ve kaliteli üretim.',
    art: 5,
    icon: Printer,
    photo: PHOTOS.operator,
  },
  {
    title: 'Taraftarın renkleri, bizim işimiz',
    text: 'Kulüpler için atkı, tekstil ve taraftar ürünlerinde sezon başına yetişen üretim.',
    art: 6,
    icon: Trophy,
    photo: PHOTOS.printer,
  },
]

const stats = [
  { value: '30+', label: 'Yıllık deneyim' },
  { value: '100+', label: 'Hizmet verilen kurum' },
  { value: '5.000 m²', label: 'Günlük kumaş baskı kapasitesi' },
  { value: '3.000 m²', label: 'Günlük dijital baskı kapasitesi' },
]

const steps = [
  { title: 'Tasarım', text: 'Markanın kurumsal kimliğine uygun tasarımlar.' },
  { title: 'Projelendirme', text: 'Detaylı keşif ve ölçülendirme çalışmaları.' },
  { title: 'Üretim', text: 'Uluslararası kalite standartlarında üretim.' },
  { title: 'Sevkiyat', text: 'Projeye özel montaj ve sevkiyat hizmeti.' },
  { title: 'Satış sonrası', text: 'Montajı yapılan tüm ürünler için garanti.' },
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
      className="relative h-[440px] overflow-hidden bg-kv-navy @3xl:h-[520px]"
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
          <Art index={slide.art} icon={slide.icon} src={slide.photo} className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-kv-navy/90 via-kv-navy/40 to-transparent" />
          {/* Photos are busier than the gradients: darken the text side a little more. */}
          {slide.photo && (
            <div className="absolute inset-0 bg-gradient-to-r from-kv-navy/60 via-kv-navy/20 to-transparent" />
          )}
          <div className="absolute inset-x-0 bottom-0 px-5 pb-16 @3xl:px-12 @3xl:pb-20">
            <div className="mx-auto max-w-6xl">
              <h1 className="max-w-xl font-display text-3xl leading-[1.05] font-semibold text-white @3xl:text-6xl">
                {slide.title}
              </h1>
              <span aria-hidden className="mt-5 block h-1 w-14 rounded-full bg-kv-red" />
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
          className="grid size-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-kv-navy"
        >
          <ChevronLeft className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Sonraki slayt"
          onClick={() => go(1)}
          className="grid size-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-kv-navy"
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
              i === index ? 'w-8 bg-kv-red' : 'w-3 bg-white/40 hover:bg-white/70',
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
      <div className="border-b border-kv-border px-5 py-6 @3xl:px-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 text-sm font-semibold tracking-wide text-kv-text-muted/70">
          <button
            type="button"
            onClick={() => navigate('references')}
            className="text-[11px] font-medium tracking-[0.18em] text-kv-red-dark uppercase hover:text-kv-red"
          >
            Referanslarımız →
          </button>
          {REFERENCES.map((r) => (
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
                  'group flex min-h-32 flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-kv-navy/5',
                  c.featured ? 'border-kv-red bg-kv-bg' : 'border-kv-border bg-kv-bg',
                )}
              >
                <span
                  className={cn(
                    'grid size-10 place-items-center rounded-xl transition-colors group-hover:bg-kv-red group-hover:text-white',
                    c.featured ? 'bg-kv-red text-white' : 'bg-kv-red-soft text-kv-red',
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
      <div className="bg-kv-navy px-5 py-12 text-white @3xl:px-12">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 @3xl:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-kv-blue @3xl:text-5xl">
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
      <MiniSection className="bg-kv-bg-alt">
        <MiniEyebrow>Nasıl çalışıyoruz</MiniEyebrow>
        <MiniHeading>Tasarımdan satış sonrasına 5 adım</MiniHeading>
        <ol className="mt-8 grid gap-4 @2xl:grid-cols-2 @4xl:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl bg-kv-bg p-5">
              <span className="font-display text-sm font-semibold text-kv-text-muted">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-kv-text-muted">{s.text}</p>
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
              {TESTIMONIALS.map((quote, i) => (
                <button
                  key={quote}
                  type="button"
                  onClick={() => setT(i)}
                  aria-label={`${i + 1}. yorumu göster`}
                  className={cn(
                    'rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
                    t === i
                      ? 'border-kv-red bg-kv-red text-white'
                      : 'border-kv-border hover:border-kv-blue-dark',
                  )}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
          </div>
          <div className="relative min-h-52 rounded-3xl bg-kv-bg-alt p-6 @3xl:p-8">
            <Quote className="size-8 text-kv-navy/15" />
            <AnimatePresence mode="wait">
              <motion.figure
                key={t}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <blockquote className="mt-3 text-base leading-relaxed @3xl:text-lg">
                  “{TESTIMONIALS[t]}”
                </blockquote>
                <figcaption className="mt-5 text-sm text-kv-text-muted">
                  {TESTIMONIAL_CAPTION}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>
      </MiniSection>

      {/* CTA */}
      <MiniSection className="pt-0">
        <div className="relative overflow-hidden rounded-3xl bg-kv-navy px-6 py-10 @3xl:px-12 @3xl:py-14">
          <div className="relative max-w-lg">
            <MiniHeading className="text-white">Projeniz için hemen teklif alın</MiniHeading>
            <p className="mt-3 text-sm text-white">
              Ölçü, adet ve teslim tarihini yazın; ekibimiz size dönüş yapsın.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <MiniButton onClick={() => navigate('contact')}>
                Teklif Al <ArrowRight />
              </MiniButton>
              <MiniButton variant="outline" className="border-white bg-white">
                <MessageCircle /> WhatsApp’tan yazın
              </MiniButton>
            </div>
          </div>
        </div>
      </MiniSection>
    </>
  )
}
