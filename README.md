# chizzgy-kilavuz-pricing

Interactive client proposal and project delivery presentation template for Chizzgy Studio. Built with Vite, React, TypeScript, Tailwind CSS v4, and Motion.

It is a single page we send to a client before a website project starts. It shows:

1. **Hero:** client × Chizzgy, project title, a short summary and key numbers.
2. **Roadmap (written for CEOs):** an executive summary (one-line project sentence, total, phases, payments), the phases side by side with "Bu aşamanın sonunda elinizde" and the amount, the payment flow on one timeline, a "Sizden beklenenler" checklist (approval meetings, delivery meetings, payments), and the work packages in closed "Detayları gör" panels.
3. **Sitemap:** the pages of the future website, shown as a tree.
4. **Page previews:** clickable mini-website mockups inside a fake browser window.
5. **Investment:** line items grouped by phase, the total, the payment schedule, and what is or isn't included.
6. **Next steps:** the "Onayla & Başla" (approve & start) button, contact details and the date the proposal expires.

## Run it

Requires Node.js 20.19+ (tested on Node 24).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
npm run lint       # ESLint
npm run format     # Prettier (sorts Tailwind classes too)
```

`dist/` is a static site, so you can host it anywhere (Netlify, Vercel, Cloudflare Pages, S3).

## New client: edit `src/data/project.ts`

All content lives in **`src/data/project.ts`**. For a new proposal you only edit that file. The types are in `src/data/types.ts`, so your editor autocompletes every field and flags anything missing.

**Language:** everything the client sees is in Turkish: section titles, labels, descriptions, the mini-site mockups and the UI text (buttons, tooltips, screen-reader labels). Dates are formatted with `tr-TR`. The code and its comments stay in English.

| Block     | What to change                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `client`  | `name`, `brandName` (used inside the mockups), `domain` (shown in the address bar), `projectName`, `summary`, `date`, `validUntil` (ISO `YYYY-MM-DD`), `currency` (`AZN` by default), optional `logo` (a file in `/public`, shown on a white tile in the hero and in the mockup header)                                                                                                                                                                              |
| `agency`  | Chizzgy contact details shown in the footer                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `roadmap` | `summary` (one line), optional `activePhaseId`, `phases[]`: `label`, `title`, `description`, `outcomes[]` (3–4 one-line results, business language), `gate`, `startEvent` (what triggers the advance, e.g. "Sözleşme imzası"), `packages[]` (`code`, `title`, optional `plainTitle`, `steps[]`, `note`), `map` (lane layout), `delivery`, optional `followUps[]`, `payments[]` (`title`, `description`, `price`, `note`), `advancePercent`, optional `durationWeeks` |
| `sitemap` | `pages[]`: `id`, `title`, `path`, `description`, `previewId`, `children[]` (any depth), optional `screenshots[]`, `navLabel` (short menu label), `featured` (highlighted), `template` (drawn dashed)                                                                                                                                                                                                                                                                 |
| `pricing` | `included[]`, `excluded[]`                                                                                                                                                                                                                                                                                                                                                                                                                                           |

Things to know:

- **Totals and the payment schedule are calculated for you.** A phase total is the sum of its `payments`; the project total is the sum of the phases. Each phase becomes two installments: `advancePercent` of its total at the gate and the rest at the delivery meeting (the rest absorbs rounding).
- **Phase maps:** each step is `{ label, detail?, approval?, at?, id? }`. `label` is 2–4 words under the node; `detail` appears on hover/tap and may keep technical terms; `approval: true` draws a lime "Sizin onayınız" milestone and adds it to the "Sizden beklenenler" checklist (named by the package's `plainTitle`). `at` pins a step to a map column so lanes line up. `map.rows` orders the lanes (`['A', 'C']` = C continues A on one line); `map.parallel`, `map.entry`, `map.lateStart` and `map.links` (dashed arrows between step `id`s) add the bracket, the entry badge, a lane fed by a link and dependencies. `durationWeeks` is optional; weeks appear only when every phase has one. In dev mode the console warns about an invalid `advancePercent` or duplicate sitemap ids. Keep technical terms out of `outcomes`.
- **Print / PDF:** print the page in A4 landscape; the roadmap summary and the three phases fit on one page, payments and "Sizden beklenenler" on the next, then one page per phase map (detail panels print open, without animation).
- **Screenshots:** put image files in `public/inspiration/` and list them on a page:
  ```ts
  screenshots: [{ src: '/inspiration/ref-1.png', alt: 'Hero reference', caption: 'Böyük başlıq' }]
  ```
  They appear as an "Inspiration" gallery inside that page's preview window.
- **Sitemap layout:** the first page is the root (Ana Sayfa); the other top-level pages form the top menu. Any section whose children have children of their own (here Portfolyo) gets its own "… Yapısı" block below the overview.
- **One template, many pages:** all portfolio categories and sub-categories use `previewId: 'portfolio-category'`; the `category()` helper in `project.ts` builds them. The project detail page is marked `template: true`.
- **Sample projects** in `src/previews/kit/content.ts` carry `tags` (sitemap page ids). A category page lists every project tagged with it or any of its sub-categories, which is how the real CMS will work.
- **Pages without a `previewId`** open a generic content page built from their title and description.

### Re-skinning for a client

Every color, radius, spacing value and font is a CSS variable in **`src/styles/tokens.css`**. `globals.css` maps those variables onto Tailwind classes, so you never need to edit it to re-skin. The `--preview-*` variables control the look of the client's mini-site mockups, separately from the proposal's own look.

Fonts are self-hosted through `@fontsource-variable` (no CDN). Archivo (headings) and Inter (body) include every Turkish letter (ç, ğ, ı, İ, ö, ş, ü). Archivo stands in for the Chizzgy display face, Halyard Display, which is licensed and not bundled. To switch to Halyard, add its webfont files and change the one `--font-family-display` line in `tokens.css`. `index.html` sets `lang="tr"`, so uppercase labels render `i` as `İ`.

The client logo lives in `public/logos/kilavuz.png` (with the white background removed). The Chizzgy mark and wordmark live in `public/brand/`, and `public/favicon.svg` is the vector Chizzgy mark.

### Chizzgy brand

The page follows the Chizzgy brand file ("Chizzgy - edited for web.pdf"). The artwork in `public/brand/` was extracted from that file unchanged. Do not redraw, recolor or stretch it.

| File                       | What it is                                                              |
| -------------------------- | ----------------------------------------------------------------------- |
| `char-*.webp`              | Full-body characters (pink, purple, blue, orange, green)                |
| `avatar-*.webp`            | Head stickers, used at the start of each roadmap lane                   |
| `pattern.svg`              | Blob pattern, used only at the top (hero) and bottom (closing + footer) |
| `mark.svg`, `wordmark.svg` | White Chizzgy logo                                                      |

Each character stands for one kind of work. Set it with `character` on every work package and `characters` on every phase:

| Character | Work                                         |
| --------- | -------------------------------------------- |
| pink      | Design (brandbook, UI/UX)                    |
| purple    | Cybersecurity                                |
| blue      | Web and technical (sitemap, backend, launch) |
| orange    | Production (videos, shoots, monthly content) |
| green     | Marketing & growth (strategy, SEO, GEO, AIO) |

Building blocks live in `src/components/common/Brand.tsx`:

- `BrandTitle` is the two-line heading: line 1 white, line 2 in a character accent (lime by default). Each phase sets its two lines in `headline`.
- `Pill` is the small rounded label.
- `FlipText` makes highlighted text (heading line 2, "Tasarım", "ÇİZGİ") turn letter by letter like 3D cubes. On hover the letters turn up 90° and stay there; on leave they turn back. Both moves ripple out from the letter nearest the pointer, 40 ms per letter of distance. The turns run in JS with the Web Animations API, a running turn is never cut short, and nothing moves when the user prefers reduced motion. Its styles are the `.flip-*` classes in `globals.css`.
- `Figure` and `Avatar` show the characters.

Colors come from the characters:

- Each section heading has its own accent (`accent` on `SectionHeading`).
- Each phase uses the color of its first character for its number, heading, amounts and pills.
- Lime is kept for the total, approvals, payments and the closing band.

The pattern spans the full width at the top (hero, fading downward) and bottom (closing band and footer, fading in from the top) with vertical feathering only. Characters are hidden in print.

## Add a new preview page

1. Create `src/previews/pages/PricingPreview.tsx`:

   ```tsx
   import { crumbsFor } from '../kit/site'
   import { MiniPageHeader, MiniSection } from '../kit/ui'
   import type { PreviewProps } from '../types'

   export function PricingPreview({ page, navigate }: PreviewProps) {
     return (
       <>
         <MiniPageHeader
           crumbs={crumbsFor(page)}
           title="Fiyatlar"
           lead="Kısa Türkçe açıklama…"
           onCrumb={navigate}
         />
         <MiniSection>{/* your mockup */}</MiniSection>
       </>
     )
   }
   ```

2. Add `'pricing'` to the `PreviewId` union in `src/data/types.ts`.
3. Register it in `src/previews/registry.ts` (`pricing: PricingPreview`), and give it an icon in `src/components/common/PageIcon.tsx`.
4. Use it in `project.ts`: `{ id: 'fiyatlar', title: 'Fiyatlar', path: '/fiyatlar', previewId: 'pricing', … }`.

Tips for preview components:

- They render inside `<BrowserFrame>`, which is a CSS **container**. For responsive layouts, use container-query variants (`@2xl:`, `@3xl:`, `@4xl:`), not viewport ones (`md:`, `lg:`). That way the mockup reacts to the frame's width and to the desktop/mobile toggle.
- Use the light `preview-*` colors (`bg-preview-bg`, `text-preview-fg`, `bg-preview-accent`) and the kit in `src/previews/kit/` (`MiniButton`, `MiniSection`, `MiniHeading`, `Art` for placeholder images).
- `navigate('contact')` moves the mini-site to another page. It accepts a page `id` or a `previewId` (so `navigate('contact')` finds the page `iletisim`), and the browser's back/forward buttons work.
- Overlays such as lightboxes should be portaled into `useFrameOverlay()` so they stay pinned to the frame (see `kit/projects.tsx` and the blog reader in `BlogPreview.tsx`).
- The mini-site shell (`MiniSite.tsx`) adds the fixed "Teklif Al" button and the floating WhatsApp button to every page.
- `interactive` is `false` for the small thumbnails, so skip timers and autoplay in that case.

## Project structure

```
src/
  components/
    common/     Reveal, SectionHeading, logos, PageIcon
    layout/     Header (sticky nav + scroll-spy)
    sections/   Hero, Roadmap, Sitemap, PagePreviews, Investment, NextSteps
    ui/         shadcn/ui components (Radix)
  previews/     BrowserFrame, MiniSite shell, PreviewProvider (dialog), registry
    pages/      one mockup per page type
    kit/        shared mockup building blocks, sample projects, sitemap helpers
  data/         project.ts (content), types.ts
  lib/          utils (cn), format (money, dates), pricing, sitemap helpers
  hooks/        useActiveSection, useElementWidth
  styles/       tokens.css, globals.css
```

## Notes

- **TypeScript is pinned to 6.0.** `create-vite` now installs TypeScript 7, but `typescript-eslint` doesn't support it yet (its peer range is `<6.1`).
- **shadcn/ui uses the Radix base** (`npx shadcn@latest add <component>` works as usual). shadcn now defaults to Base UI; this project chose Radix explicitly.
- **Animations respect `prefers-reduced-motion`.** Motion is configured with `reducedMotion="user"`, scroll reveals are skipped, and CSS transitions are cut to near-zero.
