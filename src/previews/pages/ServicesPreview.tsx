import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Compass,
  Headphones,
  LineChart,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { cn } from '@/lib/utils'
import { MiniButton, MiniEyebrow, MiniHeading, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

type Category = 'Consulting' | 'Finance' | 'Training'

const categories: ('All' | Category)[] = ['All', 'Consulting', 'Finance', 'Training']

const services: { title: string; text: string; category: Category; icon: LucideIcon }[] = [
  {
    title: 'Business Strategy',
    text: 'Bazarın təhlili və 3 illik inkişaf strategiyasının hazırlanması.',
    category: 'Consulting',
    icon: Compass,
  },
  {
    title: 'Market Research',
    text: 'Rəqiblər, qiymətlər və müştəri davranışı üzrə dərin araşdırma.',
    category: 'Consulting',
    icon: LineChart,
  },
  {
    title: 'Financial Planning',
    text: 'Büdcə, pul axını və investisiya planlarının qurulması.',
    category: 'Finance',
    icon: BarChart3,
  },
  {
    title: 'Risk & Compliance',
    text: 'Daxili nəzarət sistemləri və qanunvericiliyə uyğunluq auditi.',
    category: 'Finance',
    icon: ShieldCheck,
  },
  {
    title: 'Leadership Training',
    text: 'Rəhbər heyət üçün praktik təlimlər və mentorluq proqramları.',
    category: 'Training',
    icon: BookOpen,
  },
  {
    title: 'Ongoing Advisory',
    text: 'Aylıq görüşlər və istənilən vaxt əlçatan məsləhətçi dəstəyi.',
    category: 'Training',
    icon: Headphones,
  },
]

const steps = [
  { title: 'Discover', text: 'Ehtiyaclarınızı dinləyir, mövcud vəziyyəti öyrənirik.' },
  { title: 'Plan', text: 'Konkret hədəflər və addımlarla fəaliyyət planı qururuq.' },
  { title: 'Execute', text: 'Planı komandanızla birlikdə həyata keçiririk.' },
  { title: 'Measure', text: 'Nəticələri ölçür, lazım olduqda düzəlişlər edirik.' },
]

const faqs = [
  {
    q: 'How long does a typical project take?',
    a: 'Layihənin həcmindən asılı olaraq 4 həftədən 6 aya qədər. İlk görüşdən sonra dəqiq təqvim təqdim edirik.',
  },
  {
    q: 'Do you work with small businesses?',
    a: 'Bəli. Müştərilərimizin yarıdan çoxu kiçik və orta biznesdir — xidmətləri büdcənizə uyğunlaşdırırıq.',
  },
  {
    q: 'How is pricing calculated?',
    a: 'Qiymət layihənin həcminə və müddətinə görə müəyyən olunur. Sabit qiymətli paketlər də mövcuddur.',
  },
  {
    q: 'Can we start with a free consultation?',
    a: 'Əlbəttə. İlk 30 dəqiqəlik görüş ödənişsizdir və heç bir öhdəlik yaratmır.',
  },
]

export function ServicesPreview({ page, navigate }: PreviewProps) {
  const [category, setCategory] = useState<(typeof categories)[number]>('All')
  const visible = services.filter((s) => category === 'All' || s.category === category)

  return (
    <>
      <MiniPageHeader
        crumbs={[{ label: 'Home', pageId: 'home' }, { label: page.title }]}
        title="Services that move your business forward"
        lead="Strategiya, maliyyə və təlim sahələrində komandanızın ehtiyacına uyğun həllər təklif edirik."
        onCrumb={navigate}
      />

      <MiniSection>
        <div role="tablist" aria-label="Service categories" className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                'relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
                category === c ? 'text-white' : 'text-preview-fg-muted hover:text-preview-fg',
              )}
            >
              {category === c && (
                <motion.span
                  layoutId="services-tab"
                  className="absolute inset-0 -z-10 rounded-full bg-preview-dark"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-4 @2xl:grid-cols-2 @4xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map(({ title, text, icon: Icon, category: cat }) => (
              <motion.article
                key={title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="group flex flex-col rounded-2xl border border-preview-border bg-preview-surface p-5 transition-shadow hover:shadow-xl hover:shadow-preview-fg/5"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-preview-muted transition-colors group-hover:bg-preview-accent">
                    <Icon className="size-5" />
                  </span>
                  <span className="rounded-full bg-preview-muted px-2.5 py-1 text-[11px] font-medium text-preview-fg-muted">
                    {cat}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-preview-fg-muted">
                  {text}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('service-detail')}
                  className="mt-5 flex items-center gap-1 self-start text-sm font-medium underline-offset-4 hover:underline"
                >
                  View details
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </MiniSection>

      <MiniSection className="bg-preview-muted">
        <MiniEyebrow>How we work</MiniEyebrow>
        <MiniHeading>A simple, transparent process</MiniHeading>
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

      <MiniSection>
        <div className="grid gap-8 @3xl:grid-cols-[1fr_1.5fr]">
          <div>
            <MiniEyebrow>FAQ</MiniEyebrow>
            <MiniHeading>Frequently asked questions</MiniHeading>
            <p className="mt-3 text-sm text-preview-fg-muted">
              Cavabını tapmadınız? Bizə yazın, bir iş günü ərzində cavab veririk.
            </p>
            <MiniButton variant="dark" className="mt-6" onClick={() => navigate('contact')}>
              Ask a question <ArrowRight />
            </MiniButton>
          </div>
          <Accordion type="single" collapsible defaultValue="faq-0">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`faq-${i}`}
                className="border-preview-border not-last:border-b"
              >
                <AccordionTrigger className="py-4 font-display text-base text-preview-fg hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-preview-fg-muted">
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
