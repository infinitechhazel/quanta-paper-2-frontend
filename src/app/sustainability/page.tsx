import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Leaf,
  Recycle,
  TreePine,
  Zap,
} from "lucide-react";

import { SiteShell, PageHero, SectionHeading } from "@/components/layout/site-layout";
import heroPulp from "@/assets/hero-pulp.png";

const PROCESS = [
  {
    n: "01",
    t: "Harvest residue",
    d: "Sugarcane bagasse and 4-year bamboo culms sourced within 600 km of mill.",
  },
  {
    n: "02",
    t: "Mechanical pulping",
    d: "Chemical-light pulping replaces conventional kraft cooking.",
  },
  {
    n: "03",
    t: "Closed-loop washing",
    d: "Process water recovered, filtered and returned to the line — zero discharge.",
  },
  {
    n: "04",
    t: "Continuous-line forming",
    d: "Sheet formed on calibrated wires, 240 m/min, in-line moisture control.",
  },
  {
    n: "05",
    t: "Drying & finishing",
    d: "Heat recovered from dryers powers 41% of mill thermal load.",
  },
  {
    n: "06",
    t: "Converted & shipped",
    d: "Lot-tagged with fiber-origin certificate; CO₂ recorded on the BOL.",
  },
];

const CERTS = [
  "FSC® C-119284",
  "PEFC™",
  "ISO 14001",
  "EU Ecolabel",
  "BRCGS Hygiene",
  "SEDEX SMETA 4P",
];

export const metadata = {
  title: "Sustainability — Quanta Paper Corporation",
  description:
    "Eco-pulp manufactured from sugarcane and bamboo. Closed-loop water, renewable energy, and third-party verified carbon per tonne.",
};

export default function SustainabilityPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Sustainability"
        title={
          <>
            Paper, without the{" "}
            <span className="italic text-primary">
              deforestation tax.
            </span>
          </>
        }
        intro="Quanta replaces virgin tree pulp with sugarcane bagasse and bamboo — renewable inputs that yield consistent hygiene-grade performance, measured against a 2018 baseline that travels with every shipment."
        cta={{ label: "Partner With Us", href: "/contact" }}
      />

      {/* Big stats */}
      <section className="border-b border-border">
        <div className="container-x grid gap-px bg-border py-0 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: TreePine, k: "1.2M", v: "Trees preserved annually" },
            { i: Droplets, k: "38%", v: "Less water per tonne" },
            { i: Zap, k: "62%", v: "Renewable energy mix" },
            { i: Recycle, k: "0", v: "Effluent to waterways" },
          ].map(({ i: Icon, k, v }) => (
            <div key={v} className="bg-background p-10">
              <Icon className="h-6 w-6 text-secondary" />

              <div className="mt-6 font-display text-5xl font-bold text-primary lg:text-6xl">
                {k}
              </div>

              <div className="mt-2 text-sm text-muted-foreground">
                {v}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Eco-pulp process"
            title="From cane field to converter, in six steps."
          />

          <div className="mt-12 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((p) => (
              <div key={p.n} className="bg-background p-7">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
                  Step {p.n}
                </div>

                <div className="mt-3 font-display text-xl font-semibold">
                  {p.t}
                </div>

                <p className="mt-2 text-sm text-muted-foreground">
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sourcing */}
      <section className="border-b border-border">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Image
              src={heroPulp}
              alt="Eco-pulp fiber"
              className="aspect-[4/3] w-full rounded-sm object-cover"
              priority={false}
            />
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Sourcing"
              title="Bamboo and sugarcane, traceable to the plot."
            />

            <div className="mt-8 grid gap-px bg-border sm:grid-cols-2">
              {[
                {
                  f: "Sugarcane bagasse",
                  o: "62% of fiber input. Sourced from 14 sugar mills within 600 km of our Tamil Nadu facility.",
                },
                {
                  f: "Bamboo culms",
                  o: "34% of fiber input. 4-year rotation. Andhra Pradesh growers under FSC chain-of-custody.",
                },
                {
                  f: "Functional additives",
                  o: "4% of input. Food-contact safe, BRCGS audited, fully disclosed on COA.",
                },
                {
                  f: "Zero virgin tree pulp",
                  o: "Not a single sheet of Quanta paper contains pulp from a felled tree.",
                },
              ].map((s) => (
                <div key={s.f} className="bg-background p-6">
                  <div className="font-display text-lg font-semibold">
                    {s.f}
                  </div>

                  <p className="mt-2 text-sm text-muted-foreground">
                    {s.o}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Resource / carbon */}
      <section className="forest-grain border-b border-border text-primary-foreground">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow text-primary-foreground/70">
              Carbon & resources
            </span>

            <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Per-tonne, on the bill of lading.
            </h2>

            <p className="mt-6 text-primary-foreground/80">
              Every shipment leaves the mill with a verified CO₂e number
              printed on the BOL. We do not estimate, we measure. SGS audits
              the methodology annually.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-px bg-primary-foreground/15 lg:col-span-7">
            {[
              ["−42%", "CO₂e per tonne vs. 2018"],
              ["1,840 L", "Process water per tonne"],
              ["62%", "Renewable energy share"],
              ["41%", "Heat recovered from dryers"],
            ].map(([k, v]) => (
              <div key={v} className="forest-grain p-8 lg:p-10">
                <div className="font-display text-4xl font-bold lg:text-5xl">
                  {k}
                </div>

                <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-primary-foreground/70">
                  {v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recycling */}
      <section className="border-b border-border">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Recycling initiatives"
            title="Closing the loop, beyond the mill gate."
          />

          <div className="mt-10 grid gap-px bg-border md:grid-cols-3">
            {[
              {
                i: Recycle,
                t: "Post-industrial recovery",
                d: "Converter trim returned to our pulp line via partner haulers.",
              },
              {
                i: Droplets,
                t: "Closed-loop water",
                d: "98.6% of process water recovered, filtered and reused.",
              },
              {
                i: Leaf,
                t: "Buyer take-back program",
                d: "Pilot program with 4 EU retailers: spent rolls returned to mill.",
              },
            ].map((r) => (
              <div key={r.t} className="bg-background p-7">
                <r.i className="h-6 w-6 text-secondary" />

                <div className="mt-5 font-display text-xl font-semibold">
                  {r.t}
                </div>

                <p className="mt-2 text-sm text-muted-foreground">
                  {r.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certs */}
      <section className="kraft-grain border-b border-border">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Certifications"
            title="Independently audited."
          />

          <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {CERTS.map((c) => (
              <div key={c} className="bg-background px-6 py-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-secondary">
                  Certified
                </div>

                <div className="mt-2 font-display text-xl font-semibold">
                  {c}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/certifications"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4"
            >
              View full certification portal{" "}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x flex flex-wrap items-center justify-between gap-6 py-16">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Build a sustainable supply chain with Quanta.
          </h2>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Partner With Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}