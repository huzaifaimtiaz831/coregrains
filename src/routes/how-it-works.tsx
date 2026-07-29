import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Section, Eyebrow } from "@/components/layout/Section";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — Coregrains" },
      {
        name: "description",
        content:
          "Our proven six-step process: Discover, Diagnose, Design, Build, Launch, Optimize.",
      },
      { property: "og:title", content: "How It Works — Coregrains" },
      { property: "og:description", content: "From business problem to working system." },
      { property: "og:url", content: "https://www.coregrains.com/how-it-works" },
    ],
    links: [{ rel: "canonical", href: "https://www.coregrains.com/how-it-works" }],
  }),
  component: HowPage,
});

const steps = [
  {
    n: "01",
    title: "Discover",
    body: "We understand your business, goals, and current challenges.",
  },
  {
    n: "02",
    title: "Diagnose",
    body: "Identify bottlenecks, inefficiencies, and lost opportunities.",
  },
  { n: "03", title: "Design", body: "Create a custom solution tailored to your business needs." },
  { n: "04", title: "Build", body: "Develop and integrate the system with your existing tools." },
  { n: "05", title: "Launch", body: "Test, deploy, and ensure everything works seamlessly." },
  { n: "06", title: "Optimize", body: "Monitor performance and continuously improve results." },
];

const principles = [
  "Business-first approach",
  "Custom solutions, not templates",
  "Transparent communication",
  "Agile and efficient execution",
  "Continuous optimization",
];

function HowPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-8 text-center">
        <Eyebrow>How It Works</Eyebrow>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Our Proven <span className="neon-text">Process</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          A clear, step-by-step approach to building systems that drive real results.
        </p>
      </div>

      <Section className="pt-8">
        <div className="relative">
          <div className="absolute inset-x-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
            {steps.map((s) => (
              <div key={s.n} className="text-center">
                <div className="relative mx-auto grid h-12 w-12 place-items-center rounded-full border border-primary/40 bg-background text-primary shadow-[0_0_20px_var(--neon-soft)]">
                  <span className="font-mono text-xs">{s.n}</span>
                </div>
                <h3 className="mt-4 text-base font-semibold">{s.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface mt-20 grid gap-10 p-10 md:p-16 lg:grid-cols-[1fr_1fr]">
          <div>
            <Eyebrow>Why It Works</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Why Our Process <span className="neon-text">Works</span>
            </h2>
          </div>
          <ul className="space-y-4">
            {principles.map((p) => (
              <li
                key={p}
                className="flex items-center gap-3 border-t border-border/60 pt-4 text-sm"
              >
                <CheckCircle2 className="h-5 w-5 text-primary" /> {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="card-surface mt-8 flex flex-col items-center gap-4 p-10 text-center">
          <h3 className="text-2xl font-semibold">Ready to build your system?</h3>
          <p className="text-muted-foreground">Let's start with a free strategy call.</p>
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
