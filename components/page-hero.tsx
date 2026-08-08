import Link from "next/link"

type Crumb = { label: string; href?: string }
type Props = { title: string; subtitle?: string; crumbs?: Crumb[] }

export function PageHero({ title, subtitle, crumbs }: Props) {
  return (
    <section className="border-b-2 border-primary bg-secondary/55">
      <div className="mx-auto grid max-w-7xl items-end gap-8 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-[1fr_0.9fr] md:py-20 lg:px-10">
        <div>
          {crumbs && <nav aria-label="Breadcrumb" className="mb-7"><ol className="flex flex-wrap items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{crumbs.map((crumb, index) => <li key={index} className="flex items-center gap-2">{crumb.href ? <Link href={crumb.href} className="hover:text-primary">{crumb.label}</Link> : <span className="text-primary">{crumb.label}</span>}{index < crumbs.length - 1 && <span aria-hidden="true" className="text-primary/50">/</span>}</li>)}</ol></nav>}
          <div className="h-1 w-16 bg-primary" aria-hidden="true" />
          <h1 className="mt-5 max-w-3xl text-balance font-serif text-4xl font-semibold leading-[1.05] text-primary sm:text-5xl md:text-6xl">{title}</h1>
        </div>
        {subtitle && <p className="max-w-xl border-l-2 border-accent pl-5 text-pretty text-base leading-7 text-muted-foreground sm:pl-6 sm:text-lg sm:leading-8">{subtitle}</p>}
      </div>
    </section>
  )
}

// Boxy editorial page hero aligned with the earthy reference visual language.
