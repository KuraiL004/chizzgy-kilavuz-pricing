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
        outcomes: ['2 marka kitabı', '2 pazarlama stratejisi', 'Web sitesinin planı ve metinleri'],
        gate: 'Sözleşme imzası',
        startEvent: 'Sözleşme imzası',
        packages: [
          {
            code: 'A',
            character: 'pink',
            title: '2 marka kitabı (her biri için)',
            steps: [
              { label: 'İlham panosu ve görsel yön' },
              { label: 'Görsel yön', approval: true, detail: 'Ara görüşme: moodboard onayı' },
              { label: 'Logo, renk, yazı tipi', detail: 'Logo, renk ve tipografi' },
              {
                label: 'Logo, renk ve yazı tipi',
                approval: true,
                detail: 'Ara görüşme: temel kimlik onayı',
              },
              { label: 'Marka sesi ve ton', detail: 'Markanın nasıl konuştuğu: ses ve ton' },
              { label: 'Grafik öğeler ve grid' },
              { label: 'Uygulama örnekleri' },
              { label: 'Marka kitabının son hali' },
            ],
          },
          {
            code: 'B',
            character: 'green',
            title: '2 pazarlama stratejisi (her biri için)',
            steps: [
              { label: 'Pazar ve rakip analizi' },
              { label: 'Hedef kitle ve persona' },
              {
                label: 'Konumlandırma ve markanın farkı',
                detail: 'Markanın pazardaki yeri ve rakiplerden farkı',
              },
              {
                id: 'p1-positioning',
                label: 'Konumlandırma',
                approval: true,
                detail: 'Ara görüşme: konumlandırma onayı',
              },
              { label: 'Hedefler ve başarı ölçütleri' },
              { label: 'Kanal ve bütçe dağılımı' },
              { label: 'Bütçe', approval: true, detail: 'Ara görüşme: bütçe onayı' },
              { label: 'İçerik temaları', detail: 'Paylaşımların dayanacağı ana konular' },
              { label: 'İçerik takvimi' },
              { label: 'Analitik ve raporlama' },
            ],
          },
          {
            code: 'C',
            character: 'blue',
            title: 'Web sitesi planı (TR ve AZ)',
            steps: [
              { label: 'Site haritasının son hali' },
              { label: 'SEO uyumlu URL yapısı' },
              { label: 'Sayfa iskeletleri' },
              {
                id: 'p1-copy',
                label: 'Site metinleri',
                at: 5,
                detail: 'Metinlerin son hali konumlandırma onayından sonra yazılır.',
              },
            ],
            note: 'Metinlerin son hali, konumlandırma onaylandıktan sonra yazılır.',
          },
        ],
        map: {
          rows: [['A'], ['B'], ['C']],
          links: [{ from: 'p1-positioning', to: 'p1-copy', label: 'Metinler bu onayı bekler' }],
        },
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
        outcomes: [
          'Web sitesinin tasarımı',
          'Sitenin altyapısı ve sunucusu',
          '2 pilot video paketi: 8 video + 4 post',
          'Görsel ve video kullanım rehberi',
        ],
        gate: 'Aşama 2 başlangıcı',
        startEvent: 'Aşama 2 başlangıcı',
        packages: [
          {
            code: 'A',
            character: 'pink',
            title: 'Web sitesi tasarımı',
            steps: [
              { label: 'TR tasarımı', at: 1, detail: 'Önce TR sitesi tasarlanır' },
              { id: 'p2-ui-rest', label: 'AZ tasarımı', at: 5 },
            ],
            note: 'Marka kitabı onaylanmadan başlamaz.',
          },
          {
            code: 'B',
            character: 'blue',
            title: 'Sitenin altyapısı',
            steps: [
              {
                label: 'Alan adı, sunucu ve yönetim paneli',
                detail: 'Alan adı, sunucu ve içerik yönetim paneli seçimi; sunucu kurulumu',
              },
              { label: 'Sitenin arka plan altyapısı', at: 3 },
            ],
          },
          {
            code: 'C',
            character: 'orange',
            title: '2 pilot video paketi (toplam 8 video + 4 post)',
            steps: [
              { label: 'Video ve fotoğraf için görsel yön' },
              { label: 'Senaryo ve dikkat çeken açılışlar' },
              { label: 'Çekim planı' },
              {
                label: 'Çekim planı',
                approval: true,
                detail: 'Ara görüşme: çekim öncesi hazırlık onayı',
              },
              {
                id: 'p2-shoot',
                label: 'Çekim',
                detail: 'Çekim gününde web sitesi için ürün ve mekân fotoğrafları da çekilir',
              },
              { label: 'Montaj ve post tasarımı' },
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
            title: 'Sayfa içi SEO (tasarımla paralel)',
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
            title: 'Görsel ve video kullanım rehberi',
            steps: [
              {
                id: 'p2-guide',
                label: 'Görsel ve video kullanım rehberi',
                at: 6,
                detail: 'Pilot videolardan çıkarılır',
              },
            ],
            note: 'Aşama 2 bitmeden hazır olmalı.',
          },
        ],
        map: {
          rows: [['A'], ['D'], ['B'], ['C'], ['E']],
          parallel: { codes: ['A', 'D'], label: 'Tasarımla paralel' },
          entry: { code: 'A', label: 'Marka kitabı onaylandı' },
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
          text: 'Teslim tutanağı + aylık sözleşme anlaşması',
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
        outcomes: [
          'Site Türkçe ve Azerbaycanca yayında',
          'Ziyaretçi ölçümü ve Google kaydı',
          'Yayın planı',
        ],
        gate: 'Aşama 3 başlangıcı',
        startEvent: 'Aşama 3 başlangıcı',
        packages: [
          {
            code: 'A',
            character: 'blue',
            title: 'Sitenin tamamlanması ve yayın',
            steps: [
              {
                label: 'Tasarım ve altyapı birleştirilir',
                detail: 'AZ sürümü, TR sürümünün üzerine kurulur',
              },
              {
                label: 'Doğru ülkede Google',
                detail: 'Sitenin TR ve AZ sürümlerinin Google’da doğru ülkede çıkması (hreflang)',
              },
              {
                label: 'Sitenin hızı',
                detail: 'Google’ın hız ölçütlerine göre iyileştirme (Core Web Vitals)',
              },
              {
                label: 'Test ve cihaz testleri',
                detail: 'Hata kontrolü; telefon, tablet ve bilgisayarda deneme',
              },
              { label: 'Yayına alma ve güvenlik sertifikası' },
              {
                label: 'Ziyaretçi ölçümü ve Google kaydı',
                detail: 'Google Analytics, Tag Manager, Search Console ve XML site haritası',
              },
              {
                label: 'Hız ve görünürlük kontrolü',
                detail: 'Yayın sonrası hız ve Google’da görünürlük kontrolü',
              },
            ],
          },
        ],
        map: { rows: [['A']] },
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
              group: 'products',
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
            { group: 'products' },
          ),
          category(
            P,
            'reklam-dijital-baski',
            'Reklam & Dijital Baskı',
            'Büyük format dijital baskı, tabela ve giydirme uygulamaları.',
            {
              group: 'products',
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
            'promosyon-taraftar-urunleri',
            'Promosyon & Taraftar Ürünleri',
            'Kulüp ve kurumlar için atkı, tekstil ve promosyon ürünleri.',
            {
              group: 'products',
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
            path: `${P}/proje/arena-dev-tribun-bayragi`,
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
    ],
    excluded: [
      'Aylık SEO ve GEO çalışmaları',
      'Web sitesi için aylık bakım',
      'Domain ve hosting ücretleri (hosting 1 yıllık dahildir)',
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
