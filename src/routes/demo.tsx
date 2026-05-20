import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export const Route = createFileRoute("/demo")({
  component: DemoPage,
  head: () => ({ meta: [{ title: "Request a Demo — VoteSync" }, { name: "description", content: "See VoteSync in action. We'll run a live session with your team in 30 minutes." }] }),
});

function DemoPage() {
  const [done, setDone] = useState(false);
  return (
    <div className="py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 grid gap-12 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-bold">See VoteSync <span className="brand-gradient-text">in action.</span></h1>
          <p className="mt-4 text-muted-foreground text-lg">We'll run a live session with your team and show you exactly how it works. 30 minutes.</p>

          <ul className="mt-10 space-y-4">
            {[
              "A live walkthrough of session creation, voting, and certification",
              "A sample Decision Certificate generated against your test ballot",
              "Tailored answers about SSO, compliance, and rollout for your team",
            ].map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full brand-gradient text-[#0D0F1A]">
                  <Sparkles className="h-3 w-3" />
                </span>
                <span className="text-sm leading-relaxed">{p}</span>
              </li>
            ))}
          </ul>

          <p className="mt-12 text-sm text-muted-foreground">Or email us directly at <a href="mailto:hello@votesync.app" className="text-[#A8C7FA] hover:opacity-80">hello@votesync.app</a></p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
          {done ? (
            <div className="text-center py-16">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full brand-gradient">
                <CheckCircle2 className="h-7 w-7 text-[#0D0F1A]" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold">Request received.</h2>
              <p className="mt-3 text-muted-foreground">We'll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-4">
              <Field label="Full name" required><input required maxLength={100} className="input" placeholder="Aanya Sharma" /></Field>
              <Field label="Work email" required><input required type="email" maxLength={255} className="input" placeholder="aanya@company.com" /></Field>
              <Field label="Company name" required><input required maxLength={100} className="input" placeholder="Northwind Inc." /></Field>
              <Field label="Company size" required>
                <select required className="input">
                  <option value="">Select…</option>
                  <option>10–50</option><option>51–200</option><option>201–500</option><option>500+</option>
                </select>
              </Field>
              <Field label="Your role" required>
                <select required className="input">
                  <option value="">Select…</option>
                  <option>CEO/Founder</option><option>COO/Operations</option><option>Legal/Compliance</option><option>IT/CTO</option><option>HR</option><option>Other</option>
                </select>
              </Field>
              <Field label="What decisions do you want to improve?"><textarea rows={4} maxLength={1000} className="input resize-none" placeholder="Board votes, HR decisions, policy approvals…" /></Field>
              <button className="w-full inline-flex items-center justify-center gap-2 rounded-lg brand-gradient px-5 py-3 text-sm font-medium text-[#0D0F1A] hover:opacity-90">
                Request Demo <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
      <style>{`.input{width:100%;background:#0D0F1A;border:1px solid rgba(255,255,255,0.08);border-radius:.5rem;padding:.7rem .9rem;font-size:.875rem;color:#F8F9FF;outline:none;transition:border-color .15s}.input:focus{border-color:#8B7CF8}select.input{appearance:none}textarea.input{font-family:inherit}`}</style>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground">{label}{required && <span className="text-[#F87171]"> *</span>}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
