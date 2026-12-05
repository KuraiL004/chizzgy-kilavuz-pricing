/**
 * ─────────────────────────────────────────────────────────────────────────
 *  PROJECT CONFIG — the only file you edit for a new client proposal.
 *
 *  Language: everything the client reads is Turkish.
 *  Money is entered as plain numbers in `client.currency` (default AZN).
 *  Roadmap `paymentPercent` values must add up to 100.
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
    name: 'Kılavuz MMC',
    logo: '/logos/kilavuz.png',
    brandName: 'Kılavuz',
    domain: 'kilavuz.az',
    projectName: 'Kurumsal Web Sitesi',
    summary:
      'Bayrak, dijital baskı ve taraftar ürünlerini tek çatı altında sergileyen; portfolyo odaklı, SEO uyumlu ve mobil uyumlu yeni Kılavuz web sitesi — stratejiden yayına kadar.',
    date: '2026-12-05',
    validUntil: '2026-12-19',
    currency: 'AZN',
  },

  agency: {
    name: 'Chizzgy Studio',
    tagline: 'Yaratıcı video ve web stüdyosu',
    email: 'hello@chizzgy.studio',
    phone: '+994 50 000 00 00',
    website: 'chizzgy.studio',
    address: 'Bakü, Azerbaycan',
    instagram: '@chizzgy.studio',
    contactPerson: 'Chizzgy Ekibi',
    contactRole: 'Proje Yöneticisi',
  },

  roadmap: {
    phases: [
      {
        id: 'discovery',
        title: 'Keşif',
        description:
          'İş hedeflerinizi, müşteri gruplarınızı (kulüpler, kurumlar, ajanslar) ve rakiplerinizi inceliyoruz. Site haritası ve içerik planı birlikte onaylanır.',
        durationWeeks: 2,
        deliverables: [
          'Brief ve tanışma toplantısı',
          'Rakip ve hedef kitle analizi',
          'Site haritası ve portfolyo kategori yapısı',
          'Proje takvimi ve sorumluluk dağılımı',
        ],
        paymentPercent: 40,
        paymentTrigger: 'Sözleşme imzalandığında (avans)',
      },
      {
        id: 'design',
        title: 'Tasarım',
        description:
          'Markanıza uygun görsel dil oluşturulur: önce wireframe’ler, ardından tüm sayfa şablonlarının yüksek çözünürlüklü tasarımı.',
        durationWeeks: 3,
        deliverables: [
          'Wireframe’ler (masaüstü ve mobil)',
          'UI tasarım sistemi: renkler, yazı tipleri, bileşenler',
          'Ana sayfa, kategori ve proje detay şablonlarının Figma tasarımı',
          '2 revizyon turu',
        ],
        paymentPercent: 0,
      },
      {
        id: 'development',
        title: 'Geliştirme',
        description:
          'Onaylanan tasarım hızlı, güvenli ve mobil uyumlu bir siteye dönüştürülür. Projeleri tek şablonla girip kategorilere dağıtan yönetim paneli kurulur.',
        durationWeeks: 4,
        deliverables: [
          'Responsive arayüz (tüm ekranlar için)',
          'Mega menü, sabit “Teklif Al” butonu ve WhatsApp bağlantısı',
          'Etiket tabanlı portfolyo sistemi ve yönetim paneli',
          'Test sunucusunda demo sürüm',
        ],
        paymentPercent: 30,
        paymentTrigger: 'Tasarım onaylandığında, geliştirme başlarken',
      },
      {
        id: 'content',
        title: 'İçerik',
        description:
          'Metinler, ürün görselleri ve proje kayıtları siteye yerleştirilir. Her kategori sayfası için arama motorlarına uygun başlık ve açıklamalar hazırlanır.',
        durationWeeks: 2,
        deliverables: [
          'Kurumsal ve kategori metinlerinin düzenlenmesi',
          'İlk proje kayıtlarının girilmesi',
          'Görsellerin optimize edilmesi',
          'Temel SEO ayarları ve Google Analytics',
        ],
        paymentPercent: 0,
      },
      {
        id: 'launch',
        title: 'Yayın',
        description:
          'Son kontrollerin ardından site alan adınızda yayına alınır. Ekibinize yönetim panelinin kullanımı üzerine eğitim verilir.',
        durationWeeks: 1,
        deliverables: [
          'Son kalite kontrolü (QA)',
          'Alan adı, hosting ve SSL bağlantısı',
          'Yönetim paneli eğitimi',
          'Tüm dosya ve erişimlerin teslimi',
        ],
        paymentPercent: 30,
        paymentTrigger: 'Site yayına alındığında',
      },
      {
        id: 'support',
        title: 'Destek',
        description:
          'Yayından sonraki bir ay boyunca sitenin sorunsuz çalışmasını izliyor, küçük düzeltmeleri ücretsiz yapıyoruz.',
        durationWeeks: 4,
        deliverables: [
          '1 ay teknik destek',
          'Küçük metin ve görsel düzeltmeler',
          'Performans ve güvenlik takibi',
          'Kapanış raporu ve öneriler',
        ],
        paymentPercent: 0,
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
    items: [
      {
        title: 'Keşif & Strateji',
        description:
          'Brief, hedef kitle ve rakip analizi, site haritası ve portfolyo kategori yapısı.',
        price: 800,
      },
      {
        title: 'UX/UI Tasarım',
        description:
          'Ana sayfa, kurumsal sayfalar, kategori ve proje detay şablonlarının masaüstü ve mobil tasarımı.',
        price: 2400,
      },
      {
        title: 'Web Geliştirme',
        description:
          'Responsive arayüz, mega menü, animasyonlar, sabit “Teklif Al” butonu ve WhatsApp bağlantısı.',
        price: 3800,
      },
      {
        title: 'Yönetim Paneli (CMS)',
        description:
          'Projeleri tek şablonla girip etiketlerine göre kategorilere otomatik dağıtan kolay yönetim paneli.',
        price: 1200,
      },
      {
        title: 'İçerik & SEO Kurulumu',
        description:
          'Kategori sayfalarının SEO metinleri, meta etiketler, görsel optimizasyonu ve ilk proje girişleri.',
        price: 900,
      },
      {
        title: 'Yayın & Destek',
        description: 'Yayına alma, ekip eğitimi ve bir aylık teknik destek.',
        price: 500,
      },
    ],
    discount: {
      label: 'Erken Onay',
      description: 'Teklif geçerlilik süresi içinde onaylanırsa.',
      type: 'percent',
      value: 10,
    },
    included: [
      'Tüm sayfa şablonlarının tasarımı ve kodlanması',
      'Mobil ve tablet uyumu',
      'Yönetim paneli ve kullanım eğitimi',
      'Teklif formu ve WhatsApp entegrasyonu',
      'SSL sertifikası ve temel SEO ayarları',
      '2 tasarım revizyon turu',
      '1 ay ücretsiz teknik destek',
    ],
    excluded: [
      'Alan adı ve hosting giderleri (yıllık)',
      'Profesyonel ürün ve proje fotoğraf çekimi',
      'Ücretli yazı tipleri ve stok görseller',
      'Reklam kampanyaları (Google, Meta)',
      'Tüm proje arşivinin girilmesi (ilk 20 proje dahil)',
      'Kapsam dışındaki ek sayfalar ve diller',
    ],
  },
}

/* ── Derived values — computed automatically, do not edit ─────────────── */

export const pricingSummary = summarizePricing(project.pricing)

export const paymentSchedule = getPaymentSchedule(project.roadmap.phases, pricingSummary.total)

if (import.meta.env.DEV) {
  for (const problem of validateProject(project.roadmap.phases, project.sitemap)) {
    console.warn(`[project.ts] ${problem}`)
  }
}
