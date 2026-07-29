import { Link } from "@tanstack/react-router";
import logo from "@/assets/coregrains-logo.png";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background/50">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <img src={logo} alt="Coregrains" className="h-10 w-auto" />
            <p className="mt-4 text-sm text-muted-foreground">
              AI. Automation. Digital Systems. Built for Growth.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Remote-first. Working with businesses worldwide.
            </p>
          </div>

          <FooterCol
            title="Company"
            links={[
              { to: "/", label: "Home" },
              { to: "/solutions", label: "Solutions" },
              { to: "/services", label: "Services" },
              { to: "/how-it-works", label: "How It Works" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
            ]}
          />

          <FooterCol
            title="Solutions"
            links={[
              { to: "/services", hash: "ai-chatbots", label: "AI Chatbots" },
              { to: "/services", hash: "ai-calling-agents", label: "AI Calling Agents" },
              { to: "/solutions", hash: "automate-operations", label: "Business Automation" },
              { to: "/solutions", hash: "capture-more-leads", label: "Lead Conversion" },
              { to: "/services", hash: "database-reactivation", label: "Database Reactivation" },
            ]}
          />

          <div>
            <h4 className="text-sm font-semibold text-foreground">Contact</h4>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=contact@coregrains.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block text-sm text-muted-foreground hover:text-primary"
            >
              contact@coregrains.com
            </a>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:brightness-110"
            >
              Book a Strategy Call
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 Coregrains. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { to: string; hash?: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-foreground">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              to={l.to}
              hash={l.hash}
              className="text-sm text-muted-foreground hover:text-primary"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
