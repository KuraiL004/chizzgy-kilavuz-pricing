/**
 * Types for a client proposal. `src/data/project.ts` fills these in;
 * the UI only ever reads from that config.
 */

export type CurrencyCode = 'AZN' | 'USD' | 'EUR'

/** Which mini-site mockup renders a sitemap page. See `src/previews/registry.ts`. */
export type PreviewId =
  | 'home'
  | 'corporate'
  | 'portfolio'
  | 'portfolio-category'
  | 'project-detail'
  | 'references'
  | 'blog'
  | 'faq'
  | 'contact'

export interface ClientInfo {
  /** Legal / display name of the client, e.g. "Kılavuz MMC". */
  name: string
  /** Optional path to a logo in /public (e.g. "/logos/client.svg"). Falls back to initials. */
  logo?: string
  /** Short name used inside the mini-site mockups (nav logo, footer). */
  brandName: string
  /** Domain shown in the preview browser address bar. */
  domain: string
  projectName: string
  /** One-line summary under the hero title (Turkish). */
  summary: string
  /** Proposal date, ISO format (YYYY-MM-DD). */
  date: string
  /** Last day the proposal is valid, ISO format (YYYY-MM-DD). */
  validUntil: string
  currency: CurrencyCode
}

export interface AgencyInfo {
  name: string
  tagline: string
  email: string
  phone: string
  website: string
  address: string
  instagram?: string
  /** Person signing the proposal. */
  contactPerson: string
  contactRole: string
}

export interface Phase {
  id: string
  title: string
  /** Turkish description of what happens in this phase. */
  description: string
  durationWeeks: number
  deliverables: string[]
  /** Share of the total paid at this phase (0 if none). All phases must sum to 100. */
  paymentPercent: number
  /** When the payment is due (Turkish), e.g. "Sözleşme imzalandığında". */
  paymentTrigger?: string
}

export interface Roadmap {
  phases: Phase[]
}

export interface Screenshot {
  /** Path in /public or an absolute URL. */
  src: string
  alt: string
  caption?: string
}

export interface SitemapPage {
  id: string
  title: string
  /** Turkish description of the page's purpose. */
  description: string
  /** URL path shown in the preview address bar, e.g. "/services". */
  path: string
  children?: SitemapPage[]
  /** Which preview mockup to render. Omit to use the generic content page. */
  previewId?: PreviewId
  /** Optional reference screenshots shown as "Inspiration" inside the preview modal. */
  screenshots?: Screenshot[]
  /** Shorter label for the mini-site menu, e.g. "SSS" for "Sıkça Sorulan Sorular". */
  navLabel?: string
  /** Key page: highlighted in the sitemap tree. */
  featured?: boolean
  /** One template that renders many entries (e.g. the project detail page). Drawn dashed. */
  template?: boolean
}

export interface Sitemap {
  pages: SitemapPage[]
}

export interface LineItem {
  title: string
  /** Turkish description. */
  description: string
  price: number
}

export interface Discount {
  label: string
  /** Turkish description, optional. */
  description?: string
  type: 'percent' | 'fixed'
  value: number
}

export interface Pricing {
  items: LineItem[]
  discount?: Discount
  /** What is included in the price (Turkish). */
  included: string[]
  /** What is not included (Turkish). */
  excluded: string[]
}

export interface ProjectConfig {
  client: ClientInfo
  agency: AgencyInfo
  roadmap: Roadmap
  sitemap: Sitemap
  pricing: Pricing
}

/* ── Derived values (computed from the config, never edited by hand) ── */

export interface PricingSummary {
  subtotal: number
  discountAmount: number
  total: number
}

export interface PaymentInstallment {
  phaseId: string
  phaseTitle: string
  percent: number
  amount: number
  trigger?: string
  /** 1-based index among installments. */
  index: number
}
