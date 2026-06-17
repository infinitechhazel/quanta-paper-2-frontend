// app/manufacturing/page.tsx

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Box, Container, Factory, Gauge, ShieldCheck, Truck } from "lucide-react"
import { SiteShell, PageHero, SectionHeading } from "@/components/layout/site-layout"
import factoryImg from "@/assets/factory.png"

export const metadata = {
  title: "Manufacturing — Quanta Paper Corporation",
  description:
    "Two mills. 186,000 tonnes/year. Continuous-line production engineered for procurement — PO to FOB in 21 days.",
}

const WORKFLOW = [
  { n: "01", t: "Fiber intake", d: "Sugarcane bagasse & bamboo culms received, baled, weighed." },
  { n: "02", t: "Pulping",      d: "Low-chemical mechanical pulping. Closed-loop water." },
  { n: "03", t: "Refining",    d: "Calibrated fiber length for target GSM and strength." },
  { n: "04", t: "Forming",     d: "Twin-wire former, 240 m/min, in-line moisture control." },
  { n: "05", t: "Drying",      d: "Yankee dryer with 41% heat recovery to thermal load." },
  { n: "06", t: "Converting",  d: "Slitting, rewinding, embossing — to private-label spec." },
  { n: "07", t: "QA & packing",d: "Lot quarantine; export cartons; ISPM-15 pallets." },
  { n: "08", t: "Dispatch",    d: "Container-loaded; CO₂ measured; BOL with COA attached." },
]

const MACHINERY = [
  { m: "Continuous tissue line #1", s: "Voith MasterJet former · 2,800 mm trim · 240 m/min" },
  { m: "Continuous tissue line #2", s: "Andritz PrimeLineST · 2,600 mm trim · 220 m/min" },
  { m: "Kraft line #3",             s: "Beloit twin-wire · 3,200 mm trim · 80–140 GSM range" },
  { m: "Converting hall A",         s: "PCMC Forte rewinders · 8 lanes · embossing & ply-bonding" },
  { m: "Converting hall B",         s: "Fosber corrugator + RDC die-cutters for kraft conversion" },
]

const QC_GATES = [
  { i: ShieldCheck, t: "Inbound fiber QA", d: "Bale-by-bale moisture, ash, contaminant check." },
  { i: Gauge,       t: "In-line sensors",  d: "GSM, caliper, brightness, moisture monitored continuously." },
  { i: Factory,     t: "Hourly lab panel", d: "Tensile, opacity, wet strength, brightness sampled." },
  { i: Box,         t: "Pre-dispatch hold",d: "Lot quarantine until COA approved by duty QA manager." },
]

