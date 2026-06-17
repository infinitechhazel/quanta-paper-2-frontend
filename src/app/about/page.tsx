// app/about/page.tsx

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Factory, Globe2, Leaf } from "lucide-react"
import { SiteShell, PageHero, SectionHeading } from "@/components/layout/site-layout"
import factoryImg from "@/assets/factory.png"
import heroPulp from "@/assets/hero-pulp.png"

export const metadata = {
  title: "About — Quanta Paper Corporation",
  description:
    "Four decades of industrial paper manufacturing. Family-founded in 1986, now exporting eco-pulp tissue and kraft to 42+ markets.",
}

const TIMELINE = [
  { y: "1986", t: "Founded in Coimbatore",      d: "Single 12-tonne/day kraft line serves regional converters." },
  { y: "1994", t: "Second mill commissioned",   d: "Andhra Pradesh facility doubles annual capacity to 38K tonnes." },
  { y: "2003", t: "First export contract",       d: "GCC retail buyer signs three-year private-label tissue agreement." },
  { y: "2011", t: "Eco-Pulp Program launched",  d: "R&D pivots away from virgin tree pulp; sugarcane fiber enters formula." },
  { y: "2017", t: "Bamboo blend perfected",      d: "Hygiene-grade tissue passes BRCGS audit at full production scale." },
  { y: "2021", t: "Zero-effluent retrofit",      d: "Closed-loop water system installed across both mills." },
  { y: "2025", t: "186K tonnes / 42 markets",   d: "Quanta supplies procurement teams across six continents." },
]

