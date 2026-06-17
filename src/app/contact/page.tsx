import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  SiteShell,
  PageHero,
} from "@/components/layout/site-layout";

export const metadata = {
  title: "Contact Sales — Quanta Paper Corporation",
  description:
    "Request a quote, talk to sales, or schedule a factory consultation. Regional sales leads reply within one business day.",
};

const OFFICES = [
  {
    r: "Sales · Americas",
    e: "americas@quantapaper.com",
    p: "+1 (415) 555-0188",
    t: "Mon–Fri · 09:00–18:00 PT",
  },
  {
    r: "Sales · EMEA & APAC",
    e: "global@quantapaper.com",
    p: "+91 422 555 0119",
    t: "Mon–Sat · 09:00–19:00 IST",
  },
  {
    r: "R&D · Private Label",
    e: "rnd@quantapaper.com",
    p: "+91 422 555 0142",
    t: "Mon–Fri · 10:00–17:00 IST",
  },
];

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Talk to sales"
        title={
          <>
            Start a procurement{" "}
            <span className="italic text-primary">
              conversation.
            </span>
          </>
        }
        intro="A regional sales lead replies within one business day with pricing, MOQ confirmation, certification packets and the nearest dispatch window. NDA available on request."
      />

      {/* Forms */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-2">
          <FormCard
            title="General contact"
            subtitle="Brand, press, partnership and general inquiries."
            submitLabel="Send message"
            fields={[
              ["Full name", "Jane Okafor"],
              ["Email", "jane@company.com"],
              ["Company", "Company Ltd."],
              ["Subject", "Partnership inquiry"],
            ]}
          />

          <FormCard
            title="Sales / RFQ"
            subtitle="Procurement-ready: tell us product, volume and port."
            submitLabel="Submit RFQ"
            primary
            fields={[
              ["Company", "Acme Procurement Ltd."],
              ["Country / Port", "Rotterdam, NL"],
              ["Product line", "Eco-Pulp Tissue (QP-TI-01)"],
              ["Estimated volume", "40 tonnes / month"],
            ]}
          />
        </div>
      </section>

      {/* Map + offices */}
      <section className="border-b border-border">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-sm border border-border bg-muted">
              {/* Map placeholder */}
              <div
                className="aspect-[16/11] w-full kraft-grain"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, oklch(0.45 0.05 75 / 0.08) 0 1px, transparent 1px 60px), repeating-linear-gradient(90deg, oklch(0.45 0.05 75 / 0.08) 0 1px, transparent 1px 60px)",
                }}
              />

              <div className="absolute inset-0 grid place-items-center">
                <div className="rounded-sm border border-border bg-background/95 p-6 text-center shadow-xl">
                  <MapPin className="mx-auto h-7 w-7 text-primary" />

                  <div className="mt-3 font-display text-lg font-semibold">
                    Quanta Paper Mill One
                  </div>

                  <div className="mt-1 text-xs text-muted-foreground">
                    Industrial Estate · Coimbatore, Tamil Nadu ·
                    India
                  </div>

                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    Open in Google Maps{" "}
                    <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Factory & corporate
            </h2>

            <div className="mt-6 grid gap-px bg-border">
              {[
                {
                  l: "Mill One · Coimbatore",
                  a: "Plot 47, Industrial Estate, Coimbatore 641020, Tamil Nadu, India",
                },
                {
                  l: "Mill Two · Rajahmundry",
                  a: "Phase 3, AP Industrial Park, Rajahmundry 533103, Andhra Pradesh, India",
                },
                {
                  l: "Global HQ",
                  a: "Quanta House, Avinashi Road, Coimbatore 641018, Tamil Nadu, India",
                },
              ].map((o) => (
                <div
                  key={o.l}
                  className="bg-background p-5"
                >
                  <div className="font-display text-base font-semibold">
                    {o.l}
                  </div>

                  <div className="mt-1 text-sm text-muted-foreground">
                    {o.a}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              Reception · Mon–Sat · 09:00–18:00 IST
            </div>
          </div>
        </div>
      </section>

      {/* Regional leads */}
      <section className="border-b border-border bg-muted/40">
        <div className="container-x py-20">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Regional sales leads
          </h2>

          <div className="mt-10 grid gap-px bg-border md:grid-cols-3">
            {OFFICES.map((o) => (
              <div
                key={o.r}
                className="bg-background p-7"
              >
                <div className="eyebrow">{o.r}</div>

                <a
                  href={`mailto:${o.e}`}
                  className="mt-4 flex items-center gap-2 text-sm hover:text-primary"
                >
                  <Mail className="h-4 w-4 text-secondary" />
                  {o.e}
                </a>

                <a
                  href={`tel:${o.p}`}
                  className="mt-2 flex items-center gap-2 text-sm hover:text-primary"
                >
                  <Phone className="h-4 w-4 text-secondary" />
                  {o.p}
                </a>

                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  {o.t}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function FormCard({
  title,
  subtitle,
  submitLabel,
  fields,
  primary,
}: {
  title: string;
  subtitle: string;
  submitLabel: string;
  fields: [string, string][];
  primary?: boolean;
}) {
  return (
    <form
      className={`flex flex-col gap-5 border border-border p-8 shadow-sm ${
        primary ? "bg-background" : "bg-background"
      }`}
    >
      <div>
        <span className="eyebrow">
          {primary ? "Talk to Sales" : "General contact"}
        </span>

        <h3 className="mt-2 font-display text-2xl font-bold">
          {title}
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          {subtitle}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map(([l, p]) => (
          <label key={l} className="block">
            <span className="eyebrow text-muted-foreground">
              {l}
            </span>

            <input
              placeholder={p}
              className="mt-2 w-full rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </label>
        ))}
      </div>

      <label className="block">
        <span className="eyebrow text-muted-foreground">
          Message
        </span>

        <textarea
          rows={4}
          placeholder="Tell us what you need…"
          className="mt-2 w-full rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary"
        />
      </label>

      <button
        type="submit"
        className={`inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold ${
          primary
            ? "bg-primary text-primary-foreground hover:opacity-90"
            : "border border-foreground/30 hover:bg-foreground hover:text-background"
        }`}
      >
        {submitLabel}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}