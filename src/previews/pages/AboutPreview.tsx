import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Award, ExternalLink, HeartHandshake, Lightbulb, Target, X } from 'lucide-react'
import { Art } from '../kit/art'
import { MiniButton, MiniEyebrow, MiniHeading, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const values = [
  {
    title: 'Clarity',
    text: 'Mürəkkəb məsələləri sadə və aydın dildə izah edirik.',
    icon: Lightbulb,
  },
  {
    title: 'Integrity',
    text: 'Hər tövsiyəmiz dürüstlüyə və şəffaflığa əsaslanır.',
    icon: HeartHandshake,
  },
  { title: 'Focus', text: 'Diqqətimiz həmişə sizin biznes nəticələrinizdədir.', icon: Target },
  {
    title: 'Excellence',
    text: 'Hər layihədə yüksək keyfiyyət standartı tətbiq edirik.',
    icon: Award,
  },
]

const team = [
  {
    name: 'Elvin Hüseynov',
    role: 'Managing Partner',
    art: 0,
    bio: '15 il strateji konsaltinq təcrübəsi, 80-dən çox layihəyə rəhbərlik.',
  },
  {
    name: 'Nigar Quliyeva',
    role: 'Head of Finance',
    art: 3,
    bio: 'ACCA sertifikatlı maliyyə məsləhətçisi, bank sektorunda 10 il.',
  },
  {
    name: 'Tural Abbasov',
    role: 'Strategy Lead',
    art: 2,
    bio: 'Bazar araşdırmaları və rəqəmsal transformasiya üzrə ekspert.',
  },
  {
    name: 'Aysel Kərimova',
    role: 'Training Director',
    art: 4,
    bio: 'Liderlik təlimləri və korporativ inkişaf proqramlarının müəllifi.',
  },
]

const milestones = [
  { year: '2014', text: 'Şirkət Bakıda 3 nəfərlik komanda ilə təsis olundu.' },
  { year: '2018', text: 'Maliyyə məsləhəti istiqaməti açıldı, 100-cü müştəri.' },
  { year: '2022', text: 'Regional ofis və korporativ təlim mərkəzi.' },
  { year: '2026', text: '35 nəfərlik komanda və 240-dan çox uğurlu layihə.' },
]

function TeamGrid() {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <div className="grid grid-cols-2 gap-4 @3xl:grid-cols-4">
      {team.map((m) => {
        const isOpen = open === m.name
        return (
          <button
            key={m.name}
            type="button"
            aria-expanded={isOpen}
            onClick={() => setOpen(isOpen ? null : m.name)}
            className="group relative overflow-hidden rounded-2xl text-left"
          >
            <Art
              index={m.art}
              className="aspect-[3/4] transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-preview-dark/90 to-transparent p-3 pt-10 text-white">
              <p className="font-display text-sm font-semibold @3xl:text-base">{m.name}</p>
              <p className="text-xs text-white/70">{m.role}</p>
            </div>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  className="absolute inset-0 flex flex-col justify-between bg-preview-accent p-4 text-preview-accent-fg"
                >
                  <X className="size-4 self-end" />
                  <div>
                    <p className="font-display font-semibold">{m.name}</p>
                    <p className="mt-2 text-xs leading-relaxed">{m.bio}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium">
                      <ExternalLink className="size-3.5" /> Profile
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        )
      })}
    </div>
  )
}

export function AboutPreview({ page, parent, navigate, brand }: PreviewProps) {
  const isTeam = page.id === 'team'
  const crumbs = [
    { label: 'Home', pageId: 'home' },
    ...(parent ? [{ label: parent.title, pageId: parent.id }] : []),
    { label: page.title },
  ]

  const teamSection = (
    <MiniSection key="team">
      <MiniEyebrow>Our people</MiniEyebrow>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <MiniHeading>The team behind {brand}</MiniHeading>
        <p className="text-xs text-preview-fg-muted">Ətraflı məlumat üçün karta klikləyin</p>
      </div>
      <TeamGrid />
    </MiniSection>
  )

  const storySection = (
    <MiniSection key="story">
      <div className="grid items-center gap-8 @3xl:grid-cols-2">
        <Art index={5} className="aspect-[4/3] rounded-3xl" label="Office" />
        <div>
          <MiniEyebrow>Our story</MiniEyebrow>
          <MiniHeading>Guiding businesses since 2014</MiniHeading>
          <p className="mt-4 text-sm leading-relaxed text-preview-fg-muted">
            {brand} kiçik bir məsləhət bürosu kimi başladı. Bu gün isə onlarla şirkətə strategiya,
            maliyyə və insan resursları sahəsində bələdçilik edən peşəkar komandadır.
          </p>
          <ol className="mt-6 flex flex-col gap-3 border-l border-preview-border pl-5">
            {milestones.map((m) => (
              <li key={m.year} className="relative text-sm">
                <span className="absolute top-1.5 -left-[25px] size-2.5 rounded-full border-2 border-preview-bg bg-preview-fg" />
                <span className="font-display font-semibold">{m.year}</span>
                <span className="text-preview-fg-muted"> — {m.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </MiniSection>
  )

  return (
    <>
      <MiniPageHeader
        crumbs={crumbs}
        title={isTeam ? 'Meet our team' : 'We help businesses find their way'}
        lead={
          isTeam
            ? 'Müxtəlif sahələrdə təcrübəli mütəxəssislərdən ibarət komandamızla tanış olun.'
            : 'Missiyamız şirkətlərə aydın strategiya, sağlam maliyyə və güclü komanda qurmaqda bələdçi olmaqdır.'
        }
        onCrumb={navigate}
      />
      {isTeam ? [teamSection, storySection] : [storySection]}
      <MiniSection className="bg-preview-muted">
        <MiniEyebrow>Values</MiniEyebrow>
        <MiniHeading>What we stand for</MiniHeading>
        <div className="mt-8 grid gap-4 @2xl:grid-cols-2 @4xl:grid-cols-4">
          {values.map(({ title, text, icon: Icon }) => (
            <div
              key={title}
              className="group rounded-2xl bg-preview-surface p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <Icon className="size-6 transition-colors group-hover:text-[#7da30f]" />
              <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-preview-fg-muted">{text}</p>
            </div>
          ))}
        </div>
      </MiniSection>
      {!isTeam && (
        <MiniSection>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-preview-dark p-8 text-white @3xl:flex-row @3xl:items-center">
            <div>
              <h3 className="font-display text-2xl font-semibold">Meet the people</h3>
              <p className="mt-1 text-sm text-white/60">
                Komandamızın üzvləri ilə yaxından tanış olun.
              </p>
            </div>
            <MiniButton onClick={() => navigate('team')}>
              Our team <ArrowRight />
            </MiniButton>
          </div>
        </MiniSection>
      )}
    </>
  )
}
