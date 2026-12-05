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
const BASKI = `${P}/reklam-dijital-baski`
const PROMO = `${P}/promosyon-taraftar-urunleri`

export const project: ProjectConfig = {
  client: {
    name: 'Kılavuz Görsel Çözümler',
    logo: '/logos/kilavuz.png',
    brandName: 'Kılavuz',
    domain: 'kilavuz.com.tr',
    projectName: 'Marka, Strateji & Web',
    summary:
      'Kılavuz ve Duvar Kağıdı projesi için iki brandbook, iki pazarlama stratejisi, TR / AZ ve Wallpaper web siteleri ile test video prodüksiyonu — her biri teslim toplantısıyla kapanan üç aşamada.',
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
    summary:
      'Kılavuz ve Duvar kağıdı projesi için marka, strateji, web siteleri ve test videoları — 3 aşamada.',
    phases: [
      {
        id: 'phase-1',
        label: 'Aşama 1',
        title: 'Marka & Strateji Temeli',
        headline: ['Marka ve', 'strateji.'],
        characters: ['purple', 'pink'],
        description:
          'İki marka için brandbook ve pazarlama stratejisi hazırlanır; web sitelerinin sitemap, wireframe ve metinleri bu temelin üzerine kurulur.',
        outcomes: ['2 marka kitabı', '2 pazarlama stratejisi', '3 sitenin planı ve metinleri'],
        gate: 'Sözleşme imzası + %50 avans',
        startEvent: 'Sözleşme imzası',
        packages: [
          {
            code: 'A',
            character: 'pink',
            title: '2 Brandbook (her biri için)',
            plainTitle: 'Marka kitapları',
            steps: [
              { label: 'Moodboard ve görsel yön' },
              { label: 'Görsel yön', approval: true, detail: 'Ara görüşme: moodboard onayı' },
              { label: 'Logo, renk, yazı tipi', detail: 'Logo, renk ve tipografi' },
              {
                label: 'Logo, renk ve yazı tipi',
                approval: true,
                detail: 'Ara görüşme: core identity onayı',
              },
              { label: 'Marka sesi ve ton', detail: 'Brand voice ve ton' },
              { label: 'Grafik öğeler ve grid' },
              { label: 'Mockup’lar' },
              { label: 'Final brandbook' },
            ],
          },
          {
            code: 'B',
            character: 'purple',
            title: '2 Marketing Strategy (her biri için)',
            plainTitle: 'Pazarlama stratejileri',
            steps: [
              { label: 'Pazar ve rakip analizi' },
              { label: 'Hedef kitle ve persona' },
              {
                label: 'Konumlandırma ve markanın farkı',
                detail: 'Konumlandırma ve markanın farkı (UVP)',
              },
              {
                id: 'p1-positioning',
                label: 'Konumlandırma',
                approval: true,
                detail: 'Ara görüşme: konumlandırma onayı',
              },
              { label: 'Hedefler ve KPI’lar' },
              { label: 'Kanal ve bütçe dağılımı' },
              { label: 'Bütçe', approval: true, detail: 'Ara görüşme: bütçe onayı' },
              { label: 'İçerik temaları', detail: 'Content pillar’lar' },
              { label: 'İçerik takvimi' },
              { label: 'Analitik ve raporlama' },
            ],
          },
          {
            code: 'C',
            character: 'blue',
            title: 'Web sitesi temeli (TR, AZ, Wallpaper)',
            steps: [
              { label: 'Final sitemap' },
              { label: 'SEO uyumlu URL yapısı' },
              { label: 'Wireframe’ler' },
              {
                id: 'p1-copy',
                label: 'Copywriting',
                at: 5,
                detail: 'Metinlerin son hali konumlandırma onayından sonra yazılır.',
              },
            ],
            note: 'Metinlerin son hali konumlandırma ve markanın farkı (UVP) onaylandıktan sonra yazılmalı.',
          },
        ],
        map: {
          rows: [['A'], ['B'], ['C']],
          links: [{ from: 'p1-positioning', to: 'p1-copy', label: 'Metinler bu onayı bekler' }],
        },
        delivery: { title: 'Aşama 1 teslim toplantısı', text: 'Teslim tutanağı + kalan %50' },
        payments: [
          { title: 'Brandbook 1', description: 'Kilavuz.com.tr', price: 2500 },
          { title: 'Brandbook 2', description: 'Duvar kağıdı projesi', price: 2125 },
          { title: 'Marketing Strategy 1', price: 1000 },
          { title: 'Marketing Strategy 2', price: 850 },
          { title: 'Web (Aşama 1)', description: 'Sitemap, wireframe ve copywriting', price: 927 },
        ],
        advancePercent: 50,
      },
      {
        id: 'phase-2',
        label: 'Aşama 2',
        title: 'Tasarım, Altyapı & Prodüksiyon',
        headline: ['Tasarım, altyapı', 'prodüksiyon.'],
        characters: ['orange'],
        description:
          'Onaylanan marka kimliğiyle UI/UX tasarımı yapılır, sitenin altyapısı kurulur ve test videolarıyla görsel dil sahada denenir.',
        outcomes: [
          '3 sitenin tasarımı',
          'Sitenin altyapısı ve sunucusu',
          '8 test video ve posterleri',
          'Görsel ve video kullanım rehberi',
        ],
        gate: 'Aşama 2 için %50 avans',
        startEvent: 'Aşama 2 başlangıcı',
        packages: [
          {
            code: 'A',
            character: 'pink',
            title: 'UI/UX',
            steps: [
              { label: 'TR tasarımı', at: 1, detail: 'Önce TR sitesi tasarlanır' },
              { id: 'p2-ui-rest', label: 'AZ ve Wallpaper tasarımı', at: 5 },
            ],
            note: 'Brandbook onayı olmadan başlamaz.',
          },
          {
            code: 'B',
            character: 'blue',
            title: 'Backend ve sitenin temelleri',
            steps: [
              {
                label: 'Domain, hosting ve CMS',
                detail: 'Domain, hosting, CMS seçimi ve sunucu kurulumu',
              },
              { label: 'Backend ve sitenin temelleri', at: 3 },
            ],
          },
          {
            code: 'C',
            character: 'orange',
            title: '2 × 4’lü standart paket (4 test video + poster)',
            plainTitle: 'Test videoları',
            steps: [
              { label: 'Video ve foto moodboard' },
              { label: 'Senaryo ve hook’lar' },
              { label: 'Çekim planı' },
              {
                label: 'Çekim planı',
                approval: true,
                detail: 'Ara görüşme: pre-production onayı',
              },
              {
                id: 'p2-shoot',
                label: 'Çekim',
                detail: 'Çekim gününde web sitesi için ürün ve mekân fotoğrafları da çekilir',
              },
              { label: 'Montaj ve poster tasarımı' },
              {
                id: 'p2-final',
                label: 'Videoların son onayı',
                approval: true,
                detail: 'Ara görüşme: final onay',
              },
            ],
          },
          {
            code: 'D',
            character: 'green',
            title: 'On-page SEO (UI/UX ile paralel)',
            steps: [
              { label: 'Meta title ve description', at: 1 },
              {
                label: 'Google’ın şirketi doğru tanıması',
                at: 3,
                detail: 'Schema markup (JSON-LD)',
              },
            ],
          },
          {
            code: 'E',
            character: 'pink',
            title: 'Visual & Motion Guidelines',
            steps: [
              {
                id: 'p2-guide',
                label: 'Visual & Motion Guidelines',
                at: 6,
                detail: 'Test videolarından çıkarılır',
              },
            ],
            note: 'Aşama 2 bitmeden hazır olmalı.',
          },
        ],
        map: {
          rows: [['A'], ['D'], ['B'], ['C'], ['E']],
          parallel: { codes: ['A', 'D'], label: 'UI/UX ile paralel' },
          entry: { code: 'A', label: 'Brandbook onaylandı' },
          lateStart: ['E'],
          links: [
            {
              from: 'p2-shoot',
              to: 'p2-ui-rest',
              label: 'Site için ürün ve mekân fotoğrafları',
            },
            { from: 'p2-final', to: 'p2-guide', label: 'Aşama 2 bitmeden hazır' },
          ],
        },
        delivery: {
          title: 'Aşama 2 teslim toplantısı',
          text: 'Teslim tutanağı + kalan %50 + aylık sözleşme anlaşması',
        },
        payments: [
          { title: 'Draft Production 1', price: 1199 },
          { title: 'Draft Production 2', price: 1079 },
          { title: 'UI/UX', price: 1000, note: 'Başta 500, teslimde 500' },
          { title: 'Developer', price: 1500, note: 'Başta 750, teslimde 750' },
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
          'Site tamamlanır, TR ve AZ sürümleri yayına alınır; ardından genişletilmiş aylık sözleşmeyle SEO, GEO ve AIO çalışmaları başlar.',
        outcomes: [
          'TR ve AZ siteleri yayında',
          '1. ayın içeriği (örn. 12 video, 10 post)',
          'Ziyaretçi ölçümü ve Google kaydı',
          'Yayın planı',
        ],
        gate: '%50 avans + aylık sözleşme imzası',
        startEvent: 'Aylık sözleşme imzası',
        packages: [
          {
            code: 'A',
            character: 'blue',
            title: 'Sitenin tamamlanması',
            steps: [
              {
                label: 'Frontend ve backend birleştirilir',
                detail: 'AZ sitesi TR kodundan çıkar',
              },
              {
                label: 'Doğru ülkede Google',
                detail: 'TR ve AZ sitelerinin Google’da doğru ülkede çıkması (hreflang)',
              },
              { label: 'Sitenin hızı', detail: 'Core Web Vitals optimizasyonu' },
            ],
          },
          {
            code: 'C',
            character: 'blue',
            title: 'Yayın işleri',
            steps: [
              { label: 'Test ve cihaz testleri', detail: 'Test (QA) ve cihaz testleri' },
              { label: 'Canlıya alma ve SSL' },
              {
                label: 'GA4, GTM, Search Console',
                detail: 'GA4, GTM, Search Console ve XML sitemap',
              },
              {
                label: 'Hız ve indeks kontrolü',
                detail: 'Yayın sonrası hız ve indeks kontrolü',
              },
            ],
            note: 'Site bitmeden yayın başlamaz.',
          },
        ],
        map: { rows: [['A', 'C']] },
        delivery: {
          title: 'Aşama 3 teslim toplantısı',
          text: 'Teslim tutanağı + kalan %50 + yayın planı',
        },
        followUps: [{ title: 'Genişletilmiş aylık sözleşme', text: 'SEO, GEO ve AIO başlangıcı' }],
        payments: [
          {
            title: 'Sitenin tamamlanması ve yayın',
            description:
              'Frontend–backend birleştirme, hreflang, Core Web Vitals, QA ve yayın işleri',
            price: 4920,
            note: 'Aşama 1’deki Web kalemine eklenen 77 ₼ bu aşamadan düşüldü.',
          },
        ],
        advancePercent: 50,
      },
    ],
  },

  sitemap: {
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
            'Tüm bayrak türleri: ofisten stadyuma, masadan dev tribün bayraklarına.',
            {
              featured: true,
              children: [
                category(
                  BAYRAK,
                  'ofis-makam-bayraklari',
                  'Ofis & Makam Bayrakları',
                  'Makam odaları ve toplantı salonları için direkli, saçaklı bayraklar.',
                ),
                category(
                  BAYRAK,
                  'masa-bayraklari',
                  'Masa Bayrakları',
                  'Toplantı ve protokol masaları için tekli ve çiftli masa bayrakları.',
                ),
                category(
                  BAYRAK,
                  'gonder-sutun-bayraklari',
                  'Gönder & Sütun Bayrakları',
                  'Bina önü gönderleri ve sütunlar için dayanıklı dış mekân bayrakları.',
                ),
                category(
                  BAYRAK,
                  'dev-tribun-bayraklari',
                  'Dev & Tribün Bayrakları',
                  'Stadyum ve meydanlar için büyük ölçekli, dikişli dev bayraklar.',
                ),
                category(
                  BAYRAK,
                  'taraftar-bayraklari',
                  'Taraftar Bayrakları',
                  'Kulüp ve taraftar grupları için el ve tribün bayrakları.',
                ),
                category(
                  BAYRAK,
                  'orta-saha-kose-bayraklari',
                  'Orta Saha & Köşe Bayrakları',
                  'Saha içi kullanım için köşe, orta saha ve hakem bayrakları.',
                ),
                category(
                  BAYRAK,
                  'yelken-plaj-kirlangic-bayraklar',
                  'Yelken / Plaj / Kırlangıç Bayraklar',
                  'Etkinlik ve mağaza önleri için rüzgârda formunu koruyan bayraklar.',
                ),
                category(
                  BAYRAK,
                  'turk-ataturk-bayraklari',
                  'Türk & Atatürk Bayrakları',
                  'Standartlara uygun ölçü ve renklerde Türk ve Atatürk bayrakları.',
                ),
                category(
                  BAYRAK,
                  'ulke-bayraklari',
                  'Ülke Bayrakları',
                  'Tüm dünya ülkelerinin bayrakları; zirve ve fuarlar için takımlar.',
                ),
                category(
                  BAYRAK,
                  'flama-susleme-bayraklari',
                  'Flama & Süsleme Bayrakları',
                  'Cadde, okul ve açılışlar için ipe dizili flama ve süslemeler.',
                ),
                category(
                  BAYRAK,
                  'takdim-bayraklari',
                  'Takdim Bayrakları',
                  'Tören ve ziyaretler için saçaklı, nakışlı takdim bayrakları.',
                ),
              ],
            },
          ),
          category(
            P,
            'bayrak-direkleri',
            'Bayrak Direkleri (Fiberglass)',
            'Fiberglass, çelik ve alüminyum direkler; montaj ve aksesuarlar.',
          ),
          category(
            P,
            'stadyum-projeleri',
            'Stadyum Projeleri',
            'Stadyumlar için dev bayraklar, tribün giydirme ve saha içi ürünler.',
            {
              featured: true,
            },
          ),
          category(
            P,
            'kulup-projeleri',
            'Kulüp Projeleri',
            'Spor kulüplerine özel bayrak, baskı ve taraftar ürünü projeleri.',
            {
              featured: true,
            },
          ),
          category(
            P,
            'kurumsal-projeler',
            'Kurumsal Projeler',
            'Şirket, kamu kurumu ve markalar için bayrak ve baskı çözümleri.',
          ),
          category(
            P,
            'reklam-dijital-baski',
            'Reklam & Dijital Baskı',
            'Büyük format dijital baskı, tabela ve giydirme uygulamaları.',
            {
              children: [
                category(
                  BASKI,
                  'branda-vinil-baski',
                  'Branda & Vinil Baskı',
                  'İç ve dış mekân için dayanıklı branda ve vinil baskılar.',
                ),
                category(
                  BASKI,
                  'kumas-baski',
                  'Kumaş Baskı',
                  'Süblimasyon ve direkt kumaş baskı uygulamaları.',
                ),
                category(
                  BASKI,
                  'roll-up-display',
                  'Roll-up & Display Ürünler',
                  'Fuar ve mağazalar için roll-up, X-banner ve display sistemleri.',
                ),
                category(
                  BASKI,
                  'tabela-uygulamalari',
                  'Tabela Uygulamaları',
                  'Işıklı ve ışıksız tabela, kutu harf ve yönlendirme sistemleri.',
                ),
                category(
                  BASKI,
                  'arac-bina-giydirme',
                  'Araç & Bina Giydirme',
                  'Araç kaplama, cephe ve vitrin giydirme uygulamaları.',
                ),
              ],
            },
          ),
          category(
            P,
            'organizasyon-fuar',
            'Organizasyon & Fuar',
            'Fuar standı, etkinlik alanı ve organizasyon baskıları.',
          ),
          category(
            P,
            'promosyon-taraftar-urunleri',
            'Promosyon & Taraftar Ürünleri',
            'Kulüp ve kurumlar için atkı, tekstil ve promosyon ürünleri.',
            {
              children: [
                category(
                  PROMO,
                  'atki-sal',
                  'Atkı & Şal',
                  'Örme ve baskılı taraftar atkıları, saten şallar.',
                ),
                category(
                  PROMO,
                  'tekstil',
                  'Tekstil (T-shirt, Şapka, Mont)',
                  'Baskılı ve nakışlı tişört, şapka ve mont üretimi.',
                ),
                category(
                  PROMO,
                  'kurumsal-hediye',
                  'Kurumsal Hediye (Kalem, USB, Mug…)',
                  'Logolu kalem, USB, kupa ve diğer kurumsal hediyeler.',
                ),
              ],
            },
          ),
          {
            id: 'proje-detay',
            title: 'Proje Detay (şablon)',
            path: `${P}/proje/arena-dev-tribun-bayragi`,
            description:
              'Projeler tek bir şablonla girilir ve etiketlerine göre ilgili kategorilerde otomatik görünür.',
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
      '2 brandbook (Kılavuz ve Duvar kağıdı projesi)',
      '2 marketing strategy',
      'TR, AZ ve Wallpaper siteleri için sitemap, wireframe ve copywriting',
      'UI/UX tasarımı ve sitenin geliştirilmesi',
      '2 × 4’lü standart paket: 4 test video + poster',
      'Web sitesi için ürün ve mekân fotoğrafları',
      'On-page SEO, schema markup ve hreflang',
      'Visual & Motion Guidelines',
      'GA4, GTM, Search Console ve XML sitemap kurulumu',
      'Aylık içerik, 1. ay (örneğin 12 video ve 10 post)',
    ],
    excluded: [
      'Aylık SEO, GEO ve AIO çalışmaları (ayrı aylık sözleşme)',
      'Domain ve hosting ücretleri',
      'Reklam bütçeleri (Google, Meta)',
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
