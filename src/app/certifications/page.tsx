import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileCheck2,
} from "lucide-react";

import { SiteShell, PageHero, SectionHeading } from "@/components/layout/site-layout";

export const metadata = {
  title: "Certifications & Compliance — Quanta Paper",
  description:
    "FSC, ISO 9001, ISO 14001, BRCGS, SEDEX, EU Ecolabel and more — every shipment travels with audit-ready documentation.",
};

const CERTS = [
  {
    c: "FSC® C-119284",
    b: "Forest Stewardship Council",
    v: "Valid until Mar 2027",
    d: "Chain-of-custody for sugarcane and bamboo fiber sourcing.",
  },
  {
    c: "ISO 9001:2015",
    b: "International Standards Org.",
    v: "Valid until Aug 2026",
    d: "Quality management system across both mills.",
  },
  {
    c: "ISO 14001:2015",
    b: "International Standards Org.",
    v: "Valid until Aug 2026",
    d: "Environmental management system audited annually.",
  },
  {
    c: "PEFC™ 30-31-1182",
    b: "PEFC International",
    v: "Valid until Nov 2026",
    d: "Sustainable forest management chain-of-custody.",
  },
  {
    c: "BRCGS Hygiene",
    b: "BRCGS Global Standards",
    v: "Issue 6 · 2025",
    d: "Food-contact hygiene certification for tissue grades.",
  },
  {
    c: "SEDEX SMETA 4P",
    b: "Sedex Members Ethical Trade Audit",
    v: "Audit 2025-04",
    d: "Labour, health & safety, environment, business ethics.",
  },
  {
    c: "EU Ecolabel",
    b: "European Commission",
    v: "License 028/2024",
    d: "Tissue paper environmental performance criteria.",
  },
  {
    c: "Halal · IFANCA",
    b: "Islamic Food and Nutrition Council",
    v: "Valid until Jul 2026",
    d: "Halal-compliant tissue and napkin production.",
  },
  {
    c: "REACH",
    b: "EU Chemicals Regulation",
    v: "Compliant 2025",
    d: "All chemical inputs registered and within limits.",
  },
];

const STANDARDS = [
  {
    s: "EU 1935/2004",
    d: "Materials & articles in food contact",
  },
  {
    s: "FDA 21 CFR 176.170",
    d: "Components of food-contact paper",
  },
  {
    s: "EN 643",
    d: "Recovered paper grade list",
  },
  {
    s: "ISTA 3A",
    d: "Packaged-products transit test",
  },
  {
    s: "TAPPI T 410/T 411",
    d: "Basis weight & caliper test methods",
  },
  {
    s: "OEKO-TEX®",
    d: "Substances of very high concern screen",
  },
];

const QC_STEPS = [
  {
    n: "01",
    t: "Inbound fiber inspection",
    d: "Bale-by-bale moisture, ash and contaminant check at intake.",
  },
  {
    n: "02",
    t: "In-line process control",
    d: "Continuous GSM, caliper and brightness sensors on the wire.",
  },
  {
    n: "03",
    t: "Lab test panel",
    d: "Hourly samples: tensile, opacity, wet strength, brightness.",
  },
  {
    n: "04",
    t: "Pre-dispatch QA hold",
    d: "Lot quarantine until COA approved by QA manager on duty.",
  },
  {
    n: "05",
    t: "Third-party audit",
    d: "Quarterly buyer audits and annual SGS surveillance.",
  },
];

export default function CertsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Certifications & compliance"
        title={
          <>
            Audit-ready,{" "}
            <span className="italic text-primary">
              shipment after shipment.
            </span>
          </>
        }
        intro="Quanta operates under nine active certifications and complies with the global standards your procurement and quality teams need. Every lot ships with documentation accepted across 42 markets."
        cta={{
          label: "Request Documentation",
          href: "/contact",
        }}
      />

      {/* Cert grid */}
      <section className="border-b border-border">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Active certifications"
            title="Nine certifications. Independently audited."
          />

          <div className="mt-12 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
            {CERTS.map((c) => (
              <article
                key={c.c}
                className="flex flex-col bg-background p-7"
              >
                <FileCheck2 className="h-7 w-7 text-secondary" />

                <h3 className="mt-5 font-display text-xl font-semibold">
                  {c.c}
                </h3>

                <div className="mt-1 text-xs text-muted-foreground">
                  {c.b}
                </div>

                <p className="mt-4 flex-1 text-sm text-muted-foreground">
                  {c.d}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs">
                  <span className="font-mono uppercase tracking-wider text-secondary">
                    {c.v}
                  </span>

                  <a
                    href="#"
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance standards */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Compliance standards"
            title="Standards we test and ship against."
          />

          <div className="mt-10 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
            {STANDARDS.map((s) => (
              <div
                key={s.s}
                className="flex items-start gap-4 bg-background p-6"
              >
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-secondary" />

                <div>
                  <div className="font-display text-lg font-semibold">
                    {s.s}
                  </div>

                  <div className="mt-1 text-sm text-muted-foreground">
                    {s.d}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QA process */}
      <section className="border-b border-border">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Quality assurance"
            title="Five gates between fiber and FOB."
          />

          <ol className="mt-12 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-5">
            {QC_STEPS.map((s) => (
              <li key={s.n} className="bg-background p-6">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
                  Gate {s.n}
                </div>

                <div className="mt-3 font-display text-lg font-semibold">
                  {s.t}
                </div>

                <p className="mt-2 text-sm text-muted-foreground">
                  {s.d}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testing procedures */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Testing procedures"
            title="Lab discipline, hour by hour."
          />

          <div className="mt-10 overflow-x-auto rounded-sm border border-border bg-background">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 text-left">Test</th>
                  <th className="px-5 py-3 text-left">Method</th>
                  <th className="px-5 py-3 text-left">Frequency</th>
                  <th className="px-5 py-3 text-left">Spec band</th>
                </tr>
              </thead>

              <tbody>
                {[
                  [
                    "Basis weight",
                    "TAPPI T 410",
                    "Every 60 min",
                    "14–18 GSM ± 0.4",
                  ],
                  [
                    "Caliper",
                    "TAPPI T 411",
                    "Every 60 min",
                    "55–65 µm",
                  ],
                  [
                    "Tensile MD",
                    "ISO 1924-2",
                    "Every 4 hours",
                    "≥ 95 N/m",
                  ],
                  [
                    "Wet strength",
                    "TAPPI T 456",
                    "Every shift",
                    "≥ 12 N/m",
                  ],
                  [
                    "Brightness",
                    "ISO 2470",
                    "Every shift",
                    "82 ± 2",
                  ],
                  [
                    "Hygiene panel",
                    "BRCGS issue 6",
                    "Every lot",
                    "Pass / Hold",
                  ],
                ].map((r) => (
                  <tr key={r[0]} className="border-t border-border">
                    {r.map((c, i) => (
                      <td
                        key={i}
                        className={`px-5 py-3 ${
                          i === 0
                            ? "font-display font-semibold"
                            : ""
                        } ${
                          i === 1
                            ? "font-mono text-xs"
                            : ""
                        }`}
                      >
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="forest-grain border-b border-border text-primary-foreground">
        <div className="container-x flex flex-wrap items-center justify-between gap-6 py-16">
          <div>
            <span className="eyebrow text-primary-foreground/70">
              Documentation
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Need a specific certificate for tender submission?
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-primary-foreground px-6 py-3.5 text-sm font-semibold text-primary hover:opacity-90"
          >
            Request Documentation{" "}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}