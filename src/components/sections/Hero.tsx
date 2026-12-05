import { motion } from 'motion/react'
import { ArrowDownRight, CalendarDays, Clock, LayoutGrid, Wallet, X } from 'lucide-react'
import { BrandTitle, Figure, Pill } from '@/components/common/Brand'
import type { Character } from '@/data/types'
import { ChizzgyLogo, ClientLogo } from '@/components/common/Logo'
import { pricingSummary, project } from '@/data/project'
import { formatCurrency, formatDate, formatWeeks } from '@/lib/format'
import { countPages, getTotalWeeks } from '@/lib/pricing'
import { SECTIONS } from '@/lib/sections'
import { cn } from '@/lib/utils'

const ease = [0.22, 1, 0.36, 1] as const

/** Order of the cover line-up; on phones only three are shown. */
const HERO_CAST: Character[] = ['orange', 'blue', 'purple', 'pink', 'green']
const MOBILE_HIDDEN: Character[] = ['orange', 'green']

export function Hero() {
  const { client, roadmap, sitemap } = project
  const facts = [
    (() => {
      const weeks = getTotalWeeks(roadmap.phases)
      return weeks
        ? { icon: Clock, label: 'Süre', value: formatWeeks(weeks) }
        : { icon: Clock, label: 'Plan', value: `${roadmap.phases.length} aşama` }
    })(),
    { icon: LayoutGrid, label: 'Sayfa', value: `${countPages(sitemap)} sayfa` },
    {
      icon: Wallet,
      label: 'Yatırım',
      value: formatCurrency(pricingSummary.total, client.currency),
    },
  ]

  return (
    <section
      id="top"
      className="bg-pattern relative overflow-hidden pt-[calc(var(--header-height)+3rem)] pb-12 md:pt-[calc(var(--header-height)+4.5rem)] md:pb-16"
    >
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-wrap items-center gap-3"
        >
          <Pill tone="light">Proje teklifi</Pill>
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarDays className="size-4" aria-hidden />
            {formatDate(client.date)}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease }}
          className="mt-8 inline-flex items-center rounded-xl border border-border-strong bg-surface/80 p-1.5 shadow-lg shadow-black/25 backdrop-blur-sm"
        >
          <ClientLogo name={client.name} logo={client.logo} />
          <span className="grid w-8 place-items-center text-subtle-foreground" aria-label="ve">
            <X className="size-3.5" aria-hidden />
          </span>
          <span className="inline-flex h-10 items-center pr-4 pl-1">
            <ChizzgyLogo className="h-[22px]" />
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease }}
        >
          <BrandTitle
            as="h1"
            lines={['Kılavuz', 'Görsel Çözümler.']}
            accent="pink"
            className="mt-6 text-4xl sm:text-6xl lg:text-7xl xl:text-8xl"
          />
        </motion.div>
        <div className="mt-6 grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease }}
          >
            <p className="font-display text-lg font-semibold text-foreground/80 md:text-xl">
              {client.projectName}
            </p>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {client.summary}
            </p>
          </motion.div>

          {/* The five characters in a row, like the presentation cover. */}
          <div
            aria-hidden
            className="flex items-end justify-center gap-1 [--fig-base:130px] sm:gap-2 sm:[--fig-base:190px] lg:justify-end xl:[--fig-base:200px] print:hidden"
          >
            {HERO_CAST.map((c, i) => (
              <Figure
                key={c}
                character={c}
                height={200}
                delay={0.3 + i * 0.08}
                className={cn(MOBILE_HIDDEN.includes(c) && 'max-sm:hidden')}
              />
            ))}
          </div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32, ease }}
          className="mt-12 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3"
        >
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 bg-surface/90 px-5 py-4">
              <Icon className="size-5 shrink-0 text-muted-foreground" aria-hidden />
              <div>
                <dt className="text-xs tracking-wider text-subtle-foreground uppercase">{label}</dt>
                <dd className="font-display text-lg font-bold tabular-nums">{value}</dd>
              </div>
            </div>
          ))}
        </motion.dl>

        <motion.nav
          aria-label="Teklif içeriği"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-16"
        >
          <p className="mb-4 text-xs tracking-[0.2em] text-subtle-foreground uppercase">
            Bu teklifte
          </p>
          <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {SECTIONS.map((section, i) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="group flex h-full items-center justify-between gap-3 rounded-xl border border-border bg-surface/50 px-4 py-3.5 transition-colors hover:border-border-strong hover:bg-surface"
                >
                  <span>
                    <span className="block text-xs text-subtle-foreground tabular-nums">
                      0{i + 2}
                    </span>
                    <span className="font-display font-medium">{section.label}</span>
                  </span>
                  <ArrowDownRight
                    className="size-4 text-subtle-foreground transition-all group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-foreground"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ol>
        </motion.nav>
      </div>
    </section>
  )
}
