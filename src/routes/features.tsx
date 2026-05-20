import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, FileCheck, Fingerprint, Lock, ShieldCheck } from "lucide-react";
import { FadeUp, SectionLabel } from "@/components/site/Primitives";

export const Route = createFileRoute("/features")({
  component: FeaturesPage,
  head: () => ({ meta: [{ title: "Features — VoteSync" }, { name: "description", content: "Every feature built for trust: cryptographic ledger, decision certificates, anonymous voting, enterprise security." }] }),
});

function FeaturesPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg radial-fade pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-20 pb-16 text-center">
          <SectionLabel>Features</SectionLabel>
          <h1 className="mt-4 text-4xl md:text-6xl font-display font-bold">Every feature <span className="brand-gradient-text">built for trust.</span></h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">Vote, prove, certify. VoteSync makes integrity the default.</p>
        </div>
      </section>

      <DeepDive />
      <LedgerDiagram />
      <AnonymousFlow />
      <CertificateMockup />
      <SecurityChecklist />

      <section className="py-24 text-center">
        <Link to="/demo" className="inline-flex items-center gap-2 rounded-lg brand-gradient px-5 py-3 text-sm font-medium text-[#0D0F1A]">See it live <ArrowRight className="h-4 w-4" /></Link>
      </section>
    </div>
  );
}

