// app/page.tsx  — Next.js 13+ App Router

import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Factory,
  Leaf,
  Globe2,
  ShieldCheck,
  Recycle,
  Droplets,
  TreePine,
  Zap,
} from "lucide-react"
import heroPulp from "@/assets/hero-pulp.png"
import productTissue from "@/assets/product-tissue.png"
import factoryImg from "@/assets/factory.png"
import { SiteShell } from "@/components/layout/site-layout"
import { products } from "@/data/products"
import Image from "next/image"

// ── Page-level metadata (replaces TanStack Router's head()) ──────────────────
export const metadata = {
  title: "Quanta Paper Corporation — Premium Eco-Pulp at Industrial Scale",
  description:
    "Export-grade tissue, kraft and packaging paper made with sugarcane and bamboo eco-pulp. Trusted by global B2B buyers in 42+ countries.",
}

// ── Default export is the page component ────────────────────────────────────
export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <CredibilityStrip />
      <ProductSpotlight />
      <Manufacturing />
      <Sustainability />
      <Catalog />
      <QuoteCta />
    </SiteShell>
  )
}

// ── Sections ─────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="container-x grid gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-secondary" />
            <span className="eyebrow">Series 04 · Eco-Pulp Program</span>
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-[5.5rem]">
            Fresh
            <br />
            <span className="italic text-primary">Premium</span>
            <br />
            Eco-Pulp.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Export-grade tissue and paper, engineered from sugarcane fiber and
            bamboo pulp. Manufactured at industrial scale for procurement teams
            who can&apos;t compromise on hygiene, performance, or provenance.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {/* Next.js Link uses href= instead of to= */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Request Bulk Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="/catalog.pdf"
              className="inline-flex items-center gap-2 rounded-sm border border-foreground/80 px-6 py-3.5 text-sm font-semibold hover:bg-foreground hover:text-background"
            >
              <Download className="h-4 w-4" /> Download Product Catalog
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-8 sm:grid-cols-4">
            {[
              ["42+", "Export markets"],
              ["186K", "Tonnes / year"],
              ["100%", "Eco-pulp blend"],
              ["38 yrs", "In operation"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="font-display text-3xl font-bold text-primary">
                  {k}
                </dt>
                <dd className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -inset-3 -z-10 kraft-grain rounded-sm" />
            {/* next/image instead of a plain <img> for optimisation */}
            <Image
              src={heroPulp}
              alt="Macro view of layered eco-pulp paper sheets with sugarcane and bamboo fibers"
              width={1600}
              height={1200}
              className="aspect-[4/5] w-full rounded-sm object-cover shadow-[0_30px_80px_-30px_oklch(0.32_0.055_155/0.4)]"
              priority
            />
            <div className="absolute -bottom-6 left-6 right-6 border border-border bg-background p-5 shadow-xl">
              <div className="eyebrow">Lot · QP-EP-0419</div>
              <div className="mt-2 font-display text-xl font-semibold leading-tight">
                Sugarcane &amp; Bamboo Blend
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                14.2 GSM · Hygiene-grade · FSC certified
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CredibilityStrip() {
  const items = [
    "AEON · Japan",
    "Carrefour · EU",
    "Walmart · LATAM",
    "Lulu · GCC",
    "Coles · AUS",
    "Loblaws · CAN",
  ]
  return (
    <section className="border-b border-border bg-muted/40">
      <div className="container-x flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-6">
        <div className="eyebrow text-muted-foreground">
          Supplying procurement teams at
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-display text-base font-medium tracking-tight opacity-80">
          {items.map((i) => (
            <span key={i}>{i}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductSpotlight() {
  return (
    <section className="border-b border-border">
      <div className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="lg:col-span-5">
          <div className="relative">
            <Image
              src={productTissue}
              alt="Premium eco tissue paper packaging with forest green label"
              width={1200}
              height={1400}
              className="aspect-[5/6] w-full rounded-sm object-cover"
            />
            <div className="absolute left-0 top-0 m-3 rounded-sm bg-background/95 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em]">
              Flagship · 01
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <span className="eyebrow">Featured Product</span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Fresh Premium <span className="italic text-primary">Eco-Pulp</span>{" "}
            Tissue
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            A hygiene-grade tissue engineered for absorbency and softness,
            produced without virgin tree pulp. Each sheet is built from a
            calibrated blend of sugarcane fiber and bamboo pulp — renewable
            inputs that yield consistent performance batch after batch.
          </p>

          <div className="mt-10 grid gap-px overflow-hidden rounded-sm bg-border sm:grid-cols-2">
            {[
              {
                icon: Droplets,
                label: "Absorbent performance",
                desc: "3.2× water retention vs. virgin pulp baseline.",
              },
              {
                icon: ShieldCheck,
                label: "Hygienic material",
                desc: "Food-contact safe, dermatologically tested.",
              },
              {
                icon: Leaf,
                label: "Eco-friendly origin",
                desc: "Sugarcane & bamboo, zero deforestation.",
              },
              {
                icon: Factory,
                label: "Premium packaging",
                desc: "Recycled kraft wrap, export-ready cartons.",
              },
            ].map((f) => (
              <div key={f.label} className="bg-background p-6">
                <f.icon className="h-5 w-5 text-secondary" />
                <div className="mt-4 font-display text-lg font-semibold">
                  {f.label}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {f.desc}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {/* Dynamic route: /products/[slug] in Next.js */}
            <Link
              href="/products/fresh-premium-eco-pulp"
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              View Product Datasheet
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm border border-foreground/30 px-5 py-3 text-sm font-semibold hover:bg-foreground hover:text-background"
            >
              Talk to Sales <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Manufacturing() {
  return (
    <section className="forest-grain text-primary-foreground">
      <div className="container-x grid gap-12 py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="eyebrow text-primary-foreground/70">
            Manufacturing
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Industrial-scale supply, engineered for procurement.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-primary-foreground/80">
            Two mills. Continuous-line production. Container-ready
            palletization. We move from PO to dispatch in under 21 days for
            standard SKUs.
          </p>
          <Image
            src={factoryImg}
            alt="Quanta Paper mill at dawn"
            width={1600}
            height={900}
            className="mt-10 aspect-video w-full rounded-sm object-cover opacity-90"
          />
        </div>
        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-px bg-primary-foreground/15">
            {[
              ["186K", "Tonnes annual output"],
              ["2", "Production facilities"],
              ["98.4%", "On-time dispatch"],
              ["21 d", "PO to FOB (avg.)"],
              ["42", "Export markets"],
              ["1,240", "Skilled workforce"],
            ].map(([k, v]) => (
              <div key={v} className="forest-grain p-8 lg:p-10">
                <div className="font-display text-5xl font-bold tracking-tight lg:text-6xl">
                  {k}
                </div>
                <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-primary-foreground/70">
                  {v}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-primary-foreground/20 pt-6">
            <div className="eyebrow text-primary-foreground/70">
              Export regions
            </div>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-display text-lg">
              <span>North America</span>
              <span className="text-primary-foreground/40">·</span>
              <span>European Union</span>
              <span className="text-primary-foreground/40">·</span>
              <span>GCC &amp; MENA</span>
              <span className="text-primary-foreground/40">·</span>
              <span>South-East Asia</span>
              <span className="text-primary-foreground/40">·</span>
              <span>Oceania</span>
              <span className="text-primary-foreground/40">·</span>
              <span>LATAM</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Sustainability() {
  const items = [
    { icon: TreePine, k: "1.2M", v: "Trees preserved annually" },
    { icon: Droplets, k: "38%", v: "Less water per tonne" },
    { icon: Zap, k: "62%", v: "Renewable energy mix" },
    { icon: Recycle, k: "0", v: "Process effluent to waterways" },
  ]
  return (
    <section className="border-b border-border">
      <div className="container-x grid gap-12 py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="eyebrow">Sustainability Impact</span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Paper, without the deforestation tax.
          </h2>
          <p className="mt-6 text-muted-foreground">
            Every tonne shipped from Quanta is independently measured against
            our 2018 baseline. The numbers travel with the cargo.
          </p>
          <Link
            href="/sustainability"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4"
          >
            Read 2025 Impact Report <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-px bg-border lg:col-span-8 lg:grid-cols-2">
          {items.map(({ icon: Icon, k, v }) => (
            <div key={v} className="bg-background p-8">
              <Icon className="h-6 w-6 text-secondary" />
              <div className="mt-5 font-display text-5xl font-bold text-primary">
                {k}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Catalog() {
  return (
    <section className="kraft-grain border-b border-border">
      <div className="container-x py-24">
        <div className="grid items-end gap-6 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <span className="eyebrow">Product Catalog</span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Five product lines. <br className="hidden sm:block" />
              One sustainable substrate.
            </h2>
          </div>
          <a
            href="/catalog.pdf"
            className="inline-flex w-fit items-center gap-2 rounded-sm border border-foreground/40 bg-background px-5 py-3 text-sm font-semibold hover:bg-foreground hover:text-background"
          >
            <Download className="h-4 w-4" /> Full Catalog PDF (12 MB)
          </a>
        </div>

        <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article key={p.code} className="group flex flex-col bg-background">
              <div className="overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.name}
                  width={1000}
                  height={1000}
                  className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {p.code}
                  </span>
                  <span className="rounded-sm bg-muted px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider">
                    {p.grade}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold leading-tight">
                  {p.name}
                </h3>
                <div className="text-sm text-muted-foreground">{p.gsm}</div>
                <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
                  {/* href string interpolation replaces params={{ slug }} */}
                  <Link
                    href={`/products/${p.slug}`}
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    View product
                  </Link>
                  <ArrowUpRight className="h-4 w-4 text-primary" />
                </div>
              </div>
            </article>
          ))}
          <div className="flex flex-col justify-between bg-primary p-8 text-primary-foreground">
            <Globe2 className="h-8 w-8 opacity-80" />
            <div>
              <div className="font-display text-2xl font-semibold leading-tight">
                Need a custom GSM, ply or pack size?
              </div>
              <p className="mt-3 text-sm text-primary-foreground/80">
                Our R&amp;D team formulates private-label substrates from MOQ 12
                tonnes.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 border-b border-primary-foreground/60 pb-1 text-sm font-semibold"
              >
                Talk to R&amp;D <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function QuoteCta() {
  return (
    <section className="border-b border-border bg-muted/40">
      <div className="container-x grid gap-10 py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="eyebrow">Start a procurement conversation</span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Ready to brief your next paper supplier?
          </h2>
          <p className="mt-6 max-w-xl text-muted-foreground">
            Share your spec sheet. A regional sales lead replies within one
            business day with pricing, MOQ and the nearest dispatch window.
          </p>
        </div>
        <div className="flex flex-wrap items-end gap-3 lg:col-span-5 lg:justify-end">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Request Quote <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="/catalog.pdf"
            className="inline-flex items-center gap-2 rounded-sm border border-foreground/30 px-6 py-3.5 text-sm font-semibold hover:bg-foreground hover:text-background"
          >
            <Download className="h-4 w-4" /> Catalog
          </a>
        </div>
      </div>
    </section>
  )
}