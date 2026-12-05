import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import {
  ArrowRight,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Compass,
  Quote,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Art } from '../kit/art'
import { MiniButton, MiniEyebrow, MiniHeading, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const slides = [
  {
    title: 'Your guide to confident growth',
    text: 'Strategiyadan icraya qədər — biznesinizi növbəti mərhələyə birlikdə aparırıq.',
    art: 0,
    icon: Compass,
  },
  {
    title: 'Clear plans. Measurable results.',
    text: 'Hər qərarı rəqəmlərlə əsaslandırır, nəticəni şəffaf hesabatlarla göstəririk.',
    art: 2,
    icon: BarChart3,
  },
  {
    title: 'A team that stays with you',
    text: '10 ildən artıq təcrübəyə malik komandamız hər addımda yanınızdadır.',
    art: 3,
    icon: Users,
  },
]

const services = [
  {
    title: 'Business Consulting',
    text: 'Bazar analizi, strategiya və inkişaf planı.',
    icon: Compass,
  },
  {
    title: 'Financial Advisory',
    text: 'Büdcə planlaması, xərclərin optimallaşdırılması.',
    icon: BarChart3,
  },
  {
    title: 'Risk & Compliance',
    text: 'Qanunvericiliyə uyğunluq və risklərin idarəsi.',
    icon: ShieldCheck,
  },
]

const stats = [
  { value: '12+', label: 'Years of experience' },
  { value: '240', label: 'Projects delivered' },
  { value: '98%', label: 'Client satisfaction' },
  { value: '35', label: 'Experts on the team' },
]

const testimonials = [
  {
    quote:
      'Kılavuz komandası ilə işləmək prosesi çox asanlaşdırdı. Plan aydın idi, nəticə isə gözləntimizdən yüksək oldu.',
    name: 'Leyla Məmmədova',
    role: 'CEO, Nova Retail',
  },
  {
    quote:
      'Maliyyə strukturumuzu yenidən qurduq və cəmi altı ayda xərclərimizi 18% azaltdıq. Tövsiyə edirəm.',
    name: 'Rəşad Əliyev',
    role: 'CFO, Atlas Logistics',
  },
]

const AUTOPLAY_MS = 5000

function HeroSlider({ interactive, onCta }: { interactive: boolean; onCta: () => void }) {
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
          aria-label={`${index + 1} of ${slides.length}`}
        >
          <Art index={slide.art} icon={slide.icon} className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-preview-dark/90 via-preview-dark/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 px-5 pb-16 @3xl:px-12 @3xl:pb-20">
            <div className="mx-auto max-w-5xl">
              <h1 className="max-w-xl font-display text-3xl leading-[1.05] font-semibold text-white @3xl:text-6xl">
                {slide.title}
              </h1>
              <p className="mt-4 max-w-md text-sm text-white/75 @3xl:text-base">{slide.text}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <MiniButton onClick={onCta}>
                  Get a consultation <ArrowRight />
                </MiniButton>
                <MiniButton
                  variant="outline"
                  className="border-white/30 bg-white/10 text-white backdrop-blur hover:border-white"
                >
                  Learn more
                </MiniButton>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute right-5 bottom-5 z-10 flex items-center gap-2 @3xl:right-12">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => go(-1)}
          className="grid size-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-preview-dark"
        >
          <ChevronLeft className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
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
            aria-label={`Go to slide ${i + 1}`}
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

export function HomePreview({ navigate, interactive }: PreviewProps) {
  const [t, setT] = useState(0)

  return (
    <>
      <HeroSlider interactive={interactive} onCta={() => navigate('contact')} />

      {/* Logos */}
      <div className="border-b border-preview-border px-5 py-6 @3xl:px-12">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-3 text-sm font-semibold tracking-wide text-preview-fg-muted/70">
          <span className="text-[11px] font-medium tracking-[0.18em] uppercase">Trusted by</span>
          {['NOVA', 'ATLAS', 'Qala Group', 'Mərkəz', 'BRIDGE'].map((n) => (
            <span key={n} className="font-display">
              {n}
            </span>
          ))}
        </div>
      </div>

      {/* Services */}
      <MiniSection>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <MiniEyebrow>What we do</MiniEyebrow>
            <MiniHeading>Services built around your goals</MiniHeading>
          </div>
          <MiniButton variant="outline" onClick={() => navigate('services')}>
            All services <ArrowRight />
          </MiniButton>
        </div>
        <div className="grid gap-4 @2xl:grid-cols-3">
          {services.map(({ title, text, icon: Icon }, i) => (
            <button
              key={title}
              type="button"
              onClick={() => navigate('service-detail')}
              className="group flex flex-col rounded-2xl border border-preview-border bg-preview-surface p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-preview-fg/20 hover:shadow-xl hover:shadow-preview-fg/5"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-preview-muted transition-colors group-hover:bg-preview-accent">
                <Icon className="size-5" />
              </span>
              <span className="mt-5 font-display text-lg font-semibold">{title}</span>
              <span className="mt-1.5 text-sm leading-relaxed text-preview-fg-muted">{text}</span>
              <span className="mt-5 flex items-center gap-1 text-sm font-medium">
                Learn more
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="sr-only">({i + 1})</span>
            </button>
          ))}
        </div>
      </MiniSection>

      {/* Stats */}
      <div className="bg-preview-dark px-5 py-12 text-white @3xl:px-12">
        <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-8 @3xl:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-4xl font-semibold text-preview-accent @3xl:text-5xl">
                {s.value}
              </dd>
              <dd className="mt-1 text-sm text-white/60">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Testimonials */}
      <MiniSection>
        <div className="grid items-center gap-8 @3xl:grid-cols-[1fr_1.3fr]">
          <div>
            <MiniEyebrow>Testimonials</MiniEyebrow>
            <MiniHeading>What our clients say</MiniHeading>
            <div className="mt-6 flex gap-2">
              {testimonials.map((tm, i) => (
                <button
                  key={tm.name}
                  type="button"
                  onClick={() => setT(i)}
                  aria-label={`Show testimonial ${i + 1}`}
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
                  “{testimonials[t].quote}”
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold">{testimonials[t].name}</span>
                  <span className="text-preview-fg-muted"> · {testimonials[t].role}</span>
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
            <MiniHeading className="text-preview-accent-fg">Let’s plan your next step</MiniHeading>
            <p className="mt-3 text-sm text-preview-accent-fg/75">
              Pulsuz ilkin görüş təyin edin — 30 dəqiqədə vəziyyətinizi birlikdə qiymətləndirək.
            </p>
            <MiniButton variant="dark" className="mt-6" onClick={() => navigate('contact')}>
              Book a free call <ArrowRight />
            </MiniButton>
          </div>
        </div>
      </MiniSection>
    </>
  )
}
