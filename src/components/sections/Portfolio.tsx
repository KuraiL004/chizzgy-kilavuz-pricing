import { ArrowUpRight, MousePointerClick } from 'lucide-react'
import { Pill } from '@/components/common/Brand'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { displayUrl, portfolio } from '@/data/portfolio'

/*
 * "Yaptığımız web siteleri": sites we worked on (data/portfolio.ts). Same card
 * language as the page previews. Hovering a card scrolls its screenshot down
 * the page; clicking opens the real site in a new tab.
 */
export function Portfolio() {
  return (
    <section id="work" className="relative overflow-x-clip py-section">
      <div className="container-page">
        <SectionHeading
          index="05"
          eyebrow="Web Sitelerimiz"
          accent="blue"
          title={['Yaptığımız', 'web siteleri.']}
          description="Daha önce üzerinde çalıştığımız sitelerden birkaçı. Bir kartın üzerine geldiğinizde sitenin görüntüsü aşağı doğru kayar; tıkladığınızda site yeni sekmede açılır."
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
                  {/* Stretched link: the whole card opens the site in a new tab. */}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.name} sitesini yeni sekmede aç`}
                    className="absolute inset-0 z-10 rounded-2xl outline-none"
                  />
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
