import {
  Building2,
  Flag,
  FlagTriangleRight,
  Gift,
  Landmark,
  Presentation,
  Shirt,
  Store,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import { findPage } from './site'

/**
 * Sample content shared by the mockups. Projects carry `tags` (sitemap page
 * ids), the same way the real CMS will: one project entry shows up on every
 * category page it is tagged with.
 */
export interface SampleProject {
  slug: string
  title: string
  client: string
  year: string
  text: string
  tags: string[]
  size: string
  material: string
  quantity: string
  art: number
  icon: LucideIcon
}

/** Shown where kilavuzgorsel.com.tr gives no detail; Kılavuz will supply the real value. */
export const SAMPLE = 'Örnek'

/**
 * The first two projects are real (from kilavuzgorsel.com.tr); their details
 * are not published, so those fields read SAMPLE. The rest are sample
 * projects with neutral client names.
 */
export const PROJECTS: SampleProject[] = [
  {
    slug: 'sampiyonlar-koprusu-bayragi',
    title: 'Şampiyonlar Köprüsü Bayrağı',
    client: SAMPLE,
    year: '',
    text: 'Şampiyonlar Köprüsü bayrağı Kılavuz Görsel Çözümler’den. Ölçü, malzeme ve süreç bilgileri örnektir.',
    tags: ['bayraklar'],
    size: SAMPLE,
    material: SAMPLE,
    quantity: SAMPLE,
    art: 1,
    icon: Flag,
  },
  {
    slug: 'turkiye-cebelitarik-stadyum-markalamasi',
    title: 'Türkiye–Cebelitarık Maçı Stadyum Markalaması',
    client: 'Türkiye Milli Futbol Takımı',
    year: '',
    text: 'Türkiye–Cebelitarık maçında stadyumun reklam ve markalama uygulamaları; maç öncesi TRT’de reklam yayınlandı.',
    tags: ['stadyum-projeleri', 'stadyum-uygulamalari', 'reklam-dijital-baski'],
    size: SAMPLE,
    material: SAMPLE,
    quantity: SAMPLE,
    art: 0,
    icon: Trophy,
  },
  {
    slug: 'stadyum-dev-bayrak',
    title: 'Stadyum Dev Tribün Bayrağı',
    client: 'Örnek Müşteri',
    year: SAMPLE,
    text: 'Açılış maçı için dikişli dev tribün bayrağı; tasarım, üretim ve tribün provası.',
    tags: ['stadyum-projeleri', 'dev-bayraklar'],
    size: SAMPLE,
    material: SAMPLE,
    quantity: SAMPLE,
    art: 5,
    icon: Trophy,
  },
  {
    slug: 'kulup-taraftar-paketi',
    title: 'Kulüp Taraftar Paketi',
    client: 'Örnek Müşteri',
    year: SAMPLE,
    text: 'Yeni sezon için taraftar bayrağı, atkı ve tişörtten oluşan taraftar ürün serisi.',
    tags: ['kulup-projeleri', 'taraftar-bayraklari', 'atki', 't-shirt'],
    size: SAMPLE,
    material: SAMPLE,
    quantity: SAMPLE,
    art: 3,
    icon: Shirt,
  },
  {
    slug: 'kurumsal-gonder-bayraklari',
    title: 'Kurumsal Gönder Bayrakları',
    client: 'Örnek Müşteri',
    year: SAMPLE,
    text: 'Genel merkez ve şubeler için gönder bayrakları ve fiberglass direk yenileme.',
    tags: ['kurumsal-projeler', 'gonder-bayraklari', 'bayrak-direkleri'],
    size: SAMPLE,
    material: SAMPLE,
    quantity: SAMPLE,
    art: 2,
    icon: Building2,
  },
  {
    slug: 'zirve-bayrak-takimi',
    title: 'Uluslararası Zirve Bayrak Takımı',
    client: 'Örnek Müşteri',
    year: SAMPLE,
    text: 'Katılımcı ülkelerin masa ve makam bayrakları; protokol düzenine göre etiketlenmiş teslimat.',
    tags: ['ulke-bayraklari', 'masa-bayraklari', 'makam-bayraklari', 'organizasyon-fuar'],
    size: SAMPLE,
    material: SAMPLE,
    quantity: SAMPLE,
    art: 6,
    icon: Landmark,
  },
  {
    slug: 'fuar-standi-giydirme',
    title: 'Fuar Standı Giydirme',
    client: 'Örnek Müşteri',
    year: SAMPLE,
    text: 'Fuar standı için dijital baskı duvarlar, display ürünler ve yönlendirme tabelaları.',
    tags: ['organizasyon-fuar', 'display-urunler', 'dijital-baski', 'reklam-dijital-baski'],
    size: SAMPLE,
    material: SAMPLE,
    quantity: SAMPLE,
    art: 4,
    icon: Presentation,
  },
  {
    slug: 'cephe-giydirme',
    title: 'Dış Cephe Dijital Baskı',
    client: 'Örnek Müşteri',
    year: SAMPLE,
    text: 'Kampanya dönemi için dış cephe dijital baskı uygulaması ve montajı.',
    tags: ['dijital-baski', 'reklam-dijital-baski', 'kurumsal-projeler'],
    size: SAMPLE,
    material: SAMPLE,
    quantity: SAMPLE,
    art: 1,
    icon: Store,
  },
  {
    slug: 'cadde-flamalari',
    title: 'Cadde Flamaları ve Süsleme',
    client: 'Örnek Müşteri',
    year: SAMPLE,
    text: 'Milli bayramlar için ana caddelere flama, Türk bayrağı ve süsleme bayrakları.',
    tags: ['flamalar', 'susleme-bayraklari', 'turk-bayragi', 'kurumsal-projeler'],
    size: SAMPLE,
    material: SAMPLE,
    quantity: SAMPLE,
    art: 3,
    icon: FlagTriangleRight,
  },
  {
    slug: 'kurumsal-hediye-seti',
    title: 'Yıl Sonu Kurumsal Hediye Seti',
    client: 'Örnek Müşteri',
    year: SAMPLE,
    text: 'VIP kalem, USB flash bellek, mug ve atkıdan oluşan kurumsal hediye kutusu.',
    tags: ['promosyon-taraftar-urunleri', 'vip-kalem', 'usb-flash-bellek', 'mug'],
    size: SAMPLE,
    material: SAMPLE,
    quantity: SAMPLE,
    art: 2,
    icon: Gift,
  },
]

/** Real references from kilavuzgorsel.com.tr. No logo files: shown as name cards. */
export const REFERENCES = [
  { name: 'Türkiye Milli Futbol Takımı', sector: 'Spor', role: 'Çözüm ortağı ve destekçi' },
  { name: 'Vodafone', sector: 'Kurumsal', role: 'Resmi tedarikçi ve çözüm ortağı' },
  { name: 'Shell', sector: 'Kurumsal', role: 'Resmi tedarikçi ve çözüm ortağı' },
  { name: 'Nissan', sector: 'Kurumsal', role: 'Resmi tedarikçi ve çözüm ortağı' },
] as const

/** Sample quotes: no customer reviews are published, so no names are shown. */
export const TESTIMONIAL_CAPTION = 'Müşteri yorumu · örnek'

export const TESTIMONIALS = [
  'Açılış maçındaki dev bayrak tam zamanında ve kusursuz geldi. Tribün provasında bile yanımızdaydılar.',
  'Şubelerimizin bayraklarını tek seferde yenilediler. Renkler bir yıl sonra bile ilk günkü gibi.',
  'Taraftar ürünlerinde hem hız hem kalite istiyorduk; sezon başına yetiştiler.',
]

/** Contact details from kilavuzgorsel.com.tr. */
export const CONTACT = {
  phone: '+90 212 324 75 75',
  fax: '+90 212 324 75 79',
  hours: 'Pazartesi – Cuma, 08:00 – 18:00',
  offices: [
    {
      name: 'İstanbul — Genel Merkez',
      address:
        'Seyrantepe Mahallesi, Cihan Sokak, Kılavuz İş Merkezi No: 9, Seyrantepe / Kağıthane / İstanbul',
      phone: '+90 212 324 75 75',
    },
    {
      name: 'Azerbaycan Şubesi — Bakü',
      address:
        'Ziya Bünyadov pr., Nərimanov r-nu, Kondelen 10. küçə, 2036. məhəllə, Bina 1B, Mənzil 11',
      phone: '[doğrulanacak]',
    },
    {
      name: 'Danimarka Şubesi — Kopenhag',
      address: 'Sirgraesvej 72 1.TH, 2770 Kastrup, Copenhagen / Denmark',
      phone: '+45 23 23 24 35',
    },
  ],
  social: [
    { label: 'Instagram', handle: '@kilavuzgorselcozumler' },
    { label: 'LinkedIn', handle: 'kilavuzgorselcozumler' },
    { label: 'X', handle: '@kilavuzgorsel' },
    { label: 'Facebook', handle: '@KilavuzBayrak' },
  ],
} as const

/**
 * Photos from kilavuzgorsel.com.tr (1600 × 1600, 2019, with their watermark).
 * Higher-resolution originals will be requested for the real site.
 */
export const PHOTOS = {
  flagsShell: '/kilavuz/bayrak-shell.jpg',
  flagsNissan: '/kilavuz/bayrak-nissan.jpg',
  operator: '/kilavuz/uretim-operator.jpg',
  printer: '/kilavuz/dijital-baski.jpg',
} as const

/** Photos per product group; groups without one keep the gradient. */
export const GROUP_PHOTOS: Record<string, string[]> = {
  bayraklar: [PHOTOS.flagsNissan, PHOTOS.flagsShell],
  'bayrak-direkleri': [PHOTOS.flagsShell, PHOTOS.flagsNissan],
  'reklam-dijital-baski': [PHOTOS.printer, PHOTOS.operator],
}

/** Projects tagged with any of the given page ids. */
export function projectsFor(ids: string[]): SampleProject[] {
  return PROJECTS.filter((p) => p.tags.some((t) => ids.includes(t)))
}


/** Title of the first tag that is a sitemap page, e.g. "Stadyum Projeleri". */
export function primaryCategory(p: SampleProject) {
  return findPage(p.tags[0])?.title ?? ''
}
