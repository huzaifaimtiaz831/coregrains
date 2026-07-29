import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Globe,
  Bot,
  Phone,
  Sparkles,
  Database,
  PhoneIncoming,
  MapPin,
  FileSearch,
  ArrowRight,
} from "lucide-react";
import { Section, Eyebrow } from "@/components/layout/Section";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Coregrains" },
      {
        name: "description",
        content:
          "End-to-end digital systems and automation services: websites, AI chatbots, AI calling agents, workflows, and more.",
      },
      { property: "og:title", content: "Services — Coregrains" },
      {
        property: "og:description",
        content: "Eight core services that turn business bottlenecks into growth systems.",
      },
      { property: "og:url", content: "https://www.coregrains.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://www.coregrains.com/services" }],
  }),
  component: ServicesPage,
});

const services = [
  {
    n: "01",
    slug: "high-converting-websites",
    icon: Globe,
    title: "High-Converting Websites",
    body: "Fast, modern websites designed to turn visitors into customers.",
  },
  {
    n: "02",
    slug: "ai-chatbots",
    icon: Bot,
    title: "AI Chatbots",
    body: "Intelligent chatbots that engage, qualify, and convert visitors 24/7.",
  },
  {
    n: "03",
    slug: "ai-calling-agents",
    icon: Phone,
    title: "AI Calling Agents",
    body: "AI voice agents that answer calls, handle inquiries, and book appointments.",
  },
  {
    n: "04",
    slug: "custom-ai-workflows",
    icon: Sparkles,
    title: "Custom AI Workflows",
    body: "Automate complex business processes with custom AI workflows.",
  },
  {
    n: "05",
    slug: "database-reactivation",
    icon: Database,
    title: "Database Reactivation",
    body: "Reactivate old leads and past customers with targeted campaigns.",
  },
  {
    n: "06",
    slug: "instant-call-back",
    icon: PhoneIncoming,
    title: "Instant Call-Back Automation",
    body: "Never miss another call with instant automated follow-up and text-back.",
  },
  {
    n: "07",
    slug: "google-maps-booster",
    icon: MapPin,
    title: "Google Maps Traffic Booster",
    body: "Improve local visibility and get more customers from Google Maps.",
  },
  {
    n: "08",
    slug: "data-extraction",
    icon: FileSearch,
    title: "Automated Data Extraction",
    body: "Extract and structure data from any website or online source.",
  },
];

function ServicesPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-8 text-center">
        <Eyebrow>Services</Eyebrow>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Our <span className="neon-text">Services</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
          End-to-end digital systems and automation services designed to help your business grow.
        </p>
      </div>

      <Section className="pt-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div
              key={s.title}
              id={s.slug}
              className="card-surface group scroll-mt-28 p-6 transition-all hover:border-primary/40 hover:-translate-y-0.5"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-neon-soft text-primary">
                  <s.icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
              </div>
              <h3 className="text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="card-surface mt-10 flex flex-col items-center gap-4 p-10 text-center">
          <h3 className="text-2xl font-semibold">Have a unique challenge?</h3>
          <p className="text-muted-foreground">
            We build custom systems tailored to your business.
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
