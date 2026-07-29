import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  PhoneMissed,
  Clock,
  Repeat,
  TrendingDown,
  Users,
  Unplug,
  Target,
  Filter,
  Zap,
  Bot,
  ScaleIcon,
  MessageSquare,
  Phone,
  Database,
  Workflow,
  Globe,
  MapPin,
  FileSearch,
  PhoneIncoming,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { Section, SectionHeading, Eyebrow } from "@/components/layout/Section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Coregrains | AI, Automation & Digital Systems for Growing Businesses" },
      {
        name: "description",
        content:
          "Coregrains builds AI chatbots, AI calling agents, automation systems, and high-converting websites that help businesses capture opportunities and scale.",
      },
      { property: "og:title", content: "Coregrains — Intelligent Growth Systems" },
      { property: "og:description", content: "AI. Automation. Digital Systems. Built for Growth." },
      { property: "og:url", content: "https://www.coregrains.com/" },
    ],
    links: [{ rel: "canonical", href: "https://www.coregrains.com/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Problems />
      <ValueBridge />
      <Solutions />
      <Demos />
      <Services />
      <Process />
      <WhyUs />
      <Tech />
      <FAQ />
      <FinalCTA />
    </>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-x-0 top-0 h-[600px] [background:var(--gradient-hero)]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pt-16 pb-24 lg:grid-cols-[1.1fr_1fr] lg:pt-24 lg:pb-32">
        <div>
          <Eyebrow>AI • Automation • Digital Systems</Eyebrow>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Turn Your Business's Biggest Bottlenecks Into Automated{" "}
            <span className="neon-text">Growth Systems.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
            We build AI-powered websites, chatbots, voice agents, and automation systems that help
            growing businesses capture more opportunities, convert more customers, and eliminate
            repetitive work.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_0_32px_var(--neon-soft)] transition-all hover:brightness-110 hover:shadow-[0_0_48px_oklch(0.88_0.24_130/0.55)]"
            >
              Book a Free Strategy Call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-2"
            >
              Explore Our Solutions
            </Link>
          </div>

          <p className="mt-6 max-w-md text-xs text-muted-foreground">
            No long technical brief required. Tell us what you're trying to improve, and we'll help
            identify where technology can make the biggest impact.
          </p>
        </div>

        <HeroDiagram />
      </div>
    </section>
  );
}

function HeroDiagram() {
  const nodes = [
    { label: "Website Visitor", icon: Users },
    { label: "AI Chatbot", icon: Bot },
    { label: "Lead Qualified", icon: Filter },
  ];
  return (
    <div className="relative">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-neon-soft opacity-60 blur-3xl drift-slow" />
      <div
        className="absolute -left-6 bottom-10 h-28 w-28 rounded-full bg-neon-soft opacity-40 blur-3xl drift-slow"
        style={{ animationDelay: "3s" }}
      />
      <div className="relative rounded-2xl border border-border bg-surface/40 p-6 backdrop-blur-xl [box-shadow:var(--shadow-card)]">
        <div className="absolute inset-0 rounded-2xl [background:var(--gradient-glow)] opacity-30 blur-2xl" />
        <div className="relative space-y-3">
          {nodes.map((n, i) => (
            <div key={n.label}>
              <FlowNode icon={<n.icon className="h-4 w-4" />} label={n.label} />
              {i < nodes.length - 1 && (
                <div
                  className="mx-6 h-3 flow-connector"
                  style={{ animationDelay: `${i * 0.3}s` }}
                />
              )}
            </div>
          ))}
          <div className="mx-6 h-3 flow-connector" style={{ animationDelay: "0.6s" }} />
          <div className="grid grid-cols-2 gap-3">
            <FlowNode icon={<Database className="h-4 w-4" />} label="CRM" />
            <FlowNode icon={<Phone className="h-4 w-4" />} label="AI Calling Agent" highlight />
          </div>
          <div className="mx-6 h-3 flow-connector" style={{ animationDelay: "0.9s" }} />
          <FlowNode
            icon={<CheckCircle2 className="h-4 w-4" />}
            label="Appointment Booked"
            highlight
          />
          <div className="mx-6 h-3 flow-connector" style={{ animationDelay: "1.2s" }} />
          <FlowNode icon={<Users className="h-4 w-4" />} label="Sales Team" />
        </div>
      </div>
    </div>
  );
}

