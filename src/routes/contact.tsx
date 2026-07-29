import { createFileRoute } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/layout/Section";
import { Mail, Clock, Globe, ArrowRight } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Coregrains" },
      {
        name: "description",
        content:
          "Tell us where your business is getting stuck and let's find the right AI or automation solution together.",
      },
      { property: "og:title", content: "Contact — Coregrains" },
      { property: "og:description", content: "Book a free strategy call." },
      { property: "og:url", content: "https://www.coregrains.com/contact" },
    ],
    links: [{ rel: "canonical", href: "https://www.coregrains.com/contact" }],
  }),
  component: ContactPage,
});

// Create a free form at https://formspree.io, then drop its endpoint ID
// (the part after "f/" in the form's dashboard, e.g. "mzzvqzzz") in below.
// Every submission is emailed straight to your Formspree account email —
// no backend or database required.
const FORMSPREE_FORM_ID = "xqerjakq";

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(false);

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — if a bot filled this hidden field, silently "succeed" and stop.
    if (data.get("website_url")) {
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-8 text-center">
        <Eyebrow>Contact</Eyebrow>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Let's Build <span className="neon-text">Something Great</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          Tell us where your business is getting stuck and let's find the right AI or automation
          solution together.
        </p>
      </div>

      <Section className="pt-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <InfoCard
              icon={<Mail className="h-5 w-5" />}
              title="Email"
              value="contact@coregrains.com"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=contact@coregrains.com"
            />
            <InfoCard
              icon={<Clock className="h-5 w-5" />}
              title="Response Time"
              value="Within 24 hours"
            />
            <InfoCard
              icon={<Clock className="h-5 w-5" />}
              title="Working Hours"
              value="Mon–Fri, 9:00 AM – 6:00 PM (UTC)"
            />
            <InfoCard
              icon={<Globe className="h-5 w-5" />}
              title="Location"
              value="Remote-first. Working worldwide."
            />
          </div>

          <div className="card-surface p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-neon-soft text-primary">
                  ✓
                </div>
                <h3 className="mt-4 text-2xl font-semibold">
                  Thanks! We've received your request.
                </h3>
                <p className="mt-2 text-muted-foreground">
                  We'll review your information and get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                <input
                  type="hidden"
                  name="_subject"
                  value="New strategy call request — Coregrains site"
                />
                <Field label="Full Name" name="name" required />
                <Field label="Business Email" name="email" type="email" required />
                <Field label="Company Name" name="company" />
                <Field label="Website (Optional)" name="website" />
                <div className="sm:col-span-2">
                  <Field label="What does your business do?" name="what" as="textarea" rows={2} />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium">
                    What are you trying to improve?
                  </label>
                  <select
                    name="improve"
                    className="w-full rounded-lg border border-border bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                  >
                    <option>Get more leads</option>
                    <option>Convert more website visitors</option>
                    <option>Automate customer support</option>
                    <option>Automate phone calls</option>
                    <option>Recover missed opportunities</option>
                    <option>Reactivate old leads</option>
                    <option>Automate internal processes</option>
                    <option>Build a custom AI system</option>
                    <option>I'm not sure yet</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <Field
                    label="Tell us more about your challenge…"
                    name="more"
                    as="textarea"
                    rows={4}
                  />
                </div>
                {/* honeypot */}
                <input
                  type="text"
                  name="website_url"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />
                {error && (
                  <div className="sm:col-span-2 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    Something went wrong sending your request. Please try again, or email us
                    directly at contact@coregrains.com.
                  </div>
                )}
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_0_32px_var(--neon-soft)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? "Sending…" : "Request a Free Strategy Call"}
                    {!submitting && (
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}

function InfoCard({
  icon,
  title,
  value,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="card-surface flex items-start gap-4 p-5">
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-neon-soft text-primary">
        {icon}
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{title}</div>
        <div className="mt-0.5 font-medium">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    inner
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  as,
  rows,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  as?: "textarea";
  rows?: number;
}) {
  const cls =
    "w-full rounded-lg border border-border bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20";
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">{label}</label>
      {as === "textarea" ? (
        <textarea name={name} rows={rows} required={required} className={cls} />
      ) : (
        <input name={name} type={type} required={required} className={cls} />
      )}
    </div>
  );
}
