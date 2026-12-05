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

export const PROJECTS: SampleProject[] = [
  {
    slug: 'arena-dev-tribun-bayragi',
    title: 'Arena Stadyumu Dev Tribün Bayrağı',
    client: 'Arena Stadyumu',
    year: '2026',
    text: 'Açılış maçı için 60 × 40 m dikişli dev tribün bayrağı; tasarım, üretim ve tribün provası.',
    tags: ['stadyum-projeleri', 'bayraklar', 'dev-tribun-bayraklari'],
    size: '60 × 40 m',
    material: 'Raşel kumaş, alev yürütmez',
    quantity: '1 adet',
    art: 0,
    icon: Trophy,
  },
  {
    slug: 'kartal-sk-taraftar-paketi',
    title: 'Kartal SK Taraftar Paketi',
    client: 'Kartal Spor Kulübü',
    year: '2026',
    text: 'Yeni sezon için el bayrağı, atkı ve tişörtten oluşan taraftar ürün serisi.',
    tags: ['kulup-projeleri', 'taraftar-bayraklari', 'atki-sal', 'tekstil'],
    size: 'Çeşitli',
    material: 'Saten, örme atkı, penye',
    quantity: '12.000 adet',
    art: 3,
    icon: Shirt,
  },
  {
    slug: 'liman-holding-gonder',
    title: 'Liman Holding Gönder Bayrakları',
    client: 'Liman Holding',
    year: '2026',
    text: 'Genel merkez ve 14 şube için gönder bayrakları ve fiberglass direk yenileme.',
    tags: ['kurumsal-projeler', 'gonder-sutun-bayraklari', 'bayrak-direkleri'],
    size: '150 × 225 cm',
    material: 'Polyester, UV dayanımlı',
    quantity: '90 adet',
    art: 2,
    icon: Building2,
  },
  {
    slug: 'uluslararasi-zirve',
    title: 'Uluslararası Zirve Bayrak Takımı',
    client: 'Bölgesel Ekonomi Zirvesi',
    year: '2025',
    text: '42 ülkenin masa ve salon bayrakları; protokol düzenine göre etiketlenmiş teslimat.',
    tags: ['ulke-bayraklari', 'masa-bayraklari', 'ofis-makam-bayraklari', 'organizasyon-fuar'],
    size: '15 × 22 cm / 100 × 150 cm',
    material: 'Saten, saçaklı',
    quantity: '168 adet',
    art: 5,
    icon: Landmark,
  },
  {
    slug: 'ege-fuari-stand',
    title: 'Ege Fuarı Stand Giydirme',
    client: 'Ege Fuarcılık',
    year: '2025',
    text: '320 m² stand için kumaş baskı duvarlar, roll-up’lar ve yönlendirme tabelaları.',
    tags: ['organizasyon-fuar', 'kumas-baski', 'roll-up-display', 'reklam-dijital-baski'],
    size: '320 m²',
    material: 'Süblimasyon kumaş, alüminyum çerçeve',
    quantity: '1 stand',
    art: 4,
    icon: Presentation,
  },
  {
    slug: 'avm-cephe-giydirme',
    title: 'Merkez AVM Cephe Giydirme',
    client: 'Merkez AVM',
    year: '2025',
    text: 'Yılbaşı kampanyası için 1.200 m² mesh branda cephe giydirmesi ve montajı.',
    tags: ['arac-bina-giydirme', 'branda-vinil-baski', 'reklam-dijital-baski', 'kurumsal-projeler'],
    size: '1.200 m²',
    material: 'Mesh branda',
    quantity: '6 panel',
    art: 1,
    icon: Store,
  },
  {
    slug: 'belediye-flama',
    title: 'Belediye Cadde Flamaları',
    client: 'Şehir Belediyesi',
    year: '2025',
    text: 'Milli bayramlar için ana caddelere 4 km ipe dizili flama ve Türk bayrağı süslemesi.',
    tags: ['flama-susleme-bayraklari', 'turk-ataturk-bayraklari', 'kurumsal-projeler'],
    size: '4 km',
    material: 'Polyester',
    quantity: '8.000 adet',
    art: 3,
    icon: FlagTriangleRight,
  },
  {
    slug: 'mavi-yildiz-saha-seti',
    title: 'Mavi Yıldız Saha Bayrak Seti',
    client: 'Mavi Yıldız SK',
    year: '2024',
    text: 'Köşe, orta saha ve hakem bayraklarından oluşan lisanslı saha seti.',
    tags: ['orta-saha-kose-bayraklari', 'stadyum-projeleri', 'kulup-projeleri'],
    size: 'Standart saha ölçüleri',
    material: 'Esnek fiberglass, kumaş',
    quantity: '3 set',
    art: 0,
    icon: Flag,
  },
  {
    slug: 'kurumsal-hediye-seti',
    title: 'Yıl Sonu Kurumsal Hediye Seti',
    client: 'Atlas Lojistik',
    year: '2024',
    text: 'Logolu kalem, USB, kupa ve atkıdan oluşan 500 kişilik hediye kutusu.',
    tags: ['kurumsal-hediye', 'tekstil', 'promosyon-taraftar-urunleri'],
    size: 'Kutu set',
    material: 'Karışık',
    quantity: '500 set',
    art: 2,
    icon: Gift,
  },
]

export const REFERENCES = [
  { name: 'Arena Stadyumu', sector: 'Spor' },
  { name: 'Kartal SK', sector: 'Spor' },
  { name: 'Mavi Yıldız SK', sector: 'Spor' },
  { name: 'Liman Holding', sector: 'Kurumsal' },
  { name: 'Atlas Lojistik', sector: 'Kurumsal' },
  { name: 'Merkez AVM', sector: 'Kurumsal' },
  { name: 'Şehir Belediyesi', sector: 'Kamu' },
  { name: 'Bölge Valiliği', sector: 'Kamu' },
  { name: 'Ege Fuarcılık', sector: 'Etkinlik' },
  { name: 'Ekonomi Zirvesi', sector: 'Etkinlik' },
  { name: 'Delta Enerji', sector: 'Kurumsal' },
  { name: 'Gençlik Kupası', sector: 'Spor' },
] as const

export const TESTIMONIALS = [
  {
    quote:
      'Açılış maçındaki dev bayrak tam zamanında ve kusursuz geldi. Tribün provasında bile yanımızdaydılar.',
    name: 'Murat Demir',
    role: 'Operasyon Müdürü, Arena Stadyumu',
  },
  {
    quote:
      '14 şubenin bayraklarını tek seferde yenilediler. Renkler bir yıl sonra bile ilk günkü gibi.',
    name: 'Elif Kaya',
    role: 'Kurumsal İletişim, Liman Holding',
  },
  {
    quote:
      'Taraftar ürünlerinde hem hız hem kalite istiyorduk; sezon başına yetişen tek tedarikçi oldular.',
    name: 'Can Aydın',
    role: 'Pazarlama Sorumlusu, Kartal SK',
  },
]

/** Projects tagged with any of the given page ids. */
export function projectsFor(ids: string[]): SampleProject[] {
  return PROJECTS.filter((p) => p.tags.some((t) => ids.includes(t)))
}

export const WHATSAPP_NUMBER = '+994 50 000 00 00'

/** Title of the first tag that is a sitemap page, e.g. "Stadyum Projeleri". */
export function primaryCategory(p: SampleProject) {
  return findPage(p.tags[0])?.title ?? ''
}
