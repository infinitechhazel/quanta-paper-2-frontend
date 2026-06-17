// app/products/page.tsx

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight, Download, Leaf } from "lucide-react"
import { SiteShell, PageHero, SectionHeading } from "@/components/layout/site-layout"
import { products } from "@/data/products"

export const metadata = {
  title: "Products — Quanta Paper Corporation",
  description:
    "Industrial eco-pulp product range: hygiene tissue, napkin stock, bath tissue, industrial kraft and finished packaging. Custom GSM and private label available.",
}

const CATEGORIES = ["All", "Tissue", "Hygiene", "Kraft", "Packaging"] as const

export default function ProductsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Product range"
        title={
          <>
            Five product lines.{" "}
            <span className="italic text-primary">One sustainable substrate.</span>
          </>
        }
        intro="Hygiene tissue, napkin stock, bath rolls, industrial kraft and finished packaging — each grade engineered from sugarcane and bamboo eco-pulp, manufactured on continuous lines and converted to your private-label specification."
        cta={{ label: "Request Product Information", href: "/contact" }}
      />

      {/* Category nav — static render; active state requires a client component if you want interactivity */}
      <section className="border-b border-border bg-muted/30">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c, i) => (
              <button
                key={c}
                className={`rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-wider ${
                  i === 0
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background hover:bg-muted"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <a
            href="/catalog.pdf"
            className="inline-flex items-center gap-2 rounded-sm border border-foreground/30 px-4 py-2 text-xs font-semibold hover:bg-foreground hover:text-background"
          >
            <Download className="h-3.5 w-3.5" /> Download Catalog
          </a>
        </div>
      </section>

      {/* Featured spotlight */}
      <section className="border-b border-border">
        <div className="container-x py-20">
          <SectionHeading eyebrow="Featured" title="Flagship line: Fresh Premium Eco-Pulp Tissue." />
          <div className="mt-10 grid gap-px bg-border lg:grid-cols-12">
            <div className="bg-background lg:col-span-7">
              <Image
                src={products[0].image}
                alt={products[0].name}
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between bg-background p-8 lg:col-span-5">
              <div>
                <div className="eyebrow">{products[0].code}</div>
                <h3 className="mt-3 font-display text-3xl font-bold">{products[0].name}</h3>
                <p className="mt-4 text-muted-foreground">{products[0].blurb}</p>
                <dl className="mt-6 grid grid-cols-2 gap-y-3 text-sm">
                  <dt className="text-muted-foreground">GSM range</dt>
                  <dd className="font-semibold">{products[0].gsm}</dd>
                  <dt className="text-muted-foreground">Grade</dt>
                  <dd className="font-semibold">{products[0].grade}</dd>
                  <dt className="text-muted-foreground">MOQ</dt>
                  <dd className="font-semibold">12 tonnes</dd>
                  <dt className="text-muted-foreground">Lead time</dt>
                  <dd className="font-semibold">21 days (FOB)</dd>
                </dl>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/products/${products[0].slug}`}
                  className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  View Datasheet
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-sm border border-foreground/30 px-5 py-3 text-sm font-semibold hover:bg-foreground hover:text-background"
                >
                  Request Info <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog grid */}
      <section className="kraft-grain border-b border-border">
        <div className="container-x py-20">
          <SectionHeading eyebrow="Catalog" title="Complete product catalog." />
          <div className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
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
                      {p.category}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold leading-tight">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.blurb}</p>
                  <dl className="grid grid-cols-2 gap-1.5 border-t border-border pt-3 text-xs">
                    <dt className="text-muted-foreground">GSM</dt>
                    <dd className="font-semibold">{p.gsm}</dd>
                    <dt className="text-muted-foreground">Grade</dt>
                    <dd className="font-semibold">{p.grade}</dd>
                  </dl>
                  <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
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
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="border-b border-border">
        <div className="container-x py-20">
          <SectionHeading eyebrow="Industry applications" title="Where Quanta paper ships." />
          <div className="mt-10 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
            {[
              { i: "Retail Private Label",    d: "Branded SKUs converted to spec for grocery, drug and warehouse retailers." },
              { i: "Healthcare & Hygiene",    d: "Hospital systems, dental groups, and laboratory consumables." },
              { i: "Hospitality & HoReCa",   d: "Hotel chains, airline service, and contract catering." },
              { i: "Industrial Converters",   d: "Corrugated, bag, and food-service converters needing reliable rolls." },
            ].map((a) => (
              <div key={a.i} className="bg-background p-7">
                <div className="font-display text-lg font-semibold">{a.i}</div>
                <p className="mt-2 text-sm text-muted-foreground">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grade comparison table */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Compare grades"
            title="Choose the right substrate for your line."
          />
          <div className="mt-10 overflow-x-auto rounded-sm border border-border bg-background">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-4 font-medium">Code</th>
                  <th className="px-5 py-4 font-medium">Product</th>
                  <th className="px-5 py-4 font-medium">GSM</th>
                  <th className="px-5 py-4 font-medium">Grade</th>
                  <th className="px-5 py-4 font-medium">MOQ</th>
                  <th className="px-5 py-4 font-medium" />
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.code} className="border-t border-border">
                    <td className="px-5 py-4 font-mono text-xs">{p.code}</td>
                    <td className="px-5 py-4 font-display font-semibold">{p.name}</td>
                    <td className="px-5 py-4">{p.gsm}</td>
                    <td className="px-5 py-4">{p.grade}</td>
                    <td className="px-5 py-4">12 t</td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/products/${p.slug}`}
                        className="font-semibold text-primary hover:underline"
                      >
                        View →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Sustainability CTA */}
      <section className="forest-grain border-b border-border text-primary-foreground">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Leaf className="h-7 w-7 text-primary-foreground/80" />
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Every grade. Zero virgin tree pulp.
            </h2>
            <p className="mt-5 max-w-xl text-primary-foreground/80">
              All five product lines are formulated from sugarcane fiber and bamboo
              pulp. Fiber-origin certificates accompany every shipment.
            </p>
          </div>
          <div className="flex flex-wrap items-end gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-primary-foreground px-6 py-3.5 text-sm font-semibold text-primary hover:opacity-90"
            >
              Request Product Information <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="/catalog.pdf"
              className="inline-flex items-center gap-2 rounded-sm border border-primary-foreground/50 px-6 py-3.5 text-sm font-semibold hover:bg-primary-foreground/10"
            >
              <Download className="h-4 w-4" /> Catalog
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}