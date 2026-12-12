import {
  ArrowRight,
  AtSign,
  CalendarClock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BrandTitle, Pill } from '@/components/common/Brand'
import { ChizzgyLogo } from '@/components/common/Logo'
import { Reveal } from '@/components/common/Reveal'
import { paymentSchedule, project } from '@/data/project'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

const { client, agency } = project

/**
 * Whole calendar days from today to the last valid day, today not counted:
 * 8 on 11 Dec for 19 Dec, 0 on the last day itself, negative once it has passed.
 */
function daysUntil(iso: string, today = new Date()): number {
  const [y, m, d] = iso.split('-').map(Number)
  const end = Date.UTC(y, m - 1, d)
  const start = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  return Math.round((end - start) / 86_400_000)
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
      ? `Sözleşme imzalanır ve ${first.phaseLabel} avansı ödenir.`
      : 'Sözleşme imzalanır.',
  },
  {
    title: 'Başlangıç toplantısı',
    text: `Bu toplantıda ekipler tanışır ve ${project.roadmap.phases[0]?.label ?? 'ilk aşama'} başlar.`,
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
  const whatsappHref = agency.whatsapp
    ? `https://wa.me/${agency.whatsapp.replace(/[^\d]/g, '')}`
    : undefined
  const instagramHref = agency.instagram
    ? `https://www.instagram.com/${agency.instagram.replace(/^@/, '')}/`
    : undefined
  const linkedinLabel = agency.linkedin?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

  const contacts = [
    { icon: Mail, label: agency.email, href: `mailto:${agency.email}`, external: false },
    { icon: Phone, label: agency.phone, href: phoneHref, external: false },
    { icon: Globe, label: agency.website, href: `https://${agency.website}`, external: true },
    ...(agency.whatsapp && whatsappHref
      ? [
          {
            icon: MessageCircle,
            label: `${agency.whatsapp} (WhatsApp)`,
            href: whatsappHref,
            external: true,
          },
        ]
      : []),
    ...(agency.instagram && instagramHref
      ? [{ icon: AtSign, label: agency.instagram, href: instagramHref, external: true }]
      : []),
    ...(agency.linkedin && linkedinLabel
      ? [{ icon: LinkedinIcon, label: linkedinLabel, href: agency.linkedin, external: true }]
      : []),
    {
      icon: MapPin,
      label: agency.address,
      href: agency.addressUrl,
      external: Boolean(agency.addressUrl),
      fullWidth: true,
    },
  ]

  return (
    <>
      <section id="next-steps" className="relative py-section">
        <div className="container-page">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-14 sm:px-12 md:py-20">
              <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                <p className="flex items-center gap-2">
                  <Pill color="green">07</Pill>
                  <Pill>Sonraki adımlar</Pill>
                </p>
                <BrandTitle
                  lines={['Başlamaya', 'hazır mısınız?']}
                  accent="green"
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
                  {/* The counter disappears once the date has passed. */}
                  {daysLeft > 0 && (
                    <span className="text-subtle-foreground">· {daysLeft} gün kaldı</span>
                  )}
                  {daysLeft === 0 && (
                    <span className="text-subtle-foreground">· bugün son gün</span>
                  )}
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

      <div className="bg-pattern-bottom">
        <ClosingBand />

        <footer className="border-t border-border py-10">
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
              {contacts.map(({ icon: Icon, label, href, external, fullWidth }) => (
                <li
                  key={label}
                  className={cn(
                    'flex items-center gap-3 text-muted-foreground',
                    fullWidth && 'sm:col-span-2',
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden />
                  {href ? (
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="transition-colors hover:text-foreground"
                    >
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
      </div>
    </>
  )
}

/** Brand sign-off: the deck's closing line. */
function ClosingBand() {
  return (
    <section aria-label="Chizzgy" className="overflow-hidden py-8 md:py-12 print:hidden">
      <div className="container-page flex flex-col items-center text-center md:items-start md:text-left">
        <h2 className="font-display text-5xl leading-[1.12] font-bold tracking-normal text-balance uppercase sm:text-6xl lg:text-7xl">
          <span className="block">Her proje</span>
          <span className="block">
            bir {/* White words at 700, the coloured word at 1000 (deck style). */}
            <span data-cube-roll className="inline-block font-[1000] whitespace-nowrap">
              <span className="text-char-orange">Ç</span>
              <span className="text-char-blue">İ</span>
              <span className="text-char-purple">Z</span>
              <span className="text-char-green">G</span>
              <span className="text-char-pink">İ</span>
            </span>{' '}
            ile başlar.
          </span>
        </h2>
      </div>
    </section>
  )
}