function DeepDive() {
  const items = [
    { icon: Lock, title: "Cryptographic Ledger", body: "Every vote becomes a SHA-256 block, linked to the previous block's hash. Tampering breaks the entire chain. The chain is verifiable independently of VoteSync." },
    { icon: Fingerprint, title: "Anonymous but Verifiable", body: "Voter identities are hashed using a one-way function and stored separately from votes. You can prove a person voted exactly once — without ever exposing what they chose." },
    { icon: FileCheck, title: "Decision Certificates", body: "When a session closes, VoteSync generates a signed PDF certificate containing the merkle root, participant count, outcome, and timestamp. Board-ready. Court-ready." },
    { icon: ShieldCheck, title: "Enterprise Security", body: "MFA mandatory. SSO with Google and Microsoft. IP whitelisting. Role hierarchy. Device trust signals. Full audit log of every administrative action." },
  ];
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
        {items.map((it, i) => (
          <FadeUp key={it.title}>
            <div className={`grid gap-10 md:grid-cols-2 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl brand-gradient">
                  <it.icon className="h-5 w-5 text-[#0D0F1A]" />
                </div>
                <h2 className="mt-5 text-2xl md:text-3xl font-display font-bold">{it.title}</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">{it.body}</p>
              </div>
              <div className="rounded-2xl border border-border bg-card aspect-[5/3] p-8 flex items-center justify-center font-mono text-xs text-[#A8C7FA]">
                {i === 0 && <CodeBlock />}
                {i === 1 && <AnonGraphic />}
                {i === 2 && <CertGraphic />}
                {i === 3 && <SecurityGraphic />}
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function CodeBlock() {
  return (
    <pre className="text-left text-xs leading-relaxed"><code>{`block_142 = sha256(
  prev_hash +
  vote_hash +
  voter_token +
  timestamp
)`}</code></pre>
  );
}
function AnonGraphic() {
  return (
    <svg viewBox="0 0 320 140" className="w-full">
      <g fontFamily="JetBrains Mono" fontSize="10" fill="#A8C7FA">
        <rect x="10" y="50" width="80" height="40" rx="8" fill="#1C2030" stroke="rgba(168,199,250,0.3)"/>
        <text x="50" y="74" textAnchor="middle">Voter</text>
        <line x1="90" y1="70" x2="120" y2="70" stroke="#8B7CF8" strokeWidth="1.5" markerEnd="url(#arr)" />
        <rect x="120" y="50" width="80" height="40" rx="8" fill="#1C2030" stroke="rgba(168,199,250,0.3)"/>
        <text x="160" y="74" textAnchor="middle">SHA-256</text>
        <line x1="200" y1="70" x2="230" y2="70" stroke="#8B7CF8" strokeWidth="1.5" markerEnd="url(#arr)" />
        <rect x="230" y="50" width="80" height="40" rx="8" fill="#1C2030" stroke="rgba(168,199,250,0.3)"/>
        <text x="270" y="74" textAnchor="middle">Ledger</text>
      </g>
      <defs><marker id="arr" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#8B7CF8"/></marker></defs>
    </svg>
  );
}
function CertGraphic() {
  return (
    <div className="w-full max-w-[260px] rounded-lg border border-border bg-[#0a0c14] p-4">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Decision Certificate</div>
      <div className="font-display font-bold text-sm mt-1">Q4 Budget Allocation</div>
      <div className="mt-3 space-y-1 text-[10px] text-muted-foreground">
        <div>Outcome: <span className="text-foreground">Approved</span></div>
        <div>Quorum: 18/18</div>
        <div>Merkle root:</div>
        <div className="text-[#A8C7FA] break-all">0x8f3a91c2b7e4d6a1f29c...</div>
      </div>
      <div className="mt-3 h-8 rounded brand-gradient opacity-60" />
    </div>
  );
}
function SecurityGraphic() {
  const items = ["MFA", "SSO", "IP Allow", "Audit log", "Roles", "Device trust"];
  return (
    <div className="grid grid-cols-2 gap-2 w-full">
      {items.map((i) => (
        <div key={i} className="flex items-center gap-2 rounded-md border border-border bg-[#0a0c14] px-3 py-2 text-foreground text-xs">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#4ADE80]" />
          {i}
        </div>
      ))}
    </div>
  );
}

function LedgerDiagram() {
  return (
    <section className="py-20 bg-surface/40 border-y border-border">
      <div className="mx-auto max-w-5xl px-6 lg:px-8 text-center">
        <SectionLabel>Architecture</SectionLabel>
        <h2 className="mt-4 text-3xl md:text-4xl font-display font-bold">The ledger, end to end.</h2>
        <div className="mt-10 rounded-2xl border border-border bg-card p-8">
          <svg viewBox="0 0 800 200" className="w-full">
            {["Voter", "Sign", "Hash", "Chain", "Merkle", "Certify"].map((s, i) => (
              <g key={s}>
                <rect x={20 + i * 130} y={70} width="110" height="60" rx="10" fill="#1C2030" stroke="rgba(139,124,248,0.4)"/>
                <text x={75 + i * 130} y={104} textAnchor="middle" fill="#F8F9FF" fontFamily="DM Sans" fontWeight="600" fontSize="13">{s}</text>
                {i < 5 && <line x1={130 + i * 130} y1={100} x2={150 + i * 130} y2={100} stroke="#8B7CF8" strokeWidth="1.5" />}
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
function AnonymousFlow() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6 lg:px-8 text-center">
        <SectionLabel>Privacy</SectionLabel>
        <h2 className="mt-4 text-3xl md:text-4xl font-display font-bold">Anonymous voting, provable integrity.</h2>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">Voter identity is hashed before it ever touches the ballot. You can prove participation without ever knowing the choice.</p>
      </div>
    </section>
  );
}
function CertificateMockup() {
  return (
    <section className="py-20 bg-surface/40 border-y border-border">
      <div className="mx-auto max-w-5xl px-6 lg:px-8 text-center">
        <SectionLabel>Certificate</SectionLabel>
        <h2 className="mt-4 text-3xl md:text-4xl font-display font-bold">A signed PDF you can defend.</h2>
        <div className="mt-10 mx-auto max-w-md rounded-2xl border border-border bg-card p-8 text-left">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Decision Certificate</div>
          <div className="mt-2 font-display text-2xl font-bold">Q4 Budget Allocation</div>
          <div className="mt-6 space-y-2 text-sm">
            <Row k="Session ID" v="ssn_q4_budget_2025" />
            <Row k="Outcome" v="Approve as proposed" />
            <Row k="Total Votes" v="18 / 18" />
            <Row k="Quorum Met" v="Yes" />
            <Row k="Closed at" v="2025-05-20 14:42 UTC" />
            <Row k="Merkle root" v="0x8f3a91c2b7e4d6a1f29c..." mono />
          </div>
          <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Signed by VoteSync</span>
            <span className="h-8 w-20 rounded brand-gradient" />
          </div>
        </div>
      </div>
    </section>
  );
}
function Row({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted-foreground">{k}</span>
      <span className={`text-right ${mono ? "font-mono text-[#A8C7FA] text-xs truncate max-w-[180px]" : ""}`}>{v}</span>
    </div>
  );
}
function SecurityChecklist() {
  const items = [
    "AES-256-GCM encryption at rest",
    "TLS 1.3 in transit",
    "MFA enforcement (TOTP, biometric)",
    "SSO (Google, Microsoft)",
    "IP whitelisting per organisation",
    "Device trust signals",
    "Granular role hierarchy",
    "Full audit log, exportable",
    "Anonymous voter hashing",
    "Independent merkle verification",
  ];
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <FadeUp className="text-center">
          <SectionLabel>Enterprise</SectionLabel>
          <h2 className="mt-4 text-3xl md:text-4xl font-display font-bold">Security checklist.</h2>
        </FadeUp>
        <div className="mt-10 grid gap-3 md:grid-cols-2">
          {items.map((i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <CheckCircle2 className="h-4 w-4 text-[#4ADE80] shrink-0" />
              <span className="text-sm">{i}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
