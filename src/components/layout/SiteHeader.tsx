import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/coregrains-logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/solutions", label: "Solutions" },
  { to: "/services", label: "Services" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`group sticky top-0 z-50 transition-all duration-500 ${
        scrolled ? "shadow-[0_8px_32px_rgba(3,30,71,0.35)]" : ""
      }`}
      style={{ background: "#031E47" }}
    >
      {/* iOS-style frosted glass layer — fades in on hover of the whole bar */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 backdrop-blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "rgba(3,30,71,0.55)" }}
      />

      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Coregrains" className="h-9 w-auto" />
          <span className="sr-only">Coregrains</span>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-full px-4 py-2 text-sm font-medium text-white/90 transition-all duration-300 hover:bg-white/15 hover:text-white hover:backdrop-blur-md"
              activeProps={{ className: "text-white bg-white/10" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_var(--neon-soft)] transition-all hover:brightness-110 hover:shadow-[0_0_36px_oklch(0.88_0.24_130/0.5)]"
          >
            Book a Free Strategy Call
          </Link>
        </div>

        <button
          className="lg:hidden text-white"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div
          className="relative border-t border-white/10 backdrop-blur-xl lg:hidden"
          style={{ background: "#031E47" }}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm text-white/90 hover:bg-white/15 hover:text-white"
                activeProps={{ className: "text-white bg-white/15" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Book a Free Strategy Call
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
