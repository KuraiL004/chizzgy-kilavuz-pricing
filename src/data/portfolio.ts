/*
 * "Yaptığımız işler": the sites shown in the Portfolio section.
 * Edit this list to add, remove or reorder sites.
 *
 * Images live in /public/portfolio:
 *   <slug>.webp       card preview: long screenshot, 720 px wide (hover scrolls it)
 *   <slug>-full.webp  full page, 1280 px wide; shown in the window when the site
 *                     cannot be embedded (and as a fallback if loading fails)
 *
 * `embeddable`: whether the live site may be shown in an iframe as it is.
 * Sites that send X-Frame-Options or CSP frame-ancestors refuse it; those get a
 * `preview` label instead and load through our relay (api/site-proxy.ts), which
 * passes them on without those headers. Checked on 2026-12-10 with curl -I and a
 * real iframe test. If a live site does not load in time, the window falls back
 * to the full-page screenshot with a small "Canlı siteyi aç ↗" link.
 */

import type { PreviewSite } from '../../api/site-proxy'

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
  embeddable: boolean
  /** For sites that are not embeddable: the relay host that serves them (api/site-proxy.ts). */
  preview?: PreviewSite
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
    embeddable: false, // X-Frame-Options: SAMEORIGIN
    preview: 'oxus',
  },
  {
    slug: 'turizm-az',
    name: 'Turizm.az',
    url: 'https://www.turizm.az/az',
    role: undefined, // TODO
    sector: 'Turizm',
    country: 'Azerbaycan',
    description: 'Kafkasya ve dünya turları düzenleyen 20 yıllık bir tur şirketinin sitesi.',
    embeddable: false, // X-Frame-Options: SAMEORIGIN
    preview: 'turizm',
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
    embeddable: true,
  },
  {
    slug: 'golds-gym-sandton',
    name: 'Gold’s Gym Sandton',
    url: 'https://goldsgymsandton.co.za/',
    role: undefined, // TODO
    sector: 'Spor salonu',
    country: 'Güney Afrika',
    description: 'Güney Afrika’daki ilk Gold’s Gym spor salonunun sitesi.',
    embeddable: true,
  },
  {
    slug: 'etoile',
    name: 'Etoile',
    url: 'https://etoile.com/',
    role: undefined, // TODO
    sector: 'E-ticaret',
    country: 'Avustralya',
    description: 'Makyaj çantası ve aynası satan bir markanın online mağazası.',
    embeddable: false, // X-Frame-Options: DENY, frame-ancestors 'none'
    preview: 'etoile',
  },
  // TODO: 6. site
  // {
  //   slug: 'ornek',            // görseller: public/portfolio/ornek.webp ve ornek-full.webp
  //   name: '',
  //   url: '',
  //   role: 'Tasarım',
  //   sector: '',
  //   country: '',
  //   description: '',
  //   embeddable: true,
  // },
]

/** "https://www.turizm.az/az" → "turizm.az/az" for the address bar. */
export const displayUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
