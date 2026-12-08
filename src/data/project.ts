/**
 * ─────────────────────────────────────────────────────────────────────────
 *  PROJECT CONFIG — the only file you edit for a new client proposal.
 *
 *  Language: everything the client reads is Turkish.
 *  Money is entered as plain numbers in `client.currency` (default AZN).
 *  Each phase lists its priced items in `payments`; the phase total is their
 *  sum and `advancePercent` of it is paid up front, the rest at delivery.
 * ─────────────────────────────────────────────────────────────────────────
 */
import { getPaymentSchedule, summarizePricing, validateProject } from '@/lib/pricing'
import type { ProjectConfig, SitemapPage } from './types'

export type * from './types'

/** Portfolio category / sub-category page (all share one template). */
function category(
  parentPath: string,
  id: string,
  title: string,
  description: string,
  extra: Partial<SitemapPage> = {},
): SitemapPage {
  const slug = extra.path ?? `${parentPath}/${id}`
  return { id, title, description, previewId: 'portfolio-category', ...extra, path: slug }
}

const P = '/portfolyo'
const BAYRAK = `${P}/bayraklar`
const DIREK = `${P}/bayrak-direkleri`
const BASKI = `${P}/reklam-dijital-baski`
const PROMO = `${P}/promosyon-taraftar-urunleri`

/** Promosyon alt kategorileri (kilavuzgorsel.com.tr ürün listesiyle aynı sırada). */
const PROMO_ITEMS: [string, string][] = [
  ['vip-kalem', 'VIP Kalem'],
  ['usb-flash-bellek', 'USB Flash Bellek'],
  ['powerbank', 'Powerbank'],
  ['mug', 'Mug'],
  ['t-shirt', 'T-Shirt'],
  ['sweatshirt', 'Sweatshirt'],
  ['atki', 'Atkı'],
  ['sapka', 'Şapka'],
  ['mont-yelek', 'Mont / Yelek'],
  ['eldiven', 'Eldiven'],
  ['canta', 'Çanta'],
  ['masa-ortusu', 'Masa Örtüsü'],
]

