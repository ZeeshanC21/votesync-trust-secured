import { Link } from "@tanstack/react-router";
import { Linkedin, ShieldCheck, Twitter } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface mt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg brand-gradient">
                <ShieldCheck className="h-4 w-4 text-[#0D0F1A]" strokeWidth={2.5} />
              </span>
              <span className="font-display font-bold text-lg">VoteSync</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">Corporate decision infrastructure.</p>
            <div className="mt-6 flex gap-3">
              <a href="#" aria-label="LinkedIn" className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-border hover:bg-card transition"><Linkedin className="h-4 w-4" /></a>
              <a href="#" aria-label="Twitter" className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-border hover:bg-card transition"><Twitter className="h-4 w-4" /></a>
            </div>
          </div>

          <FooterCol title="Product" items={[
            { label: "Features", to: "/features" },
            { label: "Pricing", to: "/pricing" },
            { label: "Security", to: "/security" },
            { label: "Docs", href: "https://docs.votesync.app" },
            { label: "API Reference", href: "https://docs.votesync.app/api" },
          ]} />

          <FooterCol title="Legal" items={[
            { label: "Privacy Policy", to: "/privacy" },
            { label: "Terms of Service", to: "/terms" },
            { label: "Cookie Policy", to: "/cookies" },
            { label: "DPA", to: "/dpa" },
          ]} />

          <FooterCol title="Contact" items={[
            { label: "hello@votesync.app", href: "mailto:hello@votesync.app" },
            { label: "Request a demo", to: "/demo" },
          ]} />
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© 2025 VoteSync. All rights reserved.</p>
          <p>Built for organisations that need more than a poll.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: Array<{ label: string; to?: string; href?: string }> }) {
  return (
    <div>
      <h4 className="text-sm font-semibold mb-4">{title}</h4>
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i.label}>
            {i.to ? (
              <Link to={i.to} className="text-sm text-muted-foreground hover:text-foreground transition">{i.label}</Link>
            ) : (
              <a href={i.href} className="text-sm text-muted-foreground hover:text-foreground transition">{i.label}</a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
