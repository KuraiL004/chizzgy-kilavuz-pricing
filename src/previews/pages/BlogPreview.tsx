import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, CheckCircle2, Clock, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Art } from '../kit/art'
import { MiniButton, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const tags = ['All', 'Strategy', 'Finance', 'News'] as const

const posts: {
  title: string
  excerpt: string
  tag: (typeof tags)[number]
  date: string
  read: number
  art: number
}[] = [
  {
    title: '5 signs your business needs a new strategy',
    excerpt: 'Satışlar dayanıbsa və komanda istiqaməti itiribsə, bu yazı sizin üçündür.',
    tag: 'Strategy',
    date: '28 Nov 2026',
    read: 6,
    art: 0,
  },
  {
    title: 'Cash-flow planning for 2027',
    excerpt: 'Yeni ilə hazırlıq: pul axınını idarə etməyin praktik addımları.',
    tag: 'Finance',
    date: '19 Nov 2026',
    read: 8,
    art: 3,
  },
  {
    title: 'We opened a new training centre',
    excerpt: 'Korporativ təlimlər üçün yeni məkanımız artıq qonaqlarını qəbul edir.',
    tag: 'News',
    date: '04 Nov 2026',
    read: 3,
    art: 2,
  },
  {
    title: 'How to enter a new regional market',
    excerpt: 'Regionlara genişlənmədən əvvəl cavab verməli olduğunuz 7 sual.',
    tag: 'Strategy',
    date: '21 Oct 2026',
    read: 7,
    art: 4,
  },
  {
    title: 'Reducing costs without cutting quality',
    excerpt: 'Xərcləri azaltmağın keyfiyyətə zərər verməyən yolları.',
    tag: 'Finance',
    date: '09 Oct 2026',
    read: 5,
    art: 1,
  },
]

function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setState('error')
    setState('loading')
    timer.current = window.setTimeout(() => setState('done'), 1100)
  }

  return (
    <div className="rounded-3xl bg-preview-accent p-6 text-preview-accent-fg @3xl:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {state === 'done' ? (
          <motion.p
            key="done"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 font-display text-lg font-semibold"
            role="status"
          >
            <CheckCircle2 className="size-6" /> Abunə oldunuz! Yeni yazılar e-poçtunuza gələcək.
          </motion.p>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={submit}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-4 @3xl:flex-row @3xl:items-center @3xl:justify-between"
          >
            <div>
              <h3 className="font-display text-2xl font-semibold">Get insights monthly</h3>
              <p className="mt-1 text-sm opacity-75">
                Ayda bir dəfə — ən faydalı məqalələr, spam yoxdur.
              </p>
            </div>
            <div className="flex w-full max-w-md flex-col gap-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (state === 'error') setState('idle')
                  }}
                  placeholder="E-poçt ünvanınız"
                  aria-label="Email"
                  aria-invalid={state === 'error'}
                  className={cn(
                    'min-w-0 flex-1 rounded-full border-2 bg-white/70 px-4 py-2.5 text-sm outline-none focus:bg-white',
                    state === 'error' ? 'border-red-500' : 'border-transparent',
                  )}
                />
                <MiniButton type="submit" variant="dark" disabled={state === 'loading'}>
                  {state === 'loading' ? <Loader2 className="animate-spin" /> : 'Subscribe'}
                </MiniButton>
              </div>
              {state === 'error' && (
                <p className="pl-4 text-xs text-red-700" role="alert">
                  Düzgün e-poçt daxil edin.
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

export function BlogPreview({ page, navigate }: PreviewProps) {
  const [tag, setTag] = useState<(typeof tags)[number]>('All')
  const visible = posts.filter((p) => tag === 'All' || p.tag === tag)
  const [featured, ...rest] = visible

  return (
    <>
      <MiniPageHeader
        crumbs={[{ label: 'Home', pageId: 'home' }, { label: page.title }]}
        title="Insights & news"
        lead="Biznes, maliyyə və idarəetmə mövzusunda praktik məqalələr və şirkət xəbərləri."
        onCrumb={navigate}
      />
      <MiniSection>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter posts">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(t)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                tag === t
                  ? 'border-preview-fg bg-preview-fg text-white'
                  : 'border-preview-border text-preview-fg-muted hover:border-preview-fg hover:text-preview-fg',
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tag}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {featured && (
              <button
                type="button"
                onClick={() => navigate('article')}
                className="group mb-8 grid w-full gap-5 text-left @3xl:grid-cols-2 @3xl:items-center"
              >
                <div className="overflow-hidden rounded-3xl">
                  <Art
                    index={featured.art}
                    className="aspect-[16/10] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <span className="rounded-full bg-preview-muted px-2.5 py-1 text-[11px] font-medium">
                    {featured.tag}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold group-hover:underline group-hover:underline-offset-4 @3xl:text-3xl">
                    {featured.title}
                  </h3>
                  <p className="mt-2 text-sm text-preview-fg-muted">{featured.excerpt}</p>
                  <p className="mt-4 flex items-center gap-3 text-xs text-preview-fg-muted">
                    {featured.date}
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {featured.read} min read
                    </span>
                  </p>
                </div>
              </button>
            )}
            <div className="grid gap-6 @2xl:grid-cols-2 @4xl:grid-cols-3">
              {rest.map((p) => (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => navigate('article')}
                  className="group text-left"
                >
                  <div className="overflow-hidden rounded-2xl">
                    <Art
                      index={p.art}
                      className="aspect-[16/10] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-xs text-preview-fg-muted">
                    {p.tag} · {p.date}
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold">{p.title}</h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium">
                    Read{' '}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </MiniSection>
      <MiniSection className="pt-0">
        <Newsletter />
      </MiniSection>
    </>
  )
}
