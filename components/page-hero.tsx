import Link from "next/link"

type Crumb = { label: string; href?: string }

type Props = {
  title: string
  subtitle?: string
  crumbs?: Crumb[]
}

export function PageHero({ title, subtitle, crumbs }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-primary/10 bg-secondary/45">
      <div className="mx-auto grid max-w-7xl items-end gap-8 px-6 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-7">
              <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {crumbs.map((crumb, index) => (
                  <li key={index} className="flex items-center gap-2">
                    {crumb.href ? <Link href={crumb.href} className="transition-colors hover:text-primary">{crumb.label}</Link> : <span className="text-primary">{crumb.label}</span>}
                    {index < crumbs.length - 1 && <span aria-hidden="true" className="text-primary/40">/</span>}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <span className="inline-block h-1 w-14 rounded-full bg-primary" aria-hidden="true" />
          <h1 className="mt-5 max-w-3xl text-balance font-serif text-5xl font-semibold leading-[1.05] text-primary md:text-6xl">{title}</h1>
        </div>
        {subtitle && <p className="max-w-xl border-l-2 border-accent pl-6 text-pretty text-lg leading-8 text-muted-foreground">{subtitle}</p>}
      </div>
    </section>
  )
}
