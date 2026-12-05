import { motion } from 'motion/react'
import { ArrowDownRight, CalendarDays, Clock, LayoutGrid, Wallet, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { ChizzgyLogo, ClientLogo } from '@/components/common/Logo'
import { pricingSummary, project } from '@/data/project'
import { formatCurrency, formatDate, formatWeeks } from '@/lib/format'
import { countPages, getTotalWeeks } from '@/lib/pricing'
import { SECTIONS } from '@/lib/sections'

const ease = [0.22, 1, 0.36, 1] as const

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
      className="relative isolate overflow-hidden pt-[calc(var(--header-height)+3rem)] pb-20 md:pt-[calc(var(--header-height)+5rem)] md:pb-28"
    >
      {/* Background: grid + glow */}
      <div
        aria-hidden
        className="grid-lines absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="glow-brand absolute -top-40 left-1/2 -z-10 size-[56rem] -translate-x-1/2 opacity-70"
      />

      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-wrap items-center gap-3"
        >
          <Badge
            variant="outline"
            className="h-7 rounded-full border-brand/30 bg-brand/10 px-3 text-brand"
          >
            Proje Teklifi
          </Badge>
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarDays className="size-4" aria-hidden />
            {formatDate(client.date)}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease }}
          className="mt-10 flex flex-wrap items-center gap-4 text-lg"
        >
          <ClientLogo name={client.name} logo={client.logo} />
          <X className="size-4 text-subtle-foreground" aria-label="ve" />
          <ChizzgyLogo />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease }}
          className="mt-6 max-w-5xl text-5xl leading-[0.95] font-semibold sm:text-7xl lg:text-8xl"
        >
          <span className="text-gradient-brand">{client.projectName}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          {client.summary}
        </motion.p>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32, ease }}
          className="mt-12 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3"
        >
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 bg-surface/90 px-5 py-4">
              <Icon className="size-5 shrink-0 text-brand" aria-hidden />
              <div>
                <dt className="text-xs tracking-wider text-subtle-foreground uppercase">{label}</dt>
                <dd className="font-display text-lg font-medium tabular-nums">{value}</dd>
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
                  className="group flex h-full items-center justify-between gap-3 rounded-xl border border-border bg-surface/50 px-4 py-3.5 transition-colors hover:border-brand/40 hover:bg-surface"
                >
                  <span>
                    <span className="block text-xs text-subtle-foreground tabular-nums">
                      0{i + 2}
                    </span>
                    <span className="font-display font-medium">{section.label}</span>
                  </span>
                  <ArrowDownRight
                    className="size-4 text-subtle-foreground transition-all group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-brand"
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
