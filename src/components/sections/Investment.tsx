import { Check, Minus } from 'lucide-react'
import { Pill } from '@/components/common/Brand'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { paymentSchedule, pricingSummary, project } from '@/data/project'
import { characterColor } from '@/lib/brand'
import { formatCurrency, formatDate } from '@/lib/format'

const { pricing, client } = project
const phases = project.roadmap.phases
const money = (n: number) => formatCurrency(n, client.currency)
const phaseTotal = (id: string) => pricingSummary.phases.find((p) => p.phaseId === id)?.total ?? 0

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
                <span className="flex flex-wrap items-baseline gap-x-2.5">
                  <Pill color={phase.characters[0]}>{phase.label}</Pill>
                  <span className="text-sm font-medium text-muted-foreground">{phase.title}</span>
                </span>
              </th>
              <td
                className="px-5 py-3 text-right font-display text-sm font-bold whitespace-nowrap tabular-nums sm:px-7"
                style={{ color: characterColor(phase.characters[0]) }}
              >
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
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/70 p-6 sm:p-8 lg:sticky lg:top-24">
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
          <dd className="mt-5 text-sm">
            <a
              href="#payment-flow"
              className="text-muted-foreground underline decoration-border-strong underline-offset-4 hover:text-foreground"
            >
              {paymentSchedule.length} ödemenin zamanlaması: Ödeme akışı
            </a>
          </dd>
        </div>
      </dl>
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
              <Check className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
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
              <Minus className="mt-0.5 size-4 shrink-0" aria-hidden />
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
    <section id="investment" className="relative bg-olive py-section print:break-before-page">
      <div className="container-page">
        <SectionHeading
          index="05"
          eyebrow="Yatırım"
          accent="green"
          title={['Toplam', 'yatırım.']}
          description="Projenin aşamalara göre bedeli. Tüm fiyatlar sabittir — anlaşılan kapsam içinde ek ücret çıkmaz."
        />

        <div className="grid items-start gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
          <Reveal>
            <LineItems />
          </Reveal>
          <Reveal delay={0.1}>
            <TotalCard />
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <h3 className="mb-6 font-display text-2xl font-black tracking-[-0.01em] uppercase md:text-3xl">
            Kapsam
          </h3>
          <Scope />
        </Reveal>
      </div>
    </section>
  )
}
