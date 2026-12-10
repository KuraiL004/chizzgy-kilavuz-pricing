import { Check, Minus } from 'lucide-react'
import { Pill } from '@/components/common/Brand'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { paymentSchedule, pricingSummary, project } from '@/data/project'
import { formatCurrency, formatDate } from '@/lib/format'
import { characterColor } from '@/lib/brand'

const { pricing, client } = project
const phases = project.roadmap.phases
const money = (n: number) => formatCurrency(n, client.currency)
const phaseTotal = (id: string) => pricingSummary.phases.find((p) => p.phaseId === id)?.total ?? 0
/** Each phase carries the colour of its lead character. */
const phaseColor = (id: string) => {
  const p = phases.find((ph) => ph.id === id)
  return p ? characterColor(p.characters[0]) : undefined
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
                <span className="flex flex-wrap items-baseline gap-x-2.5">
                  <Pill color="green">{phase.label}</Pill>
                  <span className="text-sm font-medium text-muted-foreground">{phase.title}</span>
                </span>
              </th>
              <td className="px-5 py-3 text-right font-display text-sm font-bold whitespace-nowrap text-char-green tabular-nums sm:px-7">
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

/** The only place payments are explained: every installment on one line. */
function PaymentFlow() {
  return (
    <div id="payment-flow" className="scroll-mt-24">
      <div className="mb-8 max-w-2xl">
        <h3 className="font-display text-2xl font-black tracking-[-0.01em] uppercase md:text-3xl">
          Ödeme akışı
        </h3>
        <p className="mt-2 text-muted-foreground">
          Her aşamanın yarısı başlarken, kalan yarısı teslim toplantısında ödenir. Toplam{' '}
          {paymentSchedule.length} ödeme.
        </p>
      </div>
      <div className="relative">
        {/* Line: vertical on mobile, horizontal from md */}
        <span
          aria-hidden
          className="absolute top-2 bottom-2 left-[6px] w-px bg-border-strong md:top-[6px] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto"
        />
        <ol className="relative grid gap-6 md:grid-cols-6 md:gap-0">
          {paymentSchedule.map((p) => {
            const advance = p.kind === 'advance'
            const color = phaseColor(p.phaseId)
            return (
              <li key={`${p.phaseId}-${p.kind}`} className="relative pl-8 md:pr-4 md:pl-0">
                <span
                  aria-hidden
                  className="absolute top-0.5 left-0 block size-3.5 rounded-full border-2 bg-background md:static"
                  style={{ borderColor: color, backgroundColor: advance ? undefined : color }}
                />
                <p className="leading-none md:mt-5">
                  <Pill>
                    {p.phaseLabel} · {advance ? 'Başta' : 'Teslimde'}
                  </Pill>
                </p>
                <p
                  className="mt-1.5 font-display text-2xl font-bold whitespace-nowrap tabular-nums"
                  style={{ color }}
                >
                  {money(p.amount)}
                </p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{p.trigger}</p>
              </li>
            )
          })}
        </ol>
      </div>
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
            <dd className="font-display font-bold whitespace-nowrap tabular-nums">
              {money(phaseTotal(phase.id))}
            </dd>
          </div>
        ))}
        <Separator className="my-2" />
        <div>
          <dt className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Toplam anlaşma
          </dt>
          <dd className="mt-1 font-display text-5xl font-bold tracking-tight text-brand tabular-nums sm:text-6xl">
            {money(pricingSummary.total)}
          </dd>
          <dd className="mt-2 text-xs font-light text-subtle-foreground">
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
        <TabsTrigger
          value="included"
          className="rounded-full px-5 data-active:bg-char-green! data-active:text-brand-foreground!"
        >
          Dahil olanlar
        </TabsTrigger>
        <TabsTrigger
          value="excluded"
          className="rounded-full px-5 data-active:bg-char-green! data-active:text-brand-foreground!"
        >
          Dahil olmayanlar
        </TabsTrigger>
      </TabsList>
      <TabsContent value="included">
        <ul className="grid gap-3 sm:grid-cols-2">
          {pricing.included.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface/60 p-4 text-sm"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-char-green" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </TabsContent>
      <TabsContent value="excluded">
        <ul className="grid gap-3 sm:grid-cols-2">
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
    <section id="investment" className="relative py-section print:break-before-page">
      <div className="container-page">
        <SectionHeading
          index="06"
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

        <Reveal className="mt-14">
          <PaymentFlow />
        </Reveal>

        <Reveal className="mt-14 print:break-before-page print:pt-8">
          <h3 className="mb-6 font-display text-2xl font-black tracking-[-0.01em] uppercase md:text-3xl">
            Kapsam
          </h3>
          <Scope />
        </Reveal>
      </div>
    </section>
  )
}
