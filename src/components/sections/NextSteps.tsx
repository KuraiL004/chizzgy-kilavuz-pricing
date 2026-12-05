import { ArrowRight, AtSign, CalendarClock, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { motion } from 'motion/react'
import { BrandTitle, Pill } from '@/components/common/Brand'
import { ChizzgyLogo } from '@/components/common/Logo'
import { Reveal } from '@/components/common/Reveal'
import { paymentSchedule, project } from '@/data/project'
import { formatCurrency, formatDate } from '@/lib/format'

const { client, agency } = project

function daysUntil(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number)
  const end = new Date(y, m - 1, d, 23, 59, 59)
  return Math.ceil((end.getTime() - Date.now()) / 86_400_000)
}

const first = paymentSchedule[0]

const steps = [
  {
    title: 'Teklifi onaylayın',
    text: 'Teklifi onaylayın ya da sorularınızı bize iletin.',
  },
  {
    title: 'Sözleşme & ilk ödeme',
    text: first
      ? `Sözleşme imzalanır ve ${first.phaseLabel} bedelinin %${first.percent}’si (${formatCurrency(first.amount, client.currency)}) avans olarak ödenir.`
      : 'Sözleşme imzalanır.',
  },
  {
    title: 'Başlangıç toplantısı',
    text: `İlk toplantıda ekipler tanışır ve ${project.roadmap.phases[0]?.label ?? 'ilk aşama'} başlar.`,
  },
]

export function NextSteps() {
  const daysLeft = daysUntil(client.validUntil)
  const approveHref = `mailto:${agency.email}?subject=${encodeURIComponent(
    `Onayla & Başla — ${client.projectName} (${client.name})`,
  )}&body=${encodeURIComponent(
    `Merhaba ${agency.name},\n\n${client.name} olarak "${client.projectName}" teklifini onaylıyoruz. Sonraki adımları konuşalım.\n\nSaygılarımızla,`,
  )}`
  const phoneHref = `tel:${agency.phone.replace(/[^\d+]/g, '')}`

  const contacts = [
    { icon: Mail, label: agency.email, href: `mailto:${agency.email}` },
    { icon: Phone, label: agency.phone, href: phoneHref },
    { icon: Globe, label: agency.website, href: `https://${agency.website}` },
    ...(agency.instagram ? [{ icon: AtSign, label: agency.instagram, href: undefined }] : []),
    { icon: MapPin, label: agency.address, href: undefined },
  ]

  return (
    <>
      <section id="next-steps" className="relative py-section">
        <div className="container-page">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-14 sm:px-12 md:py-20">
              <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                <p className="flex items-center gap-2">
                  <Pill color="orange">06</Pill>
                  <Pill>Sonraki adımlar</Pill>
                </p>
                <BrandTitle
                  lines={['Başlamaya', 'hazır mısınız?']}
                  accent="orange"
                  className="mt-5 text-5xl sm:text-6xl lg:text-7xl"
                />
                <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                  Teklifi onayladığınız gün çalışmaya başlayabiliriz. Sorunuz varsa arayın ya da
                  yazın — memnuniyetle yanıtlarız.
                </p>
                <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                  <Button
                    asChild
                    className="h-12 rounded-full px-7 text-base shadow-[0_10px_40px_-10px_var(--brand)]"
                  >
                    <a href={approveHref}>
                      Onayla &amp; Başla <ArrowRight />
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="h-12 rounded-full px-7 text-base">
                    <a href={phoneHref}>
                      <Phone /> Görüşme planla
                    </a>
                  </Button>
                </div>
                <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarClock className="size-4" aria-hidden />
                  {formatDate(client.validUntil)} tarihine kadar geçerli
                  {daysLeft > 0 && (
                    <span className="text-subtle-foreground">· {daysLeft} gün kaldı</span>
                  )}
                  {daysLeft <= 0 && <span className="text-destructive">· süresi doldu</span>}
                </p>
              </div>

              <ol className="mx-auto mt-14 grid max-w-4xl gap-4 text-left md:grid-cols-3">
                {steps.map((step, i) => (
                  <li
                    key={step.title}
                    className="rounded-2xl border border-border bg-background/50 p-5 backdrop-blur"
                  >
                    <span className="grid size-8 place-items-center rounded-full bg-brand font-display text-sm font-black text-brand-foreground">
                      {i + 1}
                    </span>
                    <p className="mt-4 font-display text-lg font-bold">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <ClosingBand />

      <footer className="border-t border-border py-12">
        <div className="container-page flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <ChizzgyLogo className="h-8" />
            <p className="mt-3 text-sm text-muted-foreground">{agency.tagline}</p>
            <p className="mt-6 text-sm">
              <span className="text-foreground">{agency.contactPerson}</span>
              <span className="text-subtle-foreground"> · {agency.contactRole}</span>
            </p>
          </div>
          <ul className="grid gap-3 text-sm sm:grid-cols-2 md:gap-x-10">
            {contacts.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-center gap-3 text-muted-foreground">
                <Icon className="size-4 shrink-0" aria-hidden />
                {href ? (
                  <a href={href} className="transition-colors hover:text-foreground">
                    {label}
                  </a>
                ) : (
                  <span>{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="container-page mt-10 flex flex-col justify-between gap-2 text-xs text-subtle-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {agency.name}. {client.name} için hazırlanmıştır.
          </p>
          <p>Gizlidir — yalnızca {client.name} içindir.</p>
        </div>
      </footer>
    </>
  )
}

/** Brand sign-off: the deck's closing line with the three green mascots. */
function ClosingBand() {
  return (
    <section
      aria-label="Chizzgy"
      className="bg-pattern overflow-hidden bg-olive py-16 [--pattern-opacity:0.04] md:py-24 print:hidden"
    >
      <div className="container-page flex flex-col items-center gap-10 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <img src="/brand/wordmark.svg" alt="Chizzgy" className="mx-auto h-6 w-auto md:mx-0" />
          {/* English line: lang="en" keeps "i" from turning into "İ" in uppercase. */}
          <BrandTitle
            lang="en"
            lines={['Good stories', 'start here.']}
            className="mt-6 text-5xl sm:text-6xl lg:text-7xl"
          />
        </div>
        <div aria-hidden className="flex shrink-0 items-end gap-3 sm:gap-5">
          {MASCOTS.map((src, i) => (
            <motion.img
              key={src}
              src={src}
              alt=""
              draggable={false}
              className="h-20 w-auto select-none sm:h-28"
              whileInView={{ y: [0, -10, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: 'easeOut' }}
              whileHover={{ rotate: [0, -4, 4, -2, 0], transition: { duration: 0.6 } }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

const MASCOTS = ['/brand/mascot-1.webp', '/brand/mascot-2.webp', '/brand/mascot-3.webp']
