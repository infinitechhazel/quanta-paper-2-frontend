import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
} from "lucide-react";

import {
  SiteShell,
  PageHero,
  SectionHeading,
} from "@/components/layout/site-layout";

import factoryImg from "@/assets/factory.png";
import heroPulp from "@/assets/hero-pulp.png";
import catKraft from "@/assets/cat-kraft.png";
import catPackaging from "@/assets/cat-packaging.png";
import productTissue from "@/assets/product-tissue.png";

export const metadata = {
  title: "News & Updates — Quanta Paper Corporation",
  description:
    "Industry news, sustainability initiatives, product launches and company updates from Quanta Paper Corporation.",
};

type Article = {
  cat:
    | "Industry"
    | "Sustainability"
    | "Product"
    | "Company"
    | "Events";
  title: string;
  date: string;
  read: string;
  img: any;
  excerpt: string;
};

const ARTICLES: Article[] = [
  {
    cat: "Sustainability",
    title:
      "Quanta retrofits Mill Two with closed-loop water system, cutting freshwater draw 41%",
    date: "May 14, 2026",
    read: "6 min read",
    img: factoryImg,
    excerpt:
      "The Rajahmundry facility now recovers 98.6% of process water, returning the rest to closed irrigation loops.",
  },
  {
    cat: "Product",
    title:
      "New 14 GSM hygiene tissue passes BRCGS Issue 6 audit at full production scale",
    date: "Apr 02, 2026",
    read: "4 min read",
    img: productTissue,
    excerpt:
      "The lightest grade in the Eco-Pulp Program is now cleared for food-contact and healthcare converters across the EU.",
  },
  {
    cat: "Industry",
    title:
      "Global tissue demand projected to grow 4.8% CAGR through 2030, says Smithers Pira",
    date: "Mar 18, 2026",
    read: "5 min read",
    img: heroPulp,
    excerpt:
      "Industrial converters and private-label retailers will drive growth — primarily in APAC and MENA markets.",
  },
  {
    cat: "Company",
    title:
      "Quanta exceeds 186,000 tonnes annual output across two facilities",
    date: "Feb 11, 2026",
    read: "3 min read",
    img: catKraft,
    excerpt:
      "FY25 production milestone reached, with Mill One contributing 118K tonnes and Mill Two 68K tonnes.",
  },
  {
    cat: "Events",
    title:
      "See Quanta at Tissue World Düsseldorf · Stand 4-B22 · 8–10 Sep 2026",
    date: "Jan 30, 2026",
    read: "2 min read",
    img: catPackaging,
    excerpt:
      "Our R&D and Global Exports teams will be on-stand with the new 14 GSM hygiene grade and live converter samples.",
  },
  {
    cat: "Sustainability",
    title:
      "Carbon-per-tonne disclosure now printed on every Quanta bill of lading",
    date: "Dec 06, 2025",
    read: "5 min read",
    img: heroPulp,
    excerpt:
      "Procurement teams receive third-party verified CO₂e numbers attached to every shipment, with no extra paperwork.",
  },
];

const CATS = [
  "All",
  "Industry",
  "Sustainability",
  "Product",
  "Company",
  "Events",
] as const;

export default function NewsPage() {
  const [hero, ...rest] = ARTICLES;

  return (
    <SiteShell>
      <PageHero
        eyebrow="Newsroom"
        title={
          <>
            From the mill floor and the{" "}
            <span className="italic text-primary">
              global tissue desk.
            </span>
          </>
        }
        intro="Industry analysis, sustainability progress, product launches and company updates — written for procurement, sustainability and converter teams."
        cta={{
          label: "Subscribe for Updates",
          href: "/contact",
        }}
      />

      {/* Filters */}
      <section className="border-b border-border bg-muted/30">
        <div className="container-x flex flex-wrap gap-2 py-5">
          {CATS.map((c, i) => (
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
      </section>

      {/* Hero article */}
      <section className="border-b border-border">
        <div className="container-x grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Image
              src={hero.img}
              alt={hero.title}
              className="aspect-video w-full rounded-sm object-cover"
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
              {hero.cat} · Feature
            </div>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              {hero.title}
            </h2>

            <p className="mt-5 text-muted-foreground">
              {hero.excerpt}
            </p>

            <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {hero.date}
              </span>

              <span>{hero.read}</span>
            </div>

            <a
              href="#"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              Read the full article{" "}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Article grid */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Latest"
            title="Recent updates."
          />

          <div className="mt-10 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <article
                key={a.title}
                className="flex flex-col bg-background"
              >
                <Image
                  src={a.img}
                  alt={a.title}
                  className="aspect-[16/10] w-full object-cover"
                />

                <div className="flex flex-1 flex-col p-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-secondary">
                    {a.cat}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug">
                    {a.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm text-muted-foreground">
                    {a.excerpt}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {a.date}
                    </span>

                    <a
                      href="#"
                      className="font-semibold text-primary hover:underline"
                    >
                      Read →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe */}
      <section className="forest-grain border-b border-border text-primary-foreground">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="eyebrow text-primary-foreground/70">
              Quarterly briefing
            </span>

            <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Subscribe for procurement-grade updates.
            </h2>

            <p className="mt-5 max-w-xl text-primary-foreground/80">
              One email per quarter. Industry data, sustainability
              progress, capacity announcements. No sales pitches.
            </p>
          </div>

          <form
            className="flex flex-wrap gap-3 lg:col-span-5"
          >
            <input
              type="email"
              placeholder="you@company.com"
              className="min-w-[220px] flex-1 rounded-sm border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/60 outline-none focus:border-primary-foreground"
            />

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-sm bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary hover:opacity-90"
            >
              Subscribe <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>

      {/* Talk to sales */}
      <section className="border-b border-border">
        <div className="container-x flex flex-wrap items-center justify-between gap-6 py-16">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Want to discuss any of these stories?
          </h2>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Talk to Sales <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}