function FlowNode({
  icon,
  label,
  highlight = false,
}: {
  icon: React.ReactNode;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
        highlight
          ? "neon-border bg-neon-soft text-foreground glow-breathe"
          : "border-border bg-background/60 text-muted-foreground"
      }`}
    >
      <span
        className={`grid h-8 w-8 place-items-center rounded-lg ${highlight ? "bg-primary/20 text-primary" : "bg-muted text-foreground"}`}
      >
        {icon}
      </span>
      <span className={highlight ? "font-medium text-foreground" : ""}>{label}</span>
    </div>
  );
}

/* ---------------- TRUST STRIP ---------------- */

function TrustStrip() {
  return (
    <div className="border-y border-border/60 bg-surface/30">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-8">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Trusted approach for growing businesses worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-mono text-muted-foreground">
          <span>◇ Remote-first</span>
          <span>◇ Outcome-driven</span>
          <span>◇ AI-native</span>
          <span>◇ Built to scale</span>
          <span>◇ Systems over software</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- PROBLEMS ---------------- */

const problems = [
  {
    icon: PhoneMissed,
    title: "Missed Calls",
    body: "A potential customer calls when your team is busy or unavailable — and the opportunity disappears.",
  },
  {
    icon: Clock,
    title: "Slow Follow-Up",
    body: "A lead submits an inquiry but waits too long for a response and moves on to a competitor.",
  },
  {
    icon: Repeat,
    title: "Repetitive Work",
    body: "Your team spends hours doing manual tasks that could be handled automatically.",
  },
  {
    icon: TrendingDown,
    title: "Poor Conversion",
    body: "Your website gets traffic but doesn't actively guide visitors toward becoming customers.",
  },
  {
    icon: Users,
    title: "Dormant Leads",
    body: "Old leads and previous customers sit inside your database without being re-engaged.",
  },
  {
    icon: Unplug,
    title: "Disconnected Systems",
    body: "Your website, CRM, communication tools, and internal workflows operate separately.",
  },
];

function Problems() {
  return (
    <Section>
      <SectionHeading
        eyebrow="The Problem"
        title="Where Is Your Business"
        accent="Losing Opportunities?"
        subtitle="Most businesses don't lose customers because they lack effort. They lose opportunities because their systems aren't connected."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {problems.map((p) => (
          <div
            key={p.title}
            className="card-surface group p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40"
          >
            <div className="mb-4 grid h-11 w-11 place-items-center rounded-lg bg-neon-soft text-primary transition-all group-hover:shadow-[0_0_16px_var(--neon-soft)]">
              <p.icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- VALUE BRIDGE ---------------- */

const bridgeSteps = [
  { icon: Target, title: "Capture", body: "Capture more opportunities across every channel." },
  { icon: Filter, title: "Qualify", body: "Automatically identify and qualify serious prospects." },
  {
    icon: ArrowUpRight,
    title: "Convert",
    body: "Guide leads toward action and booked appointments.",
  },
  { icon: Zap, title: "Automate", body: "Eliminate repetitive work and manual processes." },
  { icon: ScaleIcon, title: "Scale", body: "Build systems that grow with your business." },
];

function ValueBridge() {
  return (
    <Section className="py-16">
      <SectionHeading
        eyebrow="The Approach"
        title="We Turn Those Gaps Into"
        accent="Intelligent Systems."
        subtitle="Coregrains connects websites, AI, automation, and business workflows into systems designed around the way your business actually operates."
      />
      <div className="mt-14 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {bridgeSteps.map((s, i) => (
          <div key={s.title} className="card-surface p-6 text-center">
            <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full border border-primary/30 bg-neon-soft text-primary">
              <s.icon className="h-5 w-5" />
            </div>
            <div className="mb-1 text-xs font-mono text-primary">0{i + 1}</div>
            <h3 className="text-base font-semibold">{s.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- SOLUTIONS ---------------- */

const solutions = [
  {
    tag: "Solution A",
    title: "Capture More Leads",
    headline: "Turn more website visitors into real business opportunities.",
    bullets: ["High-Converting Websites", "AI Chatbots", "Lead Qualification", "Booking Systems"],
    cta: "Improve My Lead Conversion",
  },
  {
    tag: "Solution B",
    title: "Never Miss a Customer",
    headline: "AI-powered voice and follow-up when your team can't answer.",
    bullets: [
      "AI Calling Agents",
      "AI Receptionists",
      "Missed Call Text-Back",
      "Appointment Booking",
    ],
    cta: "Explore AI Calling",
  },
  {
    tag: "Solution C",
    title: "Recover Lost Revenue",
    headline: "Your old leads could be your next customers.",
    bullets: ["Database Reactivation", "Automated SMS", "Email Follow-Up", "Lead Re-qualification"],
    cta: "Reactivate My Database",
  },
  {
    tag: "Solution D",
    title: "Automate Your Operations",
    headline: "Stop paying your team to do work software can handle.",
    bullets: ["AI Workflows", "CRM Automation", "Data Sync", "Document Processing"],
    cta: "Automate My Business",
  },
];

function Solutions() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Solutions"
        title="Solutions That Drive"
        accent="Real Business Growth"
      />
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {solutions.map((s) => (
          <div
            key={s.title}
            className="card-surface group relative overflow-hidden p-8 transition-all hover:border-primary/40"
          >
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-neon-soft opacity-0 blur-3xl transition-opacity group-hover:opacity-100" />
            <div className="relative">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
                {s.tag}
              </div>
              <h3 className="mt-3 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.headline}</p>
              <ul className="mt-6 grid grid-cols-2 gap-2 text-sm">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-primary" />
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:brightness-110"
              >
                {s.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- DEMOS ---------------- */

const demos = [
  {
    icon: MessageSquare,
    title: "AI Chatbot",
    body: "Answers, qualifies, and books visitors 24/7.",
  },
  {
    icon: PhoneIncoming,
    title: "AI Calling Agent",
    body: "Answers calls, understands conversations, books appointments.",
  },
  {
    icon: PhoneMissed,
    title: "Missed Call Recovery",
    body: "Auto text-back turns missed calls into booked appointments.",
  },
  {
    icon: Workflow,
    title: "Automated Lead Workflow",
    body: "Form → AI analysis → CRM → team alert → follow-up.",
  },
];

function Demos() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Interactive Demos"
        title="See What Your Business"
        accent="Could Automate"
        subtitle="Comprehensive AI and automation systems, demonstrated in the flows your customers actually go through."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {demos.map((d) => (
          <div
            key={d.title}
            className="card-surface group p-6 transition-all hover:-translate-y-0.5"
          >
            <div className="mb-4 grid h-11 w-11 place-items-center rounded-lg bg-neon-soft text-primary">
              <d.icon className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold">{d.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d.body}</p>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
              Try Demo <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- SERVICES ---------------- */

const services = [
  {
    n: "01",
    icon: Globe,
    title: "High-Converting Websites",
    body: "Fast, modern websites designed to turn visitors into customers.",
  },
  {
    n: "02",
    icon: Bot,
    title: "AI Chatbots",
    body: "Intelligent chatbots that engage, qualify, and convert visitors 24/7.",
  },
  {
    n: "03",
    icon: Phone,
    title: "AI Calling Agents",
    body: "AI voice agents that answer calls, handle inquiries, and book appointments.",
  },
  {
    n: "04",
    icon: Sparkles,
    title: "Custom AI Workflows",
    body: "Automate complex business processes with custom AI workflows.",
  },
  {
    n: "05",
    icon: Database,
    title: "Database Reactivation",
    body: "Reactivate old leads and past customers with targeted campaigns.",
  },
  {
    n: "06",
    icon: PhoneIncoming,
    title: "Instant Call-Back",
    body: "Never miss another call with instant automated follow-up and text-back.",
  },
  {
    n: "07",
    icon: MapPin,
    title: "Google Maps Traffic Booster",
    body: "Improve local visibility and get more customers from Google Maps.",
  },
  {
    n: "08",
    icon: FileSearch,
    title: "Automated Data Extraction",
    body: "Extract and structure data from any website or online source.",
  },
];

function Services() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Services" title="Our Core" accent="Services" center={false} />
        <Link
          to="/services"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-surface/60 px-4 py-2 text-sm font-semibold hover:bg-surface-2"
        >
          View All Services <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <div
            key={s.title}
            className="card-surface group p-6 transition-all hover:border-primary/40 hover:-translate-y-0.5"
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
    </Section>
  );
}

/* ---------------- PROCESS ---------------- */

const steps = [
  { n: "01", title: "Discover", body: "Understand your business, goals, and current challenges." },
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

function Process() {
  return (
    <Section>
      <SectionHeading
        eyebrow="How It Works"
        title="Our Proven"
        accent="Process"
        subtitle="A clear, step-by-step approach to building systems that drive real results."
      />
      <div className="relative mt-16">
        <div className="absolute inset-x-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {steps.map((s) => (
            <div key={s.n} className="relative text-center">
              <div className="relative mx-auto grid h-12 w-12 place-items-center rounded-full border border-primary/40 bg-background text-primary shadow-[0_0_20px_var(--neon-soft)]">
                <span className="font-mono text-xs">{s.n}</span>
              </div>
              <h3 className="mt-4 text-base font-semibold">{s.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------- WHY US ---------------- */

const principles = [
  { title: "Business-First", body: "We start with your problem, not a specific tool." },
  { title: "Outcome-Focused", body: "The objective is measurable improvement, not more software." },
  { title: "Built Around You", body: "Systems fit your business, not the other way around." },
  {
    title: "One Technical Partner",
    body: "Websites, AI, automation, and integrations under one roof.",
  },
  { title: "Built to Scale", body: "Systems designed to evolve as your business grows." },
];

function WhyUs() {
  return (
    <Section>
      <div className="card-surface relative overflow-hidden p-10 md:p-16">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full [background:var(--gradient-glow)] opacity-40 blur-3xl" />
        <div className="relative grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>Why Coregrains</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Technology is easy to buy. A system that{" "}
              <span className="neon-text">actually works</span> is not.
            </h2>
          </div>
          <ul className="space-y-4">
            {principles.map((p) => (
              <li key={p.title} className="flex gap-4 border-t border-border/60 pt-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                <div>
                  <div className="font-semibold">{p.title}</div>
                  <div className="text-sm text-muted-foreground">{p.body}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- TECH ---------------- */

const techCats = [
  { title: "AI", items: ["AI Chatbots", "AI Voice Agents", "LLM Workflows", "RAG Systems"] },
  {
    title: "Automation",
    items: ["Workflow Automation", "CRM Integrations", "Lead Automation", "Data Processing"],
  },
  { title: "Web", items: ["High-Performance Sites", "Responsive Apps", "Conversion-Focused UX"] },
  { title: "Integrations", items: ["APIs", "Databases", "CRM Systems", "Communication Platforms"] },
];

function Tech() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Technology"
        title="Modern Technology."
        accent="Practical Outcomes."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {techCats.map((c) => (
          <div key={c.title} className="card-surface p-6">
            <h3 className="text-lg font-semibold text-primary">{c.title}</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {c.items.map((i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-primary" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- FAQ ---------------- */

const faqs = [
  {
    q: "What does Coregrains do?",
    a: "Coregrains builds AI-powered websites, automation systems, AI chatbots, AI calling agents, and digital workflows designed to help businesses capture opportunities and operate more efficiently.",
  },
  {
    q: "Do you work with businesses outside your country?",
    a: "Yes. Coregrains operates remotely and can work with businesses internationally.",
  },
  {
    q: "Do I need technical knowledge?",
    a: "No. You only need to explain your business problem. We handle the technical side.",
  },
  {
    q: "Can you integrate with my existing tools?",
    a: "Yes. Where technically feasible, we can connect existing tools and systems through APIs and integrations.",
  },
  {
    q: "Can you build custom AI systems?",
    a: "Yes. We can design AI systems around specific business requirements.",
  },
  {
    q: "Do you only build websites?",
    a: "No. Websites are one part of our broader digital systems and automation services.",
  },
  {
    q: "How do we get started?",
    a: "Book a strategy call or send us a description of the problem you're trying to solve.",
  },
];

function FAQ() {
  return (
    <Section>
      <SectionHeading eyebrow="FAQ" title="Frequently Asked" accent="Questions" />
      <div className="mx-auto mt-12 max-w-3xl divide-y divide-border/60 rounded-2xl border border-border/60 bg-surface/40">
        {faqs.map((f, i) => (
          <details key={i} className="group p-6 open:bg-surface/60">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
              <span className="text-base font-semibold">{f.q}</span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-border text-primary transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- FINAL CTA ---------------- */

function FinalCTA() {
  return (
    <Section>
      <div className="card-surface relative overflow-hidden p-12 text-center md:p-20">
        <div className="absolute inset-0 [background:var(--gradient-glow)] opacity-30 blur-3xl" />
        <div className="relative">
          <Eyebrow>Ready to Grow</Eyebrow>
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Ready to find your biggest opportunity for{" "}
            <span className="neon-text">automation?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Book a free strategy call and let's explore how we can help your business grow.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-[0_0_40px_oklch(0.88_0.24_130/0.4)] transition-all hover:brightness-110"
          >
            Book a Free Strategy Call <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
