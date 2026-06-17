
import Link from "next/link"
import { ArrowRight, Download, Leaf, Phone, ShieldCheck } from "lucide-react"
import type { ReactNode } from "react"

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/certifications", label: "Certifications" },
  { href: "/news", label: "News" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="paper-grain flex min-h-screen flex-col text-foreground">
      <TopBar />
      <SiteNav />
      <main className="flex-1">{children}</main>
      <TrustStrip />
      <SiteFooter />
    </div>
  )
}

function TopBar() {
  return (
    <div className="forest-grain text-primary-foreground">
      <div className="container-x flex flex-wrap items-center justify-between gap-2 py-2 text-xs">
        <span className="font-mono tracking-wider opacity-80">
          GLOBAL EXPORTER · ISO 9001 · FSC® C-119284
        </span>
        <div className="flex items-center gap-5 opacity-90">
          <a
            href="tel:+14155550188"
            className="flex items-center gap-1.5 hover:opacity-100"
          >
            <Phone className="h-3 w-3" /> +1 (415) 555-0188
          </a>
          <span className="hidden sm:inline">sales@quantapaper.com</span>
          <span className="hidden md:inline-flex items-center gap-1.5">
            <Leaf className="h-3 w-3" /> Carbon-measured shipments
          </span>
        </div>
      </div>
    </div>
  )
}

// SiteNav uses no client-side hooks — active link highlighting needs
// the pathname, so we use a lightweight client wrapper just for that.
// If you don't need active styles, remove 'use client' from NavLinks.
import { NavLinks } from "./nav-links"

function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="container-x flex items-center justify-between gap-6 py-4">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-sm bg-primary text-primary-foreground">
            <span className="font-display text-xl font-bold leading-none">Q</span>
          </div>
          <div className="min-w-0 leading-tight">
            <div className="truncate font-display text-lg font-bold tracking-tight">
              Quanta Paper
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Corporation · est. 1986
            </div>
          </div>
        </Link>

        {/* Active-link detection requires usePathname → client component */}
        <NavLinks />

        <div className="flex items-center gap-2">
          <a
            href="/catalog.pdf"
            className="hidden items-center gap-1.5 rounded-sm border border-border px-3.5 py-2 text-xs font-medium hover:bg-muted md:inline-flex"
          >
            <Download className="h-3.5 w-3.5" /> Catalog
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            Request Quote <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Mobile / tablet scrollable nav */}
      <div className="border-t border-border xl:hidden">
        <div className="container-x flex overflow-x-auto py-2.5 text-xs font-medium">
          <NavLinks mobile />
        </div>
      </div>
    </header>
  )
}

function TrustStrip() {
  const badges = [
    "FSC® C-119284",
    "ISO 9001:2015",
    "ISO 14001",
    "BRCGS Hygiene",
    "SEDEX SMETA 4P",
    "EU Ecolabel",
  ]
  return (
    <section className="border-t border-border bg-muted/40">
      <div className="container-x flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
        <div className="flex items-center gap-2 eyebrow text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5" /> Audited & certified
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/70">
          {badges.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="forest-grain text-primary-foreground">
      <div className="container-x grid gap-10 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-sm bg-primary-foreground text-primary">
              <span className="font-display text-xl font-bold leading-none">Q</span>
            </div>
            <div>
              <div className="font-display text-lg font-bold">
                Quanta Paper Corporation
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">
                Industrial Eco-Pulp · since 1986
              </div>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm text-primary-foreground/75">
            Export-grade tissue and paper, manufactured at industrial scale from
            sugarcane and bamboo eco-pulp. Headquartered in Coimbatore, India
            with mills in Tamil Nadu and Andhra Pradesh.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-sm bg-primary-foreground px-4 py-2 text-xs font-semibold text-primary hover:opacity-90"
            >
              Request Quote <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href="/catalog.pdf"
              className="inline-flex items-center gap-1.5 rounded-sm border border-primary-foreground/50 px-4 py-2 text-xs font-semibold hover:bg-primary-foreground/10"
            >
              <Download className="h-3.5 w-3.5" /> Catalog
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 lg:col-span-7 lg:grid-cols-3">
          <FooterCol
            title="Products"
            items={[
              { label: "Eco-Pulp Tissue", href: "/products/fresh-premium-eco-pulp" },
              { label: "Napkin Stock", href: "/products" },
              { label: "Bath Tissue", href: "/products" },
              { label: "Industrial Kraft", href: "/products" },
              { label: "Packaging", href: "/products" },
            ]}
          />
          <FooterCol
            title="Company"
            items={[
              { label: "About", href: "/about" },
              { label: "Manufacturing", href: "/manufacturing" },
              { label: "Sustainability", href: "/sustainability" },
              { label: "Certifications", href: "/certifications" },
              { label: "Newsroom", href: "/news" },
              { label: "Careers", href: "/careers" },
            ]}
          />
          <FooterCol
            title="Procurement"
            items={[
              { label: "Request Quote", href: "/contact" },
              { label: "Talk to Sales", href: "/contact" },
              { label: "Sample Program", href: "/contact" },
              { label: "Logistics", href: "/manufacturing" },
            ]}
          />
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-5 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground/60">
          <span>© 2026 Quanta Paper Corporation · All rights reserved</span>
          <span>FSC® C-119284 · ISO 9001:2015 · BRCGS Hygiene</span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  items,
}: {
  title: string
  items: { label: string; href: string }[]
}) {
  return (
    <div>
      <div className="eyebrow text-primary-foreground/60">{title}</div>
      <ul className="mt-4 space-y-2.5 text-sm">
        {items.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-primary-foreground/85 hover:text-primary-foreground"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- Shared building blocks ---------- */

export function PageHero({
  eyebrow,
  title,
  intro,
  cta,
}: {
  eyebrow: string
  title: ReactNode
  intro: string
  cta?: { label: string; href: string }
}) {
  return (
    <section className="border-b border-border">
      <div className="container-x grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-secondary" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {intro}
          </p>
          {cta && (
            <Link
              href={cta.href}
              className="mt-10 inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              {cta.label} <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string
  title: ReactNode
  intro?: string
}) {
  return (
    <div className="max-w-3xl">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-5 text-muted-foreground">{intro}</p>}
    </div>
  )
}