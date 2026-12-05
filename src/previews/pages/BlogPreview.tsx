import { useEffect, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, CheckCircle2, Clock, Loader2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useFrameOverlay } from '../frame-overlay'
import { Art } from '../kit/art'
import { crumbsFor } from '../kit/site'
import { MiniButton, MiniPageHeader, MiniSection } from '../kit/ui'
import type { PreviewProps } from '../types'

const tags = ['Tümü', 'Rehber', 'Malzeme', 'Baskı', 'Haberler'] as const

interface Post {
  title: string
  excerpt: string
  tag: (typeof tags)[number]
  date: string
  read: number
  art: number
}

const posts: Post[] = [
  {
    title: 'Bayrak ölçüleri rehberi: hangi alan için hangi ölçü?',
    excerpt:
      'Gönder yüksekliğine, makam odasına ve tribüne göre doğru bayrak ölçüsünü seçmenin yolu.',
    tag: 'Rehber',
    date: '28 Kasım 2026',
    read: 6,
    art: 0,
  },
  {
    title: 'Raşel mi, saten mi? Bayrak kumaşı seçimi',
    excerpt: 'İç ve dış mekânda hangi kumaşın daha uzun ömürlü olduğunu karşılaştırdık.',
    tag: 'Malzeme',
    date: '19 Kasım 2026',
    read: 5,
    art: 3,
  },
  {
    title: 'Fiberglass direk mi, çelik direk mi?',
    excerpt: 'Rüzgâr yükü, bakım ve maliyet açısından iki direk türünün artı ve eksileri.',
    tag: 'Malzeme',
    date: '04 Kasım 2026',
    read: 7,
    art: 2,
  },
  {
    title: 'Fuar standı için 5 baskı ipucu',
    excerpt: 'Roll-up’tan kumaş duvara: standınızın uzaktan fark edilmesini sağlayan detaylar.',
    tag: 'Baskı',
    date: '21 Ekim 2026',
    read: 4,
    art: 4,
  },
  {
    title: 'Yeni süblimasyon hattımız devrede',
    excerpt: 'Günlük kumaş baskı kapasitemizi iki katına çıkaran yeni makinemiz çalışmaya başladı.',
    tag: 'Haberler',
    date: '09 Ekim 2026',
    read: 3,
    art: 1,
  },
]

function Reader({ post, onClose }: { post: Post; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="absolute inset-0 flex justify-end bg-preview-dark/60 backdrop-blur-sm"
    >
      <motion.article
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={post.title}
        className="h-full w-full max-w-xl overflow-y-auto bg-preview-surface text-preview-fg shadow-2xl"
      >
        <div className="relative">
          <Art index={post.art} className="aspect-[16/9]" />
          <button
            type="button"
            aria-label="Kapat"
            onClick={onClose}
            className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-white/90 hover:bg-white"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="p-6 @3xl:p-8">
          <p className="text-xs text-preview-fg-muted">
            {post.tag} · {post.date} · {post.read} dk okuma
          </p>
          <h2 className="mt-2 font-display text-2xl leading-tight font-semibold">{post.title}</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-preview-fg/85">{post.excerpt}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-preview-fg/85">
            Yazının tamamı bu alanda yer alacak: ara başlıklar, ölçü tabloları, görseller ve ilgili
            ürün kategorilerine bağlantılar. Rehber yazıları kategori sayfalarına trafik çekmek için
            SEO odaklı hazırlanır.
          </p>
          <blockquote className="my-6 border-l-4 border-preview-accent pl-4 font-display text-lg">
            “Doğru ölçü ve doğru kumaş, bayrağın ömrünü iki katına çıkarır.”
          </blockquote>
          <ul className="list-disc space-y-1.5 pl-5 text-[15px] text-preview-fg/85">
            <li>Kullanım alanına göre ölçü tablosu</li>
            <li>İç ve dış mekân için kumaş önerileri</li>
            <li>Bakım ve temizlik ipuçları</li>
          </ul>
        </div>
      </motion.article>
    </motion.div>
  )
}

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
            <CheckCircle2 className="size-6" /> Abone oldunuz! Yeni rehberler e-postanıza gelecek.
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
              <h3 className="font-display text-2xl font-semibold">Rehberleri kaçırmayın</h3>
              <p className="mt-1 text-sm opacity-75">Ayda bir e-posta, spam yok.</p>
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
                  placeholder="E-posta adresiniz"
                  aria-label="E-posta"
                  aria-invalid={state === 'error'}
                  className={cn(
                    'min-w-0 flex-1 rounded-full border-2 bg-white/70 px-4 py-2.5 text-sm outline-none focus:bg-white',
                    state === 'error' ? 'border-red-500' : 'border-transparent',
                  )}
                />
                <MiniButton type="submit" variant="dark" disabled={state === 'loading'}>
                  {state === 'loading' ? <Loader2 className="animate-spin" /> : 'Abone ol'}
                </MiniButton>
              </div>
              {state === 'error' && (
                <p className="pl-4 text-xs text-red-700" role="alert">
                  Geçerli bir e-posta adresi girin.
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
  const [tag, setTag] = useState<(typeof tags)[number]>('Tümü')
  const [reading, setReading] = useState<Post | null>(null)
  const overlay = useFrameOverlay()
  const visible = posts.filter((p) => tag === 'Tümü' || p.tag === tag)
  const [featured, ...rest] = visible

  return (
    <>
      <MiniPageHeader
        crumbs={crumbsFor(page)}
        title="Blog / Rehber"
        lead="Bayrak ölçüleri, malzeme seçimi ve baskı teknikleri üzerine pratik rehberler ve şirket haberleri."
        onCrumb={navigate}
      />
      <MiniSection>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Yazıları filtrele">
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
                onClick={() => setReading(featured)}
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
                      {featured.read} dk okuma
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
                  onClick={() => setReading(p)}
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
                    Oku{' '}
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

      {overlay &&
        createPortal(
          <AnimatePresence>
            {reading && <Reader post={reading} onClose={() => setReading(null)} />}
          </AnimatePresence>,
          overlay,
        )}
    </>
  )
}
