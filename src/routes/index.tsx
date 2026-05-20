import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, BarChart3, CheckCircle2, FileCheck, Fingerprint, Link as LinkIcon,
  Lock, MessageCircle, Hand, Mail, ShieldCheck, Sparkles, Vote, Workflow, KeyRound, Layers,
} from "lucide-react";
import { HeroVisual } from "@/components/site/HeroVisual";
import { FadeUp, SectionLabel } from "@/components/site/Primitives";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
  return (
    <div>
      <Hero />
      <TrustBar />
      <Problem />
      <Solution />
      <Features />
      <Ledger />
      <Testimonials />
      <Pricing />
      <FinalCTA />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg radial-fade pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#8B7CF8] opacity-10 blur-[160px] rounded-full pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 pt-16 md:pt-24 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 backdrop-blur px-3 py-1 text-xs">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-success opacity-60 pulse-dot" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span className="text-muted-foreground">Now in Private Beta</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight"
          >
            Every company decision,<br />
            <span className="brand-gradient-text">cryptographically proven.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            VoteSync turns corporate votes into tamper-proof, legally defensible decisions. Every ballot hashed, chained, and certified.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Link to="/demo" className="inline-flex items-center gap-2 rounded-lg brand-gradient px-5 py-3 text-sm font-medium text-[#0D0F1A] hover:opacity-90 transition">
              Request a Demo <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#how" className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/40 px-5 py-3 text-sm font-medium hover:bg-surface transition">
              See How It Works
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-16"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}

function TrustBar() {
  const logos = ["NORTHWIND", "ACME CORP", "AXIOM", "HELIX", "VANTA", "QUARTZ"];
  return (
    <section className="border-y border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-10">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6 font-mono">Trusted by teams at</p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {logos.map((l) => (
            <span key={l} className="font-display font-bold tracking-[0.15em] text-muted-foreground/50 text-sm">{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Problem() {
  const items = [
    { icon: MessageCircle, title: "WhatsApp Polls", desc: "No audit trail, no integrity, no legal standing." },
    { icon: Mail, title: "Email Votes", desc: "Manipulable, unverifiable, scattered across inboxes." },
    { icon: Hand, title: "Raise of Hands", desc: "Unrecorded, unprovable, forgotten by next quarter." },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeUp className="text-center max-w-3xl mx-auto">
          <SectionLabel>The Problem</SectionLabel>
          <h2 className="mt-4 text-3xl md:text-5xl font-display font-bold">Most company decisions leave no proof.</h2>
        </FadeUp>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((it, i) => (
            <FadeUp key={it.title} delay={i * 0.08}>
              <div className="group relative rounded-2xl border border-border bg-card p-6 h-full">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F87171]/10 text-[#F87171]">
                  <it.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{it.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.3}>
          <p className="text-center mt-16 text-lg text-muted-foreground italic">There had to be a better way.</p>
        </FadeUp>
      </div>
    </section>
  );
}

function Solution() {
  const steps = [
    { n: "01", icon: Workflow, title: "Create", desc: "Design your session with multiple poll types, quorum settings, and anonymous voting." },
    { n: "02", icon: Vote, title: "Vote", desc: "Participants cast votes with sub-millisecond latency. Every action hashed and chained." },
    { n: "03", icon: FileCheck, title: "Certify", desc: "Close the session and instantly receive a signed Decision Certificate your board and legal team can trust." },
  ];
  return (
    <section id="how" className="py-24 md:py-32 bg-surface/40 border-y border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeUp className="text-center max-w-3xl mx-auto">
          <SectionLabel>The Solution</SectionLabel>
          <h2 className="mt-4 text-3xl md:text-5xl font-display font-bold">Cryptographic democracy for modern organisations.</h2>
        </FadeUp>

        <div className="relative mt-16 grid gap-6 md:grid-cols-3">
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-[#8B7CF8]/40 to-transparent" />
          {steps.map((s, i) => (
            <FadeUp key={s.title} delay={i * 0.12}>
              <div className="relative rounded-2xl border border-border bg-card p-6 h-full">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl brand-gradient">
                    <s.icon className="h-5 w-5 text-[#0D0F1A]" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURE_LIST = [
  { icon: Lock, title: "Cryptographic Ledger", desc: "SHA-256 hash chain. Every vote linked. Any tampering instantly detected." },
  { icon: Fingerprint, title: "Anonymous but Verifiable", desc: "Voter identities separated from choices. Privacy guaranteed. Integrity provable." },
  { icon: FileCheck, title: "Decision Certificates", desc: "Signed PDF with merkle root hash. Independent verification. Board-ready." },
  { icon: CheckCircle2, title: "Quorum Engine", desc: "Sessions only count when enough people vote. Configurable per session." },
  { icon: ShieldCheck, title: "Enterprise Security", desc: "MFA mandatory. IP whitelisting. Role hierarchy. Device trust. Full audit log." },
  { icon: BarChart3, title: "Real-time Results", desc: "Live vote tracking. Instant charts. Host-controlled reveal." },
  { icon: Vote, title: "Multiple Vote Types", desc: "Multiple choice, yes/no, ranked choice. Weighted voting. Vote delegation." },
  { icon: LinkIcon, title: "Audit Trail", desc: "Every action logged. Every login. Every export. Forever." },
];

function Features() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeUp className="text-center max-w-3xl mx-auto">
          <SectionLabel>Features</SectionLabel>
          <h2 className="mt-4 text-3xl md:text-5xl font-display font-bold">Built for organisations that need more than a poll.</h2>
        </FadeUp>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {FEATURE_LIST.map((f, i) => (
            <FadeUp key={f.title} delay={(i % 2) * 0.06}>
              <div className="group rounded-2xl border border-border bg-card p-6 h-full hover:border-[#8B7CF8]/40 transition">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#8B7CF8]/10 text-[#8B7CF8]">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ledger() {
  const json = `{
  "block": 142,
  "session_id": "ssn_q4_budget",
  "vote_hash": "0x8f3a91c2b7e4...",
  "prev_hash":  "0x2d9e7c1f4a8b...",
  "timestamp": "2025-05-20T14:32:08Z",
  "voter_token": "0xa1d5f8e3b9c2...",
  "signature": "ed25519:..."
}`;
  return (
    <section className="py-24 md:py-32 bg-surface/40 border-y border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeUp className="text-center max-w-3xl mx-auto">
          <SectionLabel>The Technology</SectionLabel>
          <h2 className="mt-4 text-3xl md:text-5xl font-display font-bold">Not a database field. An actual cryptographic chain.</h2>
        </FadeUp>

        <div className="mt-16 grid gap-10 lg:grid-cols-2 items-center">
          <FadeUp>
            <div className="rounded-2xl border border-border bg-card p-6">
              <ChainSVG />
            </div>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Each vote generates a SHA-256 block hash",
                "Every block includes the previous block's hash",
                "Tampering with any vote breaks the entire chain — instantly detectable",
              ].map((p) => (
                <li key={p} className="flex items-start gap-3 text-muted-foreground">
                  <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-[#8B7CF8]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="rounded-2xl border border-border bg-[#0a0c14] overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-[#141720]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-xs font-mono text-muted-foreground">block_142.json</span>
              </div>
              <pre className="p-5 text-xs md:text-sm font-mono leading-relaxed overflow-x-auto"><code className="text-[#A8C7FA]">{json}</code></pre>
            </div>
            <a href="https://docs.votesync.app" className="mt-6 inline-flex items-center gap-2 text-sm text-[#8B7CF8] hover:opacity-80">
              Read the technical docs <ArrowRight className="h-4 w-4" />
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function ChainSVG() {
  const blocks = [0, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 520 240" className="w-full h-auto">
      <defs>
        <linearGradient id="bg" x1="0" x2="1">
          <stop offset="0" stopColor="#8B7CF8" />
          <stop offset="1" stopColor="#A8C7FA" />
        </linearGradient>
      </defs>
      {blocks.map((i) => {
        const x = 20 + i * 100;
        return (
          <motion.g key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <rect x={x} y={80} width="80" height="80" rx="10" fill="#1C2030" stroke="url(#bg)" strokeOpacity="0.5" />
            <text x={x + 40} y={115} textAnchor="middle" fill="#A8C7FA" fontSize="10" fontFamily="JetBrains Mono">Block</text>
            <text x={x + 40} y={132} textAnchor="middle" fill="#F8F9FF" fontSize="13" fontFamily="DM Sans" fontWeight="700">#{140 + i}</text>
            <text x={x + 40} y={148} textAnchor="middle" fill="#8B93B0" fontSize="8" fontFamily="JetBrains Mono">0x{(i * 17 + 9).toString(16)}f4a...</text>
            {i < blocks.length - 1 && (
              <motion.line
                x1={x + 80} y1={120} x2={x + 100} y2={120}
                stroke="url(#bg)" strokeWidth="2"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
              />
            )}
          </motion.g>
        );
      })}
    </svg>
  );
}

function Testimonials() {
  const quotes = [
    { q: "Finally a tool our legal team actually approves of.", a: "General Counsel, Series B Startup" },
    { q: "We run all our board votes through VoteSync. The certificate is now part of our minutes.", a: "COO, 200-person company" },
    { q: "The anonymous voting with verifiable integrity is exactly what we needed for sensitive HR decisions.", a: "CHRO, Enterprise" },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeUp className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-bold">Built for teams making real decisions.</h2>
        </FadeUp>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {quotes.map((q, i) => (
            <FadeUp key={i} delay={i * 0.08}>
              <div className="rounded-2xl border border-border bg-card p-6 h-full">
                <Sparkles className="h-5 w-5 text-[#A8C7FA]" />
                <p className="mt-4 text-base leading-relaxed">"{q.q}"</p>
                <p className="mt-6 text-xs text-muted-foreground font-mono uppercase tracking-wider">{q.a}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-surface/40 border-y border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeUp className="text-center max-w-3xl mx-auto">
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="mt-4 text-3xl md:text-5xl font-display font-bold">Simple, transparent pricing.</h2>
          <p className="mt-3 text-muted-foreground">Billed monthly. Annual plans save 2 months.</p>
        </FadeUp>
        <PricingGrid />
      </div>
    </section>
  );
}

export function PricingGrid() {
  const tiers = [
    {
      name: "Starter", price: "₹12,000", suffix: "/month",
      features: ["Up to 100 participants", "20 sessions/month", "3 admin accounts", "Decision Certificates", "Email support"],
      cta: "Get Started", to: "/demo", highlight: false,
    },
    {
      name: "Business", price: "₹35,000", suffix: "/month",
      features: ["Up to 500 participants", "Unlimited sessions", "10 admin accounts", "Everything in Starter", "SSO (Google + Microsoft)", "Priority support", "API access"],
      cta: "Get Started", to: "/demo", highlight: true,
    },
    {
      name: "Enterprise", price: "Custom", suffix: "",
      features: ["Unlimited everything", "White labelling", "Dedicated support + SLA", "Custom data residency", "Security review + DPA", "On-premise (roadmap)"],
      cta: "Contact Sales", to: "/demo", highlight: false,
    },
  ];
  return (
    <div className="mt-16 grid gap-6 lg:grid-cols-3">
      {tiers.map((t, i) => (
        <FadeUp key={t.name} delay={i * 0.08}>
          <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}
            className={`relative rounded-2xl border p-6 h-full ${t.highlight ? "border-[#8B7CF8]/60 bg-card glow-purple" : "border-border bg-card"}`}>
            {t.highlight && (
              <span className="absolute -top-3 left-6 inline-flex items-center rounded-full brand-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0D0F1A]">Most Popular</span>
            )}
            <h3 className="font-display text-xl font-semibold">{t.name}</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-4xl font-bold">{t.price}</span>
              {t.suffix && <span className="text-sm text-muted-foreground">{t.suffix}</span>}
            </div>
            <ul className="mt-6 space-y-2.5">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-[#A8C7FA] mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{f}</span>
                </li>
              ))}
            </ul>
            <Link to={t.to} className={`mt-8 block text-center rounded-lg px-4 py-2.5 text-sm font-medium transition ${t.highlight ? "brand-gradient text-[#0D0F1A] hover:opacity-90" : "border border-border hover:bg-surface"}`}>
              {t.cta}
            </Link>
          </motion.div>
        </FadeUp>
      ))}
    </div>
  );
}

function FinalCTA() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeUp>
          <div className="relative overflow-hidden rounded-3xl border border-border p-12 md:p-20 text-center">
            <div className="absolute inset-0 brand-gradient opacity-90" />
            <div className="absolute inset-0 bg-[#0D0F1A]/60" />
            <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#A8C7FA] opacity-30 blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl md:text-5xl font-display font-bold">Ready to make decisions that matter?</h2>
              <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">Join organisations that have moved beyond WhatsApp polls.</p>
              <Link to="/demo" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0D0F1A] hover:bg-white/90 transition">
                Request a Demo <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// Silence unused
void Layers; void KeyRound;
