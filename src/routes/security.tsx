import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Database, Fingerprint, KeyRound, Lock, ShieldCheck, Users, FileText } from "lucide-react";
import { FadeUp, SectionLabel } from "@/components/site/Primitives";

export const Route = createFileRoute("/security")({
  component: SecurityPage,
  head: () => ({ meta: [{ title: "Security — VoteSync" }, { name: "description", content: "Security isn't a feature. It's the foundation. Encryption, MFA, cryptographic integrity, access control, privacy, and compliance." }] }),
});

function SecurityPage() {
  return (
    <div>
      <section className="relative pt-20 pb-16 text-center">
        <div className="absolute inset-0 grid-bg radial-fade pointer-events-none" />
        <div className="relative mx-auto max-w-3xl px-6">
          <SectionLabel>Security</SectionLabel>
          <h1 className="mt-4 text-4xl md:text-6xl font-display font-bold">Security isn't a feature. <br /><span className="brand-gradient-text">It's the foundation.</span></h1>
          <p className="mt-5 text-muted-foreground text-lg">Every architectural decision in VoteSync starts with integrity, privacy, and verifiability.</p>
        </div>
      </section>

      <Sections />
      <SubProcessors />
      <WhitepaperForm />
    </div>
  );
}

function Sections() {
  const items = [
    { icon: Lock, title: "Encryption", points: ["AES-256-GCM at rest", "TLS 1.3 in transit", "Per-session encryption keys"] },
    { icon: KeyRound, title: "Authentication", points: ["MFA mandatory for all admins", "Biometric on mobile", "SSO (Google, Microsoft)", "Device trust signals"] },
    { icon: Fingerprint, title: "Cryptographic Integrity", points: ["SHA-256 hash chain", "Merkle root per session", "Independent verification", "Tamper detection in milliseconds"] },
    { icon: Users, title: "Access Control", points: ["Role hierarchy (Owner, Admin, Host, Voter)", "IP whitelisting per org", "Granular audit log", "Session-level permissions"] },
    { icon: ShieldCheck, title: "Data Privacy", points: ["Anonymous voting (hashed voter tokens)", "Vote choices unreadable by VoteSync", "Zero-knowledge style integrity proofs"] },
    { icon: Database, title: "Compliance", points: ["GDPR ready", "SOC 2 architecture (in progress)", "Custom data residency on Enterprise"] },
  ];
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 grid gap-6 md:grid-cols-2">
        {items.map((it, i) => (
          <FadeUp key={it.title} delay={(i % 2) * 0.06}>
            <div className="rounded-2xl border border-border bg-card p-6 h-full">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#8B7CF8]/10 text-[#8B7CF8]">
                <it.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">{it.title}</h3>
              <ul className="mt-4 space-y-2">
                {it.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-[#4ADE80] mt-0.5 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function SubProcessors() {
  const sp = [
    ["Supabase", "Database + auth infrastructure"],
    ["Cloudflare", "Edge + DDoS protection"],
    ["Resend", "Transactional email"],
    ["Expo", "Mobile push delivery"],
  ];
  return (
    <section className="py-20 bg-surface/40 border-y border-border">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <FadeUp className="text-center">
          <SectionLabel>Sub-processors</SectionLabel>
          <h2 className="mt-4 text-3xl font-display font-bold">Who we trust with parts of the stack.</h2>
        </FadeUp>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {sp.map(([n, p]) => (
            <div key={n} className="flex items-center justify-between rounded-xl border border-border bg-card p-5">
              <span className="font-display font-semibold">{n}</span>
              <span className="text-sm text-muted-foreground">{p}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhitepaperForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="py-20">
      <div className="mx-auto max-w-2xl px-6 lg:px-8 text-center">
        <FileText className="h-8 w-8 mx-auto text-[#8B7CF8]" />
        <h2 className="mt-4 text-3xl font-display font-bold">Request the security whitepaper</h2>
        <p className="mt-3 text-muted-foreground">A 24-page document covering our threat model, key management, and incident response.</p>
        {submitted ? (
          <div className="mt-8 rounded-xl border border-[#4ADE80]/30 bg-[#4ADE80]/5 p-5 text-[#4ADE80]">We'll send it to your inbox shortly.</div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="mt-8 grid gap-3 sm:grid-cols-[1fr,1fr,auto]">
            <input required placeholder="Full name" className="rounded-lg bg-card border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-[#8B7CF8]" />
            <input required type="email" placeholder="Work email" className="rounded-lg bg-card border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-[#8B7CF8]" />
            <button className="rounded-lg brand-gradient px-5 py-3 text-sm font-medium text-[#0D0F1A]">Send</button>
          </form>
        )}
        <a href="https://docs.votesync.app/security" className="mt-6 inline-block text-sm text-[#8B7CF8] hover:opacity-80">View our full security documentation →</a>
      </div>
    </section>
  );
}
