import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, ShieldCheck, X } from "lucide-react";

const links = [
  { to: "/features", label: "Features" },
  { to: "/pricing", label: "Pricing" },
  { to: "/security", label: "Security" },
  { href: "https://docs.votesync.app", label: "Docs", external: true },
  { to: "/blog", label: "Blog" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-colors ${scrolled ? "bg-background/70 backdrop-blur-xl border-b border-border" : "bg-transparent"}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <nav className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg brand-gradient">
              <ShieldCheck className="h-4 w-4 text-[#0D0F1A]" strokeWidth={2.5} />
            </span>
            <span className="font-display font-bold text-lg tracking-tight">VoteSync</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) =>
              l.external ? (
                <a key={l.label} href={l.href} className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition">{l.label}</a>
              ) : (
                <Link key={l.label} to={l.to!} className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition" activeProps={{ className: "px-3 py-2 text-sm text-foreground" }}>
                  {l.label}
                </Link>
              ),
            )}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <a href="#" className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition">Sign In</a>
            <Link to="/demo" className="inline-flex items-center rounded-lg brand-gradient px-4 py-2 text-sm font-medium text-[#0D0F1A] hover:opacity-90 transition">
              Request Demo
            </Link>
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg border border-border" aria-label="Toggle menu">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>

        {open && (
          <div className="md:hidden pb-4 space-y-1 border-t border-border pt-4">
            {links.map((l) =>
              l.external ? (
                <a key={l.label} href={l.href} className="block px-3 py-2 text-sm text-muted-foreground">{l.label}</a>
              ) : (
                <Link key={l.label} to={l.to!} onClick={() => setOpen(false)} className="block px-3 py-2 text-sm text-muted-foreground">{l.label}</Link>
              ),
            )}
            <Link to="/demo" onClick={() => setOpen(false)} className="block mt-2 rounded-lg brand-gradient px-4 py-2 text-sm font-medium text-[#0D0F1A] text-center">
              Request Demo
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
