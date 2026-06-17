import Image from "next/image";

import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  HeartPulse,
  MapPin,
  Plane,
  Users,
} from "lucide-react";

import {
  SiteShell,
  PageHero,
  SectionHeading,
} from "@/components/layout/site-layout";

import factoryImg from "@/assets/factory.png";
import heroPulp from "@/assets/hero-pulp.png";

export const metadata = {
  title: "Careers — Quanta Paper Corporation",
  description:
    "Build a career in industrial paper manufacturing with Quanta. Roles across production, R&D, exports and sustainability.",
};

const ROLES = [
  {
    t: "Process Engineer · Tissue Line",
    l: "Coimbatore, IN",
    dept: "Production",
    type: "Full-time",
  },
  {
    t: "Senior R&D Scientist · Eco-Pulp Formulation",
    l: "Coimbatore, IN",
    dept: "R&D",
    type: "Full-time",
  },
  {
    t: "Export Sales Manager · EMEA",
    l: "Coimbatore, IN / Remote",
    dept: "Sales",
    type: "Full-time",
  },
  {
    t: "Sustainability Reporting Lead",
    l: "Coimbatore, IN",
    dept: "Sustainability",
    type: "Full-time",
  },
  {
    t: "Quality Assurance Manager",
    l: "Rajahmundry, IN",
    dept: "QA",
    type: "Full-time",
  },
  {
    t: "Converting Line Supervisor",
    l: "Rajahmundry, IN",
    dept: "Production",
    type: "Full-time",
  },
  {
    t: "Mechanical Maintenance Technician",
    l: "Coimbatore, IN",
    dept: "Engineering",
    type: "Full-time",
  },
  {
    t: "Graduate Trainee · Operations 2026",
    l: "Both mills",
    dept: "Graduate program",
    type: "Trainee",
  },
];

const STEPS = [
  {
    n: "01",
    t: "Apply online",
    d: "Submit your CV and a short note about why you'd like to join Quanta.",
  },
  {
    n: "02",
    t: "Recruiter screen",
    d: "A 25-minute call with our People team within 5 business days.",
  },
  {
    n: "03",
    t: "Technical interview",
    d: "Hiring manager and one peer. On-site or video, your choice.",
  },
  {
    n: "04",
    t: "Mill visit",
    d: "Final-round candidates spend half a day at the relevant facility.",
  },
  {
    n: "05",
    t: "Offer",
    d: "Most candidates receive a written offer within 3 business days of mill visit.",
  },
];

