import { useRef, useState } from 'react'
import { ArrowUpRight, MousePointerClick } from 'lucide-react'
import { Pill } from '@/components/common/Brand'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { SiteWindow } from '@/components/portfolio/SiteWindow'
import { displayUrl, portfolio, type PortfolioSite } from '@/data/portfolio'

/*
 * "Yaptığımız işler": sites we worked on (data/portfolio.ts). Same card
 * language as the page previews. A card opens the site in a browser window
 * inside our page (SiteWindow), never in a new tab.
 */
export function Portfolio() {
  const [site, setSite] = useState<PortfolioSite | null>(null)
  const [open, setOpen] = useState(false)
  const opener = useRef<HTMLButtonElement | null>(null)

  return (
    <section id="work" className="relative overflow-x-clip py-section">
      <div className="container-page">
        <SectionHeading
          index="05"
          eyebrow="İşlerimiz"
          accent="blue"
          title={['Yaptığımız', 'web siteleri.']}
          description="Daha önce üzerinde çalıştığımız sitelerden birkaçı. Bir karta tıklayın, site bu sayfanın içinde bir pencerede açılır; masaüstü ve telefon görünümü arasında geçiş yapabilirsiniz."
          className="mb-10 md:mb-12"
        />

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((item, i) => (
            <li key={item.slug}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-2xl hover:shadow-black/40 has-focus-visible:ring-2 has-focus-visible:ring-ring">
                  <div className="relative border-b border-border bg-[var(--brand-ink-700)] p-2 pt-0">
                    <div className="flex h-7 items-center gap-1.5 px-1" aria-hidden>
                      <span className="size-2 rounded-full bg-[#ff5f57]" />
                      <span className="size-2 rounded-full bg-[#febc2e]" />
                      <span className="size-2 rounded-full bg-[#28c840]" />
                      <span className="ml-2 truncate text-[10px] text-muted-foreground">
                        {displayUrl(item.url)}
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-white">
                      {/* A long screenshot; on hover it slowly scrolls down the page. */}
                      <img
                        src={`/portfolio/${item.slug}.webp`}
                        alt={`${item.name} sitesinin ekran görüntüsü`}
                        width={720}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 size-full object-cover object-top transition-[object-position] duration-700 ease-out group-hover:object-bottom group-hover:duration-[7000ms] group-hover:ease-in-out motion-reduce:transition-none"
                      />
                      <span className="absolute inset-0 grid place-items-center bg-background/0 opacity-0 transition-all duration-300 group-hover:bg-background/30 group-hover:opacity-100">
                        <span className="flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">
                          <MousePointerClick className="size-4" aria-hidden /> Siteyi aç
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <span className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-medium">{item.name}</h3>
                      <ArrowUpRight
                        className="mt-1 size-4 shrink-0 text-subtle-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                        aria-hidden
                      />
                    </span>
                    <span className="flex flex-wrap items-center gap-2 text-xs text-subtle-foreground">
                      {item.role && <Pill tone="lime">{item.role}</Pill>}
                      {item.sector} · {item.country}
                    </span>
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </span>
                  </div>
                  {/* Stretched button: the whole card opens the window. */}
                  <button
                    type="button"
                    onClick={(e) => {
                      opener.current = e.currentTarget
                      setSite(item)
                      setOpen(true)
                    }}
                    aria-label={`${item.name} sitesini pencerede aç`}
                    aria-haspopup="dialog"
                    className="absolute inset-0 z-10 rounded-2xl outline-none"
                  />
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <SiteWindow site={site} open={open} onOpenChange={setOpen} returnFocusTo={opener} />
    </section>
  )
}
