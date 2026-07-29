import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Section, SectionHeading, Eyebrow } from "@/components/layout/Section";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Solutions — Coregrains" },
      {
        name: "description",
        content:
          "Four solution pillars: capture more leads, never miss a customer, recover lost revenue, and automate operations.",
      },
      { property: "og:title", content: "Solutions — Coregrains" },
      { property: "og:description", content: "Solutions that solve real business problems." },
      { property: "og:url", content: "https://www.coregrains.com/solutions" },
    ],
    links: [{ rel: "canonical", href: "https://www.coregrains.com/solutions" }],
  }),
  component: SolutionsPage,
});

const items = [
  {
    tag: "Solution A",
    slug: "capture-more-leads",
    title: "Capture More Leads",
    headline: "Turn more website visitors into conversations and qualified business opportunities.",
    bullets: [
      "AI Chatbots that engage 24/7",
      "Lead qualification and scoring",
      "AI-powered estimators and calculators",
      "Automated booking and follow-up",
    ],
  },
  {
    tag: "Solution B",
    slug: "never-miss-a-customer",
    title: "Never Miss a Customer",
    headline:
      "AI voice agents that answer calls, qualify prospects, and book appointments for you.",
    bullets: [
      "AI calling agents and receptionists",
      "Missed call text-back automation",
      "Call qualification and routing",
      "Appointment scheduling",
    ],
  },
  {
    tag: "Solution C",
    slug: "recover-lost-revenue",
    title: "Recover Lost Revenue",
    headline: "Re-engage old leads and past customers with intelligent automation.",
    bullets: [
      "Database reactivation campaigns",
      "SMS and email automation",
      "Lead re-qualification",
      "Win-back workflows",
    ],
  },
  {
    tag: "Solution D",
    slug: "automate-operations",
    title: "Automate Operations",
    headline: "Eliminate repetitive work and streamline your internal processes.",
    bullets: [
      "Custom AI workflows",
      "CRM and tool integrations",
      "Data synchronization",
      "Document processing automation",
    ],
  },
];

function SolutionsPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-8 text-center">
        <Eyebrow>Solutions</Eyebrow>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Solutions That Solve <span className="neon-text">Real Business Problems.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          From capturing leads to automating operations, we build systems that help your business
          grow.
        </p>
      </div>

      <Section className="pt-8">
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((s) => (
            <div key={s.title} id={s.slug} className="card-surface scroll-mt-28 p-8">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
                {s.tag}
              </div>
              <h2 className="mt-3 text-2xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-muted-foreground">{s.headline}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" /> {b}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary"
              >
                Explore Solution <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="card-surface mt-10 flex flex-col items-center gap-4 p-10 text-center">
          <h3 className="text-2xl font-semibold">Not sure where to start?</h3>
          <p className="text-muted-foreground">
            Let's identify the biggest opportunity for your business.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Book a Free Strategy Call <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