export default function CareersPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Careers at Quanta"
        title={
          <>
            Build a career in{" "}
            <span className="italic text-primary">
              industrial paper
            </span>{" "}
            — without the deforestation.
          </>
        }
        intro="Quanta employs 1,240 people across two mills, an R&D centre and a global sales desk. We hire engineers, scientists, operators, traders and sustainability professionals who want their work measured in tonnes, not slides."
        cta={{
          label: "Apply Now",
          href: "/contact",
        }}
      />

      {/* Culture */}
      <section className="border-b border-border">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Image
              src={factoryImg}
              alt="Mill team"
              className="aspect-[4/3] w-full rounded-sm object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Culture"
              title="Industrial, optimistic, accountable."
            />

            <div className="mt-8 space-y-5 text-muted-foreground">
              <p>
                Quanta is a manufacturing company first. Decisions
                are taken close to the mill floor, results are
                measured in dispatch numbers, and seniority is
                earned by people who can stabilise a line at 3 a.m.
              </p>

              <p>
                We are also a sustainability company. The same
                engineer who debugs a yankee dryer can tell you
                exactly how much CO₂e went out on yesterday&apos;s
                container — and how to make that number smaller next
                quarter.
              </p>

              <p>
                If you like serious work, long-term thinking and
                supply chains that actually move physical things,
                you will be at home here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Benefits"
            title="What we offer."
          />

          <div className="mt-10 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                i: HeartPulse,
                t: "Health & family cover",
                d: "Premium health insurance for you, your spouse and two children.",
              },
              {
                i: GraduationCap,
                t: "Learning budget",
                d: "₹80,000 / yr for technical courses, ISO certifications and conferences.",
              },
              {
                i: Plane,
                t: "Relocation support",
                d: "Full relocation package for mill-side hires, including school transition.",
              },
              {
                i: Briefcase,
                t: "Stock-linked bonus",
                d: "Annual bonus tied to mill KPIs and group-wide dispatch performance.",
              },
              {
                i: Users,
                t: "Mentorship",
                d: "Every new hire is paired with a senior mentor for the first 18 months.",
              },
              {
                i: MapPin,
                t: "Two-mill mobility",
                d: "Internal moves between Coimbatore and Rajahmundry are encouraged.",
              },
              {
                i: HeartPulse,
                t: "Mental wellbeing",
                d: "Confidential counselling, sabbatical option after 5 years.",
              },
              {
                i: GraduationCap,
                t: "Tuition reimbursement",
                d: "Up to 80% support for post-graduate study in relevant fields.",
              },
            ].map((b) => (
              <div key={b.t} className="bg-background p-6">
                <b.i className="h-6 w-6 text-secondary" />

                <div className="mt-4 font-display text-base font-semibold">
                  {b.t}
                </div>

                <p className="mt-1.5 text-sm text-muted-foreground">
                  {b.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open positions */}
      <section className="border-b border-border">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Open positions"
            title="We're hiring across eight teams."
          />

          <div className="mt-10 divide-y divide-border border-y border-border">
            {ROLES.map((r) => (
              <div
                key={r.t}
                className="grid items-center gap-4 py-5 md:grid-cols-[1.5fr_1fr_0.8fr_0.6fr_auto]"
              >
                <div>
                  <div className="font-display text-lg font-semibold">
                    {r.t}
                  </div>

                  <div className="mt-1 text-xs text-muted-foreground md:hidden">
                    {r.l} · {r.dept}
                  </div>
                </div>

                <div className="hidden text-sm text-muted-foreground md:block">
                  {r.l}
                </div>

                <div className="hidden text-sm md:block">
                  {r.dept}
                </div>

                <div className="hidden font-mono text-[11px] uppercase tracking-wider text-secondary md:block">
                  {r.type}
                </div>

                <a
                  href="#apply"
                  className="inline-flex items-center gap-1.5 justify-self-start rounded-sm bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 md:justify-self-end"
                >
                  Apply <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workplace gallery */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Workplace"
            title="Where you'd actually work."
          />

          <div className="mt-10 grid gap-px bg-border md:grid-cols-3">
            {[factoryImg, heroPulp, factoryImg].map((src, i) => (
              <Image
                key={i}
                src={src}
                alt={`Workplace image ${i + 1}`}
                className="aspect-[4/3] w-full object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Application process */}
      <section className="border-b border-border">
        <div className="container-x py-20">
          <SectionHeading
            eyebrow="Application process"
            title="Five steps. Two to three weeks."
          />

          <ol className="mt-12 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((s) => (
              <li key={s.n} className="bg-background p-6">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
                  Step {s.n}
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

      {/* Apply CTA */}
      <section
        id="apply"
        className="forest-grain border-b border-border text-primary-foreground"
      >
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="eyebrow text-primary-foreground/70">
              Ready to apply?
            </span>

            <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Send your CV — we read every one.
            </h2>

            <p className="mt-5 max-w-xl text-primary-foreground/80">
              Don&apos;t see your role above? We always welcome
              speculative applications from operators, engineers,
              scientists and commercial talent.
            </p>
          </div>

          <form
            className="grid gap-3 lg:col-span-5"
          >
            <input
              placeholder="Full name"
              className="rounded-sm border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-3 text-sm placeholder:text-primary-foreground/60 outline-none focus:border-primary-foreground"
            />

            <input
              placeholder="Email"
              type="email"
              className="rounded-sm border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-3 text-sm placeholder:text-primary-foreground/60 outline-none focus:border-primary-foreground"
            />

            <input
              placeholder="Role you're applying for"
              className="rounded-sm border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-3 text-sm placeholder:text-primary-foreground/60 outline-none focus:border-primary-foreground"
            />

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary hover:opacity-90"
            >
              Apply Now <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>
    </SiteShell>
  );
}