export const project: ProjectConfig = {
  client: {
    name: 'Kılavuz Görsel Çözümler',
    logo: '/logos/kilavuz.png',
    brandName: 'Kılavuz',
    domain: 'kilavuzgorsel.com.tr',
    projectName: 'Marka, Strateji & Web',
    summary:
      'Kılavuz ve Duvar Kağıdı için 2 marka kitabı, 2 pazarlama stratejisi, Türkçe ve Azerbaycanca 1 web sitesi ve 2 pilot video paketi. Hepsi, her biri teslim toplantısıyla kapanan 3 aşamada.',
    date: '2026-12-05',
    validUntil: '2026-12-19',
    currency: 'AZN',
  },

  agency: {
    name: 'Chizzgy Studio',
    tagline: 'Yaratıcı video ve web stüdyosu',
    email: 'admin@chizzgy.com',
    phone: '+994 50 497 49 92',
    whatsapp: '+90 531 487 49 92',
    website: 'www.chizzgy.com',
    address: 'Azerbaijan, Baku, Almaz Park, Hasan Majidov 14',
    addressUrl:
      'https://www.google.com/maps/search/?api=1&query=Azerbaijan+Baku+Almaz+Park+Hasan+Majidov+14',
    instagram: '@chizzgy',
    linkedin: 'https://www.linkedin.com/company/chizzgy/',
    contactPerson: 'Chizzgy Ekibi',
    contactRole: 'Proje Yöneticisi',
  },

  roadmap: {
    phases: [
      {
        id: 'phase-1',
        label: 'Aşama 1',
        title: 'Marka & Strateji Temeli',
        headline: ['Marka ve', 'strateji.'],
        characters: ['green'],
        description:
          'İki marka için marka kitabı ve pazarlama stratejisi hazırlanır. Web sitesinin site haritası, sayfa iskeletleri ve metinleri bu temelin üzerine kurulur.',
        gate: 'Sözleşme imzası',
        startEvent: 'Sözleşme imzası',
        delivery: { title: 'Aşama 1 teslim toplantısı', text: 'Teslim tutanağı' },
        payments: [
          { title: 'Marka Kitabı 1 — Kılavuz', price: 2689 },
          { title: 'Marka Kitabı 2 — Duvar Kağıdı', price: 2285 },
          { title: 'Pazarlama Stratejisi 1 — Kılavuz', price: 1075 },
          { title: 'Pazarlama Stratejisi 2 — Duvar Kağıdı', price: 914 },
          {
            title: 'Web Sitesi Planı',
            description: 'Site haritası, sayfa iskeletleri ve metinler',
            price: 997,
          },
        ],
        advancePercent: 50,
      },
      {
        id: 'phase-2',
        label: 'Aşama 2',
        title: 'Tasarım, Altyapı & Prodüksiyon',
        headline: ['Tasarım, altyapı', 'prodüksiyon.'],
        characters: ['orange', 'pink'],
        description:
          'Onaylanan marka kimliğiyle site tasarlanır ve altyapısı kurulur. Pilot videolarla da görsel dil sahada denenir.',
        gate: 'Aşama 2 başlangıcı',
        startEvent: 'Aşama 2 başlangıcı',
        delivery: {
          title: 'Aşama 2 teslim toplantısı',
          text: 'Teslim tutanağı',
        },
        payments: [
          { title: 'Pilot Video Paketi 1 — Kılavuz', price: 1290 },
          { title: 'Pilot Video Paketi 2 — Duvar Kağıdı', price: 1160 },
          { title: 'Web Sitesi Tasarımı', price: 1076 },
          { title: 'Web Sitesi Altyapısı', price: 1614 },
        ],
        advancePercent: 50,
      },
      {
        id: 'phase-3',
        label: 'Aşama 3',
        title: 'Tamamlama & Yayın',
        headline: ['Tamamlama', 've yayın.'],
        characters: ['blue'],
        description:
          'Site tamamlanır, test edilir ve yayına alınır. Ziyaretçi ölçümü ve Google kaydı yapılarak teslim edilir.',
        gate: 'Aşama 3 başlangıcı',
        startEvent: 'Aşama 3 başlangıcı',
        delivery: {
          title: 'Aşama 3 teslim toplantısı',
          text: 'Teslim tutanağı + yayın planı',
        },
        payments: [
          {
            title: 'Web Sitesinin Tamamlanması ve Yayını',
            description:
              'Türkçe ve Azerbaycanca yayında, Google’da bulunabilen, telefonda hızlı açılan site; test ve yayın dahil.',
            price: 5290,
          },
        ],
        advancePercent: 50,
      },
    ],
  },

  sitemap: {
    // Teklifte geçen sayfa sayısı. Gerçek kategori listesiyle site 53 sayfa;
    // fiyat kararı verilene kadar teklifteki 40 sabit tutuluyor.
    quotedPageCount: 40,
    pages: [
      {
        id: 'home',
        title: 'Ana Sayfa',
        path: '/',
        description:
          'Ziyaretçinin ilk karşılaştığı sayfa: öne çıkan ürün grupları, seçili projeler, referanslar ve teklif çağrısı.',
        previewId: 'home',
        featured: true,
        screenshots: [
          {
            src: '/inspiration/home-hero.svg',
            alt: 'Büyük başlıklı hero alanı',
            caption: 'Büyük başlık ve net çağrı butonu',
          },
          {
            src: '/inspiration/home-grid.svg',
            alt: 'Ürün grupları için kart düzeni',
            caption: 'Ürün grupları için kart düzeni',
          },
          {
            src: '/inspiration/home-stats.svg',
            alt: 'Rakamlarla sonuçlar bandı',
            caption: 'Rakamlarla güven bandı',
          },
        ],
      },
      {
        id: 'kurumsal',
        title: 'Kurumsal',
        path: '/kurumsal',
        description:
          'Şirketi tanıtan bölüm: hikâye, üretim gücü, belgeler, çalışma süreci ve kariyer.',
        previewId: 'corporate',
        children: [
          {
            id: 'hakkimizda',
            title: 'Hakkımızda',
            path: '/kurumsal/hakkimizda',
            description: 'Şirketin hikâyesi, vizyonu, değerleri ve kilometre taşları.',
            previewId: 'corporate',
          },
          {
            id: 'uretim-kapasite',
            title: 'Üretim & Kapasite',
            path: '/kurumsal/uretim-kapasite',
            description: 'Makine parkı, günlük üretim kapasitesi ve tesis bilgileri.',
            previewId: 'corporate',
          },
          {
            id: 'sertifikalar',
            title: 'Sertifikalar',
            path: '/kurumsal/sertifikalar',
            description: 'Kalite, çevre ve malzeme belgeleri; büyütülerek incelenebilir.',
            previewId: 'corporate',
          },
          {
            id: 'calisma-surecimiz',
            title: 'Çalışma Sürecimiz',
            path: '/kurumsal/calisma-surecimiz',
            description: 'Tekliften teslimata kadar adım adım iş akışı.',
            previewId: 'corporate',
          },
          {
            id: 'kariyer',
            title: 'Kariyer',
            path: '/kurumsal/kariyer',
            description: 'Açık pozisyonlar ve başvuru bilgileri.',
            previewId: 'corporate',
          },
        ],
      },
      {
        id: 'portfolyo',
        title: 'Portfolyo',
        path: P,
        description:
          'Sitenin kalbi. Her kategori sayfası hem “ürün sayfası” (SEO için) hem de o kategoride yapılan projelerin galerisi olarak çalışır.',
        previewId: 'portfolio',
        featured: true,
        children: [
          category(
            P,
            'bayraklar',
            'Bayraklar',
            'Tüm bayrak türleri: Türk bayrağından makam ve masa bayraklarına, dev bayraklardan taraftar bayraklarına.',
            {
              group: 'products',
              featured: true,
              children: [
                category(
                  BAYRAK,
                  'turk-bayragi',
                  'Türk Bayrağı',
                  'Farklı kullanım alanları ve ölçüler için Türk bayrakları.',
                ),
                category(
                  BAYRAK,
                  'ataturk-bayraklari',
                  'Atatürk Bayrakları',
                  'Kurumlar, okullar ve törenler için Atatürk bayrakları.',
                ),
                category(
                  BAYRAK,
                  'gonder-bayraklari',
                  'Gönder Bayrakları',
                  'Bina önü ve gönderler için dış mekân bayrakları.',
                ),
                category(
                  BAYRAK,
                  'plaj-bayraklari',
                  'Plaj Bayrakları',
                  'Etkinlik, mağaza önü ve açık alanlar için plaj bayrakları.',
                ),
                category(
                  BAYRAK,
                  'makam-bayraklari',
                  'Makam Bayrakları',
                  'Makam odaları ve toplantı salonları için bayraklar.',
                ),
                category(
                  BAYRAK,
                  'flamalar',
                  'Flamalar',
                  'Cadde, açılış ve etkinlikler için flamalar.',
                ),
                category(
                  BAYRAK,
                  'masa-bayraklari',
                  'Masa Bayrakları',
                  'Toplantı ve protokol masaları için masa bayrakları.',
                ),
                category(
                  BAYRAK,
                  'dev-bayraklar',
                  'Dev Bayraklar',
                  'Stadyum, meydan ve özel günler için büyük ölçekli bayraklar.',
                ),
                category(
                  BAYRAK,
                  'orta-saha-bayraklari',
                  'Orta Saha Bayrakları',
                  'Saha seremonileri için orta saha bayrakları.',
                ),
                category(
                  BAYRAK,
                  'susleme-bayraklari',
                  'Süsleme Bayrakları',
                  'Bayram, tören ve açılışlar için süsleme bayrakları.',
                ),
                category(
                  BAYRAK,
                  'taraftar-bayraklari',
                  'Taraftar Bayrakları',
                  'Kulüpler ve taraftar grupları için bayraklar.',
                ),
                category(
                  BAYRAK,
                  'takdim-bayraklari',
                  'Takdim Bayrakları',
                  'Tören ve ziyaretlerde takdim edilen bayraklar.',
                ),
                category(
                  BAYRAK,
                  'ulke-bayraklari',
                  'Ülke Bayrakları',
                  'Dünya ülkelerinin bayrakları; zirve ve fuarlar için.',
                ),
              ],
            },
          ),
          category(
            P,
            'bayrak-direkleri',
            'Bayrak Direkleri (Fiberglass)',
            'Kaliteli üreticilerden ithal edilip Kılavuz markasıyla sunulan fiberglass bayrak direkleri.',
            {
              group: 'products',
              children: [
                category(
                  DIREK,
                  'yukseltilebilir-sancak-kollu',
                  'Yükseltilebilir Sancak Kollu Bayrak Direği',
                  'Sancak kolu yükseltilebilen fiberglass bayrak direği.',
                ),
                category(
                  DIREK,
                  'sabit-sancak-kollu',
                  'Sabit Sancak Kollu Bayrak Direği',
                  'Sabit sancak kollu fiberglass bayrak direği.',
                ),
                category(
                  DIREK,
                  'icten-ipli-sonsuz-donerli',
                  'İçten İpli Sonsuz Dönerli Bayrak Direği',
                  'İpi direğin içinden geçen, sonsuz dönerli fiberglass bayrak direği.',
                ),
              ],
            },
          ),
          category(
            P,
            'reklam-dijital-baski',
            'Reklam & Dijital Baskı',
            'Dijital baskı (solvent, UV), display ürünler, tabela ve stadyum uygulamaları.',
            {
              group: 'products',
              children: [
                category(
                  BASKI,
                  'dijital-baski',
                  'Dijital Baskı',
                  'İç mekân ve dış cephe dijital baskı uygulamaları (solvent, UV).',
                ),
                category(
                  BASKI,
                  'display-urunler',
                  'Display Ürünler',
                  'Fuar, mağaza ve etkinlikler için display ürünler.',
                ),
                category(
                  BASKI,
                  'tabela-uygulamalari',
                  'Tabela Uygulamaları',
                  'Kurumlar ve mağazalar için tabela uygulamaları.',
                ),
                category(
                  BASKI,
                  'stadyum-uygulamalari',
                  'Stadyum Uygulamaları',
                  'Stadyum içi ve dışı reklam alanlarının görsel uygulamaları.',
                ),
              ],
            },
          ),
          category(
            P,
            'promosyon-taraftar-urunleri',
            'Promosyon & Taraftar Ürünleri',
            'Kurumlar ve kulüpler için kalemden çantaya, tekstilden powerbank’e promosyon ürünleri.',
            {
              group: 'products',
              children: PROMO_ITEMS.map(([id, title]) =>
                category(PROMO, id, title, `${title}: kurumlar ve kulüpler için promosyon ürünü.`),
              ),
            },
          ),
          category(
            P,
            'stadyum-projeleri',
            'Stadyum Projeleri',
            'Stadyumlar için dev bayraklar, tribün giydirme ve saha içi ürünler.',
            {
              group: 'sectors',
              featured: true,
            },
          ),
          category(
            P,
            'kulup-projeleri',
            'Kulüp Projeleri',
            'Spor kulüplerine özel bayrak, baskı ve taraftar ürünü projeleri.',
            {
              group: 'sectors',
              featured: true,
            },
          ),
          category(
            P,
            'kurumsal-projeler',
            'Kurumsal Projeler',
            'Şirket, kamu kurumu ve markalar için bayrak ve baskı çözümleri.',
            { group: 'sectors' },
          ),
          category(
            P,
            'organizasyon-fuar',
            'Organizasyon & Fuar',
            'Fuar standı, etkinlik alanı ve organizasyon baskıları.',
            { group: 'sectors' },
          ),
          {
            id: 'proje-detay',
            title: 'Proje Detay (şablon)',
            path: `${P}/proje/turkiye-cebelitarik-stadyum-markalamasi`,
            description:
              'Projeler tek bir şablonla girilir ve etiketlerine göre hem ürün hem sektör sayfalarında otomatik görünür.',
            previewId: 'project-detail',
            template: true,
          },
        ],
      },
      {
        id: 'referanslar',
        title: 'Referanslar',
        path: '/referanslar',
        description: 'Çalışılan kulüp, kurum ve markaların logoları ve müşteri yorumları.',
        previewId: 'references',
      },
      {
        id: 'blog',
        title: 'Blog / Rehber',
        path: '/blog',
        description: 'Bayrak ölçüleri, malzeme seçimi ve baskı teknikleri üzerine rehber yazılar.',
        previewId: 'blog',
      },
      {
        id: 'sss',
        title: 'Sıkça Sorulan Sorular',
        navLabel: 'SSS',
        path: '/sss',
        description: 'Sipariş, üretim süresi, teslimat ve ödeme hakkında sık sorulan sorular.',
        previewId: 'faq',
      },
      {
        id: 'iletisim',
        title: 'İletişim',
        path: '/iletisim',
        description: 'Teklif formu, iletişim bilgileri, WhatsApp hattı ve konum.',
        previewId: 'contact',
      },
    ],
  },

  pricing: {
    included: [
      '2 marka kitabı (Kılavuz ve Duvar Kağıdı)',
      '2 pazarlama stratejisi (Kılavuz ve Duvar Kağıdı)',
      '2 pilot video paketi (toplam 8 video + 4 post)',
      '1 web sitesi (Türkçe ve Azerbaycanca)',
      '1 yıllık hosting',
    ],
    excluded: [
      'Aylık SEO ve GEO çalışmaları',
      'Web sitesi için aylık bakım',
      'Domain ücreti ve 2. yıldan itibaren hosting',
      'Reklam bütçeleri (Google, Meta)',
      'Duvar Kağıdı için ayrı bir web sitesi',
    ],
  },
}

/* ── Derived values — computed automatically, do not edit ─────────────── */

export const pricingSummary = summarizePricing(project.roadmap.phases)

export const paymentSchedule = getPaymentSchedule(project.roadmap.phases)

if (import.meta.env.DEV) {
  for (const problem of validateProject(project.roadmap.phases, project.sitemap)) {
    console.warn(`[project.ts] ${problem}`)
  }
}