export default function ManufacturingPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Manufacturing capability"
        title={
          <>
            Two mills.{" "}
            <span className="italic text-primary">186,000 tonnes</span>.{" "}
            <br />
            Continuous-line discipline.
          </>
        }
        intro="Quanta operates two integrated mills in Tamil Nadu and Andhra Pradesh — engineered for procurement teams who need predictable supply, container-ready palletization and a 21-day PO-to-FOB clock."
        cta={{ label: "Schedule a Consultation", href: "/contact" }}
      />

      {/* Factory overview */}
      <section className="border-b border-border">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Image
              src={factoryImg}
              alt="Quanta paper mill"
              className="aspect-video w-full rounded-sm object-cover"
            />
          </div>
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Facilities" title="Two mills, one supply chain." />
            <div className="mt-8 grid gap-px bg-border">
              {[
                {
                  n: "Mill One · Coimbatore (TN)",
                  y: "Commissioned 1986 · expanded 2014",
                  c: "118K tonnes / year · tissue + kraft",
                },
                {
                  n: "Mill Two · Rajahmundry (AP)",
                  y: "Commissioned 1994 · retrofit 2021",
                  c: "68K tonnes / year · hygiene tissue specialist",
                },
              ].map((f) => (
                <div key={f.n} className="bg-background p-6">
                  <div className="font-display text-lg font-semibold">{f.n}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{f.y}</div>
                  <div className="mt-3 font-mono text-xs uppercase tracking-wider text-secondary">
                    {f.c}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capacity stats */}
      <section className="forest-grain border-b border-border text-primary-foreground">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Production capacity"
            title="Numbers your planner can plan against."
          />
          <div className="mt-12 grid grid-cols-2 gap-px bg-primary-foreground/15 lg:grid-cols-4">
            {[
              ["186K t", "Annual output"],
              ["98.4%",  "On-time dispatch"],
              ["21 d",   "PO → FOB"],
              ["1,240",  "Skilled workforce"],
              ["3",      "Production lines"],
              ["8",      "Converting lanes"],
              ["42",     "Export markets"],
              ["24 / 7", "Continuous operation"],
            ].map(([k, v]) => (
              <div key={v} className="forest-grain p-8">
                <div className="font-display text-4xl font-bold">{k}</div>
                <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-primary-foreground/70">
                  {v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="border-b border-border">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Manufacturing workflow"
            title="Fiber to FOB, in eight stages."
          />
          <ol className="mt-12 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW.map((w) => (
              <li key={w.n} className="bg-background p-6">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
                  Stage {w.n}
                </div>
                <div className="mt-3 font-display text-lg font-semibold">{w.t}</div>
                <p className="mt-2 text-sm text-muted-foreground">{w.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Machinery */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Machinery showcase"
            title="Tier-1 equipment, calibrated for hygiene-grade."
          />
          <div className="mt-10 overflow-hidden rounded-sm border border-border bg-background">
            <table className="w-full text-sm">
              <tbody>
                {MACHINERY.map((m, i) => (
                  <tr key={m.m} className={i === 0 ? "" : "border-t border-border"}>
                    <td className="px-6 py-5 align-top">
                      <div className="font-display text-lg font-semibold">{m.m}</div>
                    </td>
                    <td className="px-6 py-5 text-sm text-muted-foreground">{m.s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* QC gates */}
      <section className="border-b border-border">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Quality control checkpoints"
            title="Four gates. Zero hand-waving."
          />
          <div className="mt-10 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
            {QC_GATES.map((g) => (
              <div key={g.t} className="bg-background p-7">
                <g.i className="h-6 w-6 text-secondary" />
                <div className="mt-5 font-display text-lg font-semibold">{g.t}</div>
                <p className="mt-2 text-sm text-muted-foreground">{g.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Logistics" title="Container-loaded, export-ready." />
            <p className="mt-6 text-muted-foreground">
              Quanta ships from three Indian ports — Chennai, Krishnapatnam and Cochin —
              with established forwarders for the EU, GCC, North America, LATAM, and Oceania.
            </p>
          </div>
          <div className="grid gap-px bg-border sm:grid-cols-2 lg:col-span-7">
            {[
              { i: Container,  t: "FCL · 20' / 40' HC", d: "Stuffed at-mill; ISPM-15 pallets." },
              { i: Truck,      t: "Inland haulage",      d: "Owned + partner fleet to all 3 ports." },
              { i: Box,        t: "Master cartons",      d: "5-ply recycled kraft, retail-print available." },
              { i: ShieldCheck,t: "Lot traceability",    d: "BOL carries COA, CO₂ per tonne, FSC trace ID." },
            ].map((l) => (
              <div key={l.t} className="bg-background p-6">
                <l.i className="h-6 w-6 text-secondary" />
                <div className="mt-5 font-display text-lg font-semibold">{l.t}</div>
                <p className="mt-2 text-sm text-muted-foreground">{l.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-b border-border">
        <div className="container-x flex flex-wrap items-center justify-between gap-6 py-16">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Bring your line spec. Let&apos;s plan capacity.
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Schedule a Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </SiteShell>
  )
}