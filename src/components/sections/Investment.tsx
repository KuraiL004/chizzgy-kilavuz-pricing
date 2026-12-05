import { motion } from 'motion/react'
import { Check, Minus } from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { paymentSchedule, pricingSummary, project } from '@/data/project'
import { formatCurrency, formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'

const { pricing, client } = project
const phases = project.roadmap.phases
const money = (n: number) => formatCurrency(n, client.currency)
const phaseTotal = (id: string) => pricingSummary.phases.find((p) => p.phaseId === id)?.total ?? 0

/** One shade per phase so its two installments read as a pair in the bar. */
const PHASE_SHADES = ['bg-brand', 'bg-brand/60', 'bg-brand/30']
const shadeOf = (phaseId: string) => {
  const i = phases.findIndex((p) => p.id === phaseId)
  return PHASE_SHADES[i % PHASE_SHADES.length]
}

function LineItems() {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-surface/70">
      <table className="w-full text-left">
        <caption className="sr-only">Kalemler</caption>
        <thead>
          <tr className="border-b border-border text-xs tracking-[0.18em] text-subtle-foreground uppercase">
            <th scope="col" className="px-5 py-4 font-medium sm:px-7">
              Kalem
            </th>
            <th scope="col" className="px-5 py-4 text-right font-medium sm:px-7">
              Fiyat
            </th>
          </tr>
        </thead>
        {phases.map((phase) => (
          <tbody key={phase.id} className="border-b border-border last:border-0">
            <tr className="bg-secondary/40">
              <th scope="rowgroup" className="px-5 py-3 text-left sm:px-7">
                <span className="flex items-center gap-2.5">
                  <span className={cn('size-2.5 rounded-full', shadeOf(phase.id))} />
                  <span className="font-display text-sm font-semibold text-brand">
                    {phase.label}
                  </span>
                  <span className="text-sm font-medium text-foreground/90">{phase.title}</span>
                </span>
              </th>
              <td className="px-5 py-3 text-right font-display text-sm font-semibold whitespace-nowrap text-brand tabular-nums sm:px-7">
                {money(phaseTotal(phase.id))}
              </td>
            </tr>
            {phase.payments.map((item) => (
              <tr key={item.title} className="transition-colors hover:bg-surface-raised/60">
                <td className="px-5 py-3.5 align-top sm:px-7 sm:pl-12">
                  <p className="font-display text-base font-medium">{item.title}</p>
                  {(item.description || item.note) && (
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {[item.description, item.note].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </td>
                <td className="px-5 py-3.5 text-right align-top font-display text-base whitespace-nowrap tabular-nums sm:px-7">
                  {money(item.price)}
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  )
}

function TotalCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-b from-brand/[0.09] to-surface p-6 sm:p-8 lg:sticky lg:top-24">
      <div
        aria-hidden
        className="glow-brand pointer-events-none absolute -top-24 -right-24 size-72 opacity-80"
      />
      <dl className="relative flex flex-col gap-3 text-sm">
        {phases.map((phase) => (
          <div key={phase.id} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">
              {phase.label} <span className="text-subtle-foreground">· {phase.title}</span>
            </dt>
            <dd className="font-display whitespace-nowrap tabular-nums">
              {money(phaseTotal(phase.id))}
            </dd>
          </div>
        ))}
        <Separator className="my-2" />
        <div>
          <dt className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Toplam anlaşma
          </dt>
          <dd className="mt-1 font-display text-5xl font-semibold tracking-tight text-brand tabular-nums sm:text-6xl">
            {money(pricingSummary.total)}
          </dd>
          <dd className="mt-2 text-xs text-subtle-foreground">
            Fiyatlar {client.currency} cinsindendir · {formatDate(client.validUntil)} tarihine kadar
            geçerlidir
          </dd>
        </div>
      </dl>
    </div>
  )
}

function PaymentSchedule() {
  return (
    <div>
      <h3 className="text-2xl font-semibold md:text-3xl">Ödeme Planı</h3>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Her aşamanın bedeli iki parça halinde ödenir: yarısı aşama başlarken (kapı), kalan yarısı
        teslim toplantısında. Toplam {paymentSchedule.length} ödeme.
      </p>

      {/* Proportional bar */}
      <div
        className="mt-8 flex h-3 w-full overflow-hidden rounded-full bg-secondary"
        role="img"
        aria-label={paymentSchedule
          .map(
            (p) =>
              `${p.phaseLabel} ${p.kind === 'advance' ? 'başta' : 'teslimde'} ${money(p.amount)}`,
          )
          .join(', ')}
      >
        {paymentSchedule.map((p, i) => (
          <motion.div
            key={`${p.phaseId}-${p.kind}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'h-full origin-left border-r-2 border-background last:border-0',
              shadeOf(p.phaseId),
            )}
            style={{ width: `${(p.amount / pricingSummary.total) * 100}%` }}
          />
        ))}
      </div>

      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {phases.map((phase, i) => (
          <motion.li
            key={phase.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col rounded-2xl border border-border bg-surface/70 p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <a
                href="#roadmap"
                className="flex items-center gap-2 text-xs tracking-[0.18em] text-subtle-foreground uppercase hover:text-brand"
              >
                <span className={cn('size-2.5 rounded-full', shadeOf(phase.id))} />
                {phase.label}
              </a>
              <span className="font-display text-sm font-medium text-brand tabular-nums">
                {money(phaseTotal(phase.id))}
              </span>
            </div>
            <ul className="mt-4 flex flex-1 flex-col gap-3">
              {paymentSchedule
                .filter((p) => p.phaseId === phase.id)
                .map((p) => (
                  <li key={p.kind} className="rounded-xl bg-background/50 p-3.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-xs text-subtle-foreground tabular-nums">
                        {p.index}. ödeme · {p.kind === 'advance' ? 'İşin başında' : 'Teslimde'} %
                        {p.percent}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-2xl font-semibold tabular-nums">
                      {money(p.amount)}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{p.trigger}</p>
                  </li>
                ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

function Scope() {
  return (
    <Tabs defaultValue="included" className="gap-6">
      <TabsList className="h-11! rounded-full bg-surface p-1">
        <TabsTrigger value="included" className="rounded-full px-5 data-active:bg-secondary!">
          Dahil olanlar
        </TabsTrigger>
        <TabsTrigger value="excluded" className="rounded-full px-5 data-active:bg-secondary!">
          Dahil olmayanlar
        </TabsTrigger>
      </TabsList>
      <TabsContent value="included">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pricing.included.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface/60 p-4 text-sm"
            >
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-brand-foreground">
                <Check className="size-3" strokeWidth={3} aria-hidden />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </TabsContent>
      <TabsContent value="excluded">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pricing.excluded.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface/60 p-4 text-sm text-muted-foreground"
            >
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-secondary text-muted-foreground">
                <Minus className="size-3" strokeWidth={3} aria-hidden />
              </span>
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-subtle-foreground">
          Bu hizmetler gerekirse ayrı bir teklifle eklenebilir.
        </p>
      </TabsContent>
    </Tabs>
  )
}

export function Investment() {
  return (
    <section id="investment" className="relative py-section">
      <div className="container-page">
        <SectionHeading
          index="05"
          eyebrow="Yatırım"
          title="Toplam Yatırım"
          description="Projenin aşamalara göre bedeli ve ödeme planı. Tüm fiyatlar sabittir — anlaşılan kapsam içinde ek ücret çıkmaz."
        />

        <div className="grid items-start gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
          <Reveal>
            <LineItems />
          </Reveal>
          <Reveal delay={0.1}>
            <TotalCard />
          </Reveal>
        </div>

        <div className="mt-20">
          <PaymentSchedule />
        </div>

        <Reveal className="mt-20">
          <h3 className="mb-6 text-2xl font-semibold md:text-3xl">Kapsam</h3>
          <Scope />
        </Reveal>
      </div>
    </section>
  )
}
