/*
 * "Yaptığımız web siteleri": the sites shown in the Portfolio section.
 * Edit this list to add, remove or reorder sites.
 *
 * Each site needs one image, /public/portfolio/<slug>.webp: a long screenshot,
 * 720 px wide. The card shows its top and slowly scrolls down it on hover.
 * Clicking a card opens `url` in a new tab.
 */

export type PortfolioRole = 'Tasarım' | 'Backend / Altyapı' | 'Tasarım + Backend'

export interface PortfolioSite {
  slug: string
  name: string
  url: string
  /** Our part in the project. Leave undefined until confirmed: no badge is shown then. */
  role?: PortfolioRole
  sector: string
  country: string
  /**
   * One plain sentence a non-technical reader understands, e.g.
   * "Sitenin arkasında çalışan rezervasyon sistemini biz kurduk."
   */
  description: string
}

export const portfolio: PortfolioSite[] = [
  {
    slug: 'oxus-ened',
    name: 'Oxus Ened',
    url: 'https://oxusened.com/',
    role: undefined, // TODO: rol netleşecek
    sector: 'Eğitim',
    country: 'Azerbaycan',
    // TODO: rolümüzü anlatan cümleyle değiştirin.
    description: 'Öğrenci ve öğretmenlerin ödev, test ve sunum hazırladığı bir eğitim platformu.',
  },
  {
    slug: 'turizm-az',
    name: 'Turizm.az',
    url: 'https://www.turizm.az/az',
    role: undefined, // TODO
    sector: 'Turizm',
    country: 'Azerbaycan',
    description: 'Kafkasya ve dünya turları düzenleyen 20 yıllık bir tur şirketinin sitesi.',
  },
  {
    slug: 'joiner',
    name: 'Joiner',
    url: 'https://getjoiner.com/',
    role: undefined, // TODO
    sector: 'Sosyal uygulama',
    country: 'Avrupa',
    description:
      'Avrupa şehirlerinde yabancıları akşam yemeğinde buluşturan bir uygulamanın sitesi.',
  },
  {
    slug: 'golds-gym-sandton',
    name: 'Gold’s Gym Sandton',
    url: 'https://goldsgymsandton.co.za/',
    role: undefined, // TODO
    sector: 'Spor salonu',
    country: 'Güney Afrika',
    description: 'Güney Afrika’daki ilk Gold’s Gym spor salonunun sitesi.',
  },
  {
    slug: 'etoile',
    name: 'Etoile',
    url: 'https://etoile.com/',
    role: undefined, // TODO
    sector: 'E-ticaret',
    country: 'Avustralya',
    description: 'Makyaj çantası ve aynası satan bir markanın online mağazası.',
  },
  // TODO: 6. site
  // {
  //   slug: 'ornek',            // görsel: public/portfolio/ornek.webp
  //   name: '',
  //   url: '',
  //   role: 'Tasarım',
  //   sector: '',
  //   country: '',
  //   description: '',
  // },
]

/** "https://www.turizm.az/az" → "turizm.az/az" for the address bar. */
export const displayUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
