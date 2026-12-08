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
  whatsapp?: string
  website: string
  address: string
  addressUrl?: string
  instagram?: string
  linkedin?: string
  /** Person signing the proposal. */
  contactPerson: string
  contactRole: string
}

/**
 * Chizzgy characters, one per work area, always with the same meaning:
 * pink = design (brandbook, UI/UX), purple = cybersecurity, blue = web & tech,
 * orange = production (video, shoots, content), green = marketing & growth (strategy, SEO/GEO/AIO).
 */
export type Character = 'pink' | 'purple' | 'blue' | 'orange' | 'green'

/** One node on a phase map. */
export interface Step {
  /** 2–4 words shown under the node (at most two lines). */
  label: string
  /** Longer text shown on hover / tap; technical terms may stay here. */
  detail?: string
  /** A client approval meeting ("ara görüşme"). Drawn as a lime milestone. */
  approval?: boolean
  /** Column on the phase map (0-based). Defaults to the next free column. */
  at?: number
  /** Id used by `PhaseMap.links`. */
  id?: string
}

/** A work package inside a phase, e.g. "Paket A: 2 marka kitabı". */
export interface WorkPackage {
  /** Short code shown as a badge, e.g. "A". */
  code: string
  /** Lane name on the map; text in parentheses is dropped there. */
  title: string
  /** Work area → the character shown at the start of the lane. */
  character: Character
  /** Ordered steps, drawn left to right on the package's lane. */
  steps: Step[]
  /** Optional warning / dependency, e.g. "Marka kitabı onaylanmadan başlamaz." */
  note?: string
}

/** How a phase's packages are laid out as lanes. */
export interface PhaseMap {
  /**
   * Lanes, top to bottom. Each lane lists package codes; more than one code
   * means the later package continues on the same line (e.g. ['A', 'C']).
   */
  rows: string[][]
  /** Two lanes that run side by side, marked with a bracket. */
  parallel?: { codes: [string, string]; label: string }
  /** A badge in front of a lane, e.g. a result carried over from the last phase. */
  entry?: { code: string; label: string }
  /** Lanes that do not start at the payment gate but are fed by a link. */
  lateStart?: string[]
  /** Dashed dependency arrows between steps (by `Step.id`). */
  links?: { from: string; to: string; label: string }[]
}

/** A meeting or agreement that closes a phase. */
export interface Milestone {
  title: string
  text: string
}

export interface Phase {
  id: string
  /** Short label, e.g. "Aşama 1". */
  label: string
  title: string
  /** Big two-line heading, e.g. ['Marka ve', 'strateji.']; line 2 is lime. */
  headline: [string, string]
  /** The phase's leading characters, shown small next to it. */
  characters: Character[]
  /** Turkish summary of the phase. */
  description: string
  /**
   * "Bu aşamanın sonunda elinizde": 3–4 one-line results in business
   * language, no technical terms. Shown on the overview cards.
   */
  outcomes: string[]
  /** Optional duration; the roadmap shows weeks only when every phase has one. */
  durationWeeks?: number
  /** What must happen before work starts ("Kapı"), e.g. "Sözleşme imzası". Keep money out of it:
   *  payments are shown only in the Investment section. */
  gate: string
  /** The event that triggers the advance payment, e.g. "Sözleşme imzası". */
  startEvent: string
  packages: WorkPackage[]
  /** Lane layout of the packages on the phase map. */
  map: PhaseMap
  /** The meeting that closes the phase. */
  delivery: Milestone
  /** Extra agreements started at the end of the phase (e.g. monthly contract). */
  followUps?: Milestone[]
  /** Priced items of this phase. The phase total is their sum. */
  payments: LineItem[]
  /** Share of the phase total paid up front; the rest is paid at delivery. */
  advancePercent: number
}

export interface Roadmap {
  /** Phase highlighted as current / next. Defaults to the first phase. */
  activePhaseId?: string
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
  /**
   * Portfolio categories only: `products` answers "what are you looking for?",
   * `sectors` answers "which field are you in?". The mini-site mega menu and the
   * sitemap tree split the portfolio into these two groups.
   */
  group?: 'products' | 'sectors'
}

export interface Sitemap {
  pages: SitemapPage[]
  /**
   * Page count quoted in the proposal (hero and Site Haritası). Set it to keep
   * the quoted number fixed while the page list changes; when unset, the
   * pages are counted.
   */
  quotedPageCount?: number
}

export interface LineItem {
  title: string
  /** Turkish description, optional. */
  description?: string
  price: number
  /** Optional split note, e.g. "Başta 500, teslimde 500". */
  note?: string
}

export interface Pricing {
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

export interface PhaseTotal {
  phaseId: string
  total: number
}

export interface PricingSummary {
  phases: PhaseTotal[]
  total: number
}

export interface PaymentInstallment {
  phaseId: string
  phaseLabel: string
  kind: 'advance' | 'delivery'
  /** Share of the phase total. */
  percent: number
  amount: number
  /** When it is due, e.g. the phase gate or its delivery meeting. */
  trigger: string
  /** 1-based index among all installments. */
  index: number
}
