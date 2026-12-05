import { motion } from 'motion/react'
import { Check, Minus, Tag } from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { paymentSchedule, pricingSummary, project } from '@/data/project'
import { formatCurrency, formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'

const { pricing, client } = project
const money = (n: number) => formatCurrency(n, client.currency)

/** Opacity steps so each installment in the bar is distinguishable. */
const SEGMENT_SHADES = ['bg-brand', 'bg-brand/70', 'bg-brand/45', 'bg-brand/30', 'bg-brand/20']

function LineItems() {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-surface/70">
      <table className="w-full text-left">
        <caption className="sr-only">Line items</caption>
        <thead>
          <tr className="border-b border-border text-xs tracking-[0.18em] text-subtle-foreground uppercase">
            <th scope="col" className="px-5 py-4 font-medium sm:px-7">
              Item
            </th>
            <th scope="col" className="px-5 py-4 text-right font-medium sm:px-7">
              Price
            </th>
          </tr>
        </thead>
        <tbody>
          {pricing.items.map((item, i) => (
            <tr
              key={item.title}
              className="border-b border-border transition-colors last:border-0 hover:bg-surface-raised/60"
            >
              <td className="px-5 py-5 align-top sm:px-7">
                <div className="flex gap-4">
                  <span className="hidden pt-0.5 font-display text-sm text-subtle-foreground tabular-nums sm:block">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="font-display text-base font-medium sm:text-lg">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-5 text-right align-top font-display text-base font-medium whitespace-nowrap tabular-nums sm:px-7 sm:text-lg">
                {money(item.price)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function TotalCard() {
  const { discount } = pricing
  return (
    <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-b from-brand/[0.09] to-surface p-6 sm:p-8 lg:sticky lg:top-24">
      <div
        aria-hidden
        className="glow-brand pointer-events-none absolute -top-24 -right-24 size-72 opacity-80"
      />
      <dl className="relative flex flex-col gap-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="font-display whitespace-nowrap tabular-nums">
            {money(pricingSummary.subtotal)}
          </dd>
        </div>
        {discount && pricingSummary.discountAmount > 0 && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">
              <span className="flex items-center gap-1.5 text-brand">
                <Tag className="size-3.5" aria-hidden />
                {discount.label}
                {discount.type === 'percent' && ` (−${discount.value}%)`}
              </span>
              {discount.description && (
                <span className="mt-0.5 block text-xs text-subtle-foreground">
                  {discount.description}
                </span>
              )}
            </dt>
            <dd className="font-display whitespace-nowrap text-brand tabular-nums">
              −{money(pricingSummary.discountAmount)}
            </dd>
          </div>
        )}
        <Separator className="my-2" />
        <div>
          <dt className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Total
          </dt>
          <dd className="mt-1 font-display text-5xl font-semibold tracking-tight text-brand tabular-nums sm:text-6xl">
            {money(pricingSummary.total)}
          </dd>
          <dd className="mt-2 text-xs text-subtle-foreground">
            Qiymətlər {client.currency} ilə göstərilib · {formatDate(client.validUntil)} tarixinədək
            qüvvədədir
          </dd>
        </div>
      </dl>
    </div>
  )
}

function PaymentSchedule() {
  return (
    <div>
      <h3 className="text-2xl font-semibold md:text-3xl">Payment Schedule</h3>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Ödəniş {paymentSchedule.length} hissəyə bölünür və layihənin mərhələlərinə bağlıdır — hər
        ödəniş konkret bir nəticədən sonra edilir.
      </p>

      {/* Proportional bar */}
      <div
        className="mt-8 flex h-3 w-full overflow-hidden rounded-full bg-secondary"
        role="img"
        aria-label={paymentSchedule.map((p) => `${p.phaseTitle} ${p.percent}%`).join(', ')}
      >
        {paymentSchedule.map((p, i) => (
          <motion.div
            key={p.phaseId}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'h-full origin-left border-r-2 border-background last:border-0',
              SEGMENT_SHADES[i % SEGMENT_SHADES.length],
            )}
            style={{ width: `${p.percent}%` }}
          />
        ))}
      </div>

      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {paymentSchedule.map((p, i) => (
          <motion.li
            key={p.phaseId}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col rounded-2xl border border-border bg-surface/70 p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-xs tracking-[0.18em] text-subtle-foreground uppercase">
                <span
                  className={cn('size-2.5 rounded-full', SEGMENT_SHADES[i % SEGMENT_SHADES.length])}
                />
                Installment {p.index}
              </span>
              <span className="font-display text-sm font-medium text-brand tabular-nums">
                {p.percent}%
              </span>
            </div>
            <p className="mt-4 font-display text-3xl font-semibold tabular-nums">
              {money(p.amount)}
            </p>
            <p className="mt-1 text-sm text-foreground/90">
              <a href="#roadmap" className="underline-offset-4 hover:text-brand hover:underline">
                {p.phaseTitle}
              </a>{' '}
              phase
            </p>
            {p.trigger && (
              <p className="mt-auto border-t border-border pt-3 text-sm text-muted-foreground">
                {p.trigger}
              </p>
            )}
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
          What’s included
        </TabsTrigger>
        <TabsTrigger value="excluded" className="rounded-full px-5 data-active:bg-secondary!">
          Not included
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
          Bu xidmətlər lazım olarsa, ayrıca təklif əsasında əlavə oluna bilər.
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
          eyebrow="Investment"
          title="Total Investment"
          description="Layihənin tam dəyəri, endirimlər və ödəniş cədvəli. Bütün qiymətlər sabitdir — razılaşdırılmış həcm daxilində əlavə ödəniş yoxdur."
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
          <h3 className="mb-6 text-2xl font-semibold md:text-3xl">Scope</h3>
          <Scope />
        </Reveal>
      </div>
    </section>
  )
}