const LEADERSHIP = [
  { name: "Anita Krishnan",        role: "Chief Executive Officer",          since: "Since 2014" },
  { name: "Rohit Iyer",            role: "Chief Operations Officer",         since: "Since 2009" },
  { name: "Dr. Meera Subramanian", role: "Director, R&D and Sustainability", since: "Since 2011" },
  { name: "Tomás Vega",            role: "VP, Global Exports",               since: "Since 2018" },
]

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="About Quanta Paper"
        title={
          <>
            Four decades of paper,{" "}
            <span className="italic text-primary">re-engineered</span> for a
            forest-free future.
          </>
        }
        intro="Founded in 1986 as a regional kraft mill in Coimbatore, Quanta Paper Corporation has grown into a global eco-pulp manufacturer supplying procurement teams across 42 markets — without sourcing a single virgin tree."
        cta={{ label: "Request a Quote", href: "/contact" }}
      />

      {/* Story + image */}
      <section className="border-b border-border">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Our story"
              title={<>From a single kraft line to a continuous-supply manufacturer.</>}
            />
            <div className="mt-8 space-y-5 text-muted-foreground">
              <p>
                Quanta began as a family-run paper mill serving local converters in Tamil
                Nadu. In the late 2000s, founder N. Krishnan made a directional bet that
                global retail would not accept deforestation as a cost of doing business.
              </p>
              <p>
                Over the next decade, the company rebuilt its substrate from the fiber up —
                replacing virgin tree pulp with a calibrated sugarcane-bamboo blend that
                meets hygiene-grade standards at industrial volume.
              </p>
              <p>
                Today Quanta operates two mills, employs 1,240 people, and ships 186,000
                tonnes of paper a year to retailers, hospitality groups, and converters in
                six continents.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Image
              src={heroPulp}
              alt="Eco-pulp fiber detail"
              className="aspect-[4/5] w-full rounded-sm object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission · Vision · Philosophy */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x py-20">
          <SectionHeading eyebrow="Mission · Vision · Philosophy" title="What we manufacture for." />
          <div className="mt-10 grid gap-px bg-border md:grid-cols-3">
            {[
              {
                icon: Leaf,
                label: "Mission",
                text: "Manufacture export-grade paper without sourcing a single virgin tree, at price points procurement teams can stand behind.",
              },
              {
                icon: Globe2,
                label: "Vision",
                text: "A global paper supply chain where every tonne shipped carries a verified carbon, water and fiber footprint.",
              },
              {
                icon: Factory,
                label: "Manufacturing philosophy",
                text: "Continuous-line discipline. Closed-loop water. Auditable inputs. No shortcuts that the next ISO audit would catch.",
              },
            ].map((b) => (
              <div key={b.label} className="bg-background p-8">
                <b.icon className="h-6 w-6 text-secondary" />
                <div className="eyebrow mt-5">{b.label}</div>
                <p className="mt-3 font-display text-xl leading-snug">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability commitment */}
      <section className="forest-grain border-b border-border text-primary-foreground">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow text-primary-foreground/70">Sustainability commitment</span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Measured, not marketed.
            </h2>
            <p className="mt-6 max-w-md text-primary-foreground/80">
              Every Quanta shipment travels with a fiber-origin certificate, a water-use
              ledger, and a third-party verified carbon line. Buyers can audit any lot,
              any month, against our 2018 baseline.
            </p>
            <Link
              href="/sustainability"
              className="mt-8 inline-flex items-center gap-2 border-b border-primary-foreground/60 pb-1 text-sm font-semibold"
            >
              See the impact data <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-px bg-primary-foreground/15 lg:col-span-7">
            {[
              ["1.2M", "Trees preserved / year"],
              ["38%",  "Less water per tonne"],
              ["62%",  "Renewable energy mix"],
              ["0",    "Effluent to waterways"],
            ].map(([k, v]) => (
              <div key={v} className="forest-grain p-8 lg:p-10">
                <div className="font-display text-5xl font-bold lg:text-6xl">{k}</div>
                <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-primary-foreground/70">
                  {v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="border-b border-border">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Leadership"
            title="The team accountable to every shipment."
          />
          <div className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP.map((l) => (
              <div key={l.name} className="bg-background p-7">
                <div className="aspect-square w-full kraft-grain rounded-sm" />
                <div className="mt-5 font-display text-xl font-semibold">{l.name}</div>
                <div className="mt-1 text-sm text-muted-foreground">{l.role}</div>
                <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-secondary">
                  {l.since}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x py-20">
          <SectionHeading eyebrow="Company growth" title="Forty years on one timeline." />
          <ol className="mt-12 grid gap-px bg-border md:grid-cols-2">
            {TIMELINE.map((t) => (
              <li key={t.y} className="flex gap-6 bg-background p-7">
                <div className="font-display text-3xl font-bold text-primary">{t.y}</div>
                <div>
                  <div className="font-display text-lg font-semibold">{t.t}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{t.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Factory + global reach */}
      <section className="border-b border-border">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Image
              src={factoryImg}
              alt="Quanta mill at dusk"
              className="aspect-[4/3] w-full rounded-sm object-cover"
            />
            <div className="mt-6 grid grid-cols-2 gap-px bg-border">
              {[
                ["2",      "Production mills"],
                ["186K t", "Annual output"],
                ["1,240",  "Employees"],
                ["98.4%",  "On-time dispatch"],
              ].map(([k, v]) => (
                <div key={v} className="bg-background p-5">
                  <div className="font-display text-2xl font-bold">{k}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {v}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Global reach"
              title="42 markets. Six continents. One supply chain."
            />
            <div className="mt-8 grid gap-px bg-border sm:grid-cols-2">
              {[
                { r: "North America",   c: "USA · Canada · Mexico" },
                { r: "European Union",  c: "DE · FR · NL · ES · IT" },
                { r: "GCC & MENA",      c: "UAE · KSA · Egypt · Morocco" },
                { r: "South-East Asia", c: "Singapore · Malaysia · VN" },
                { r: "Oceania",         c: "Australia · New Zealand" },
                { r: "LATAM",           c: "Brazil · Chile · Colombia" },
              ].map((g) => (
                <div key={g.r} className="bg-background p-5">
                  <div className="eyebrow">{g.r}</div>
                  <div className="mt-2 font-display text-base">{g.c}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/manufacturing"
                className="inline-flex items-center gap-2 rounded-sm border border-foreground/30 px-5 py-3 text-sm font-semibold hover:bg-foreground hover:text-background"
              >
                Tour the manufacturing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}