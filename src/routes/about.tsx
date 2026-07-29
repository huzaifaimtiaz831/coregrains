import { createFileRoute, Link } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/layout/Section";
import mark from "@/assets/coregrains-mark.png";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Coregrains" },
      {
        name: "description",
        content:
          "Coregrains was built around a simple idea: technology should solve real business problems.",
      },
      { property: "og:title", content: "About — Coregrains" },
      { property: "og:description", content: "Technology should make business simpler." },
      { property: "og:url", content: "https://www.coregrains.com/about" },
    ],
    links: [{ rel: "canonical", href: "https://www.coregrains.com/about" }],
  }),
  component: AboutPage,
});

const values = [
  {
    title: "Build With Purpose",
    body: "Every system we build should solve a real business problem.",
  },
  { title: "Keep It Simple", body: "Complex technology should create simple experiences." },
  { title: "Focus on Outcomes", body: "We care about results that impact your bottom line." },
  {
    title: "Build for the Long Term",
    body: "Systems should be reliable, maintainable, and scalable as you grow.",
  },
];

function AboutPage() {
  return (
    <>
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pt-20 pb-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <Eyebrow>About Coregrains</Eyebrow>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              About <span className="neon-text">Coregrains</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              Technology should make business simpler.
            </p>
            <div className="mt-8 space-y-4 text-sm text-muted-foreground">
              <p>
                Coregrains was built around a simple idea: technology should solve real business
                problems. We help businesses improve how they attract customers, manage leads,
                communicate with prospects, and operate internally.
              </p>
              <p>
                By combining modern web development, artificial intelligence, automation, and system
                integration, we build technology around the way each business actually works.
              </p>
              <p>
                Our goal isn't to add technology for the sake of technology. It's to create systems
                that make businesses more efficient, responsive, and ready to grow.
              </p>
            </div>
          </div>
          <div className="relative mx-auto">
            <div className="absolute inset-0 [background:var(--gradient-glow)] opacity-60 blur-3xl" />
            <img src={mark} alt="Coregrains" className="relative h-56 w-auto md:h-72 drift-slow" />
          </div>
        </div>
      </div>

      <Section className="pt-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="card-surface p-6">
              <h3 className="text-base font-semibold text-primary">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>

        <div className="card-surface mt-12 flex flex-col items-center gap-4 p-10 text-center">
          <h3 className="text-2xl font-semibold">Let's build something great together.</h3>
          <p className="text-muted-foreground">We're ready when you are.</p>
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
