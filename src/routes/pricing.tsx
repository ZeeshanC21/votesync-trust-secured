import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Minus } from "lucide-react";
import { FadeUp, SectionLabel } from "@/components/site/Primitives";
import { PricingGrid } from "./index";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
  head: () => ({ meta: [{ title: "Pricing — VoteSync" }, { name: "description", content: "Simple, transparent pricing for VoteSync. Starter, Business, and Enterprise plans." }] }),
});

function PricingPage() {
  return (
    <div>
      <section className="pt-20 pb-10 text-center">
        <SectionLabel>Pricing</SectionLabel>
        <h1 className="mt-4 text-4xl md:text-6xl font-display font-bold">Simple, transparent pricing.</h1>
        <p className="mt-4 text-muted-foreground">Billed monthly. Annual plans save 2 months.</p>
      </section>
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <PricingGrid />
        </div>
      </section>

      <CompareTable />
      <FAQ />

      <section className="py-24 text-center">
        <h3 className="font-display text-2xl font-bold">Still have questions?</h3>
        <Link to="/demo" className="mt-6 inline-flex items-center rounded-lg brand-gradient px-5 py-3 text-sm font-medium text-[#0D0F1A]">Talk to us</Link>
      </section>
    </div>
  );
}

function CompareTable() {
  const rows: Array<[string, boolean | string, boolean | string, boolean | string]> = [
    ["Participants", "100", "500", "Unlimited"],
    ["Sessions / month", "20", "Unlimited", "Unlimited"],
    ["Admin accounts", "3", "10", "Unlimited"],
    ["Decision Certificates", true, true, true],
    ["Cryptographic ledger", true, true, true],
    ["Anonymous voting", true, true, true],
    ["SSO (Google, Microsoft)", false, true, true],
    ["API access", false, true, true],
    ["Priority support", false, true, true],
    ["White labelling", false, false, true],
    ["Dedicated SLA", false, false, true],
    ["Data residency", false, false, true],
    ["DPA", false, true, true],
  ];
  const Cell = ({ v }: { v: boolean | string }) =>
    typeof v === "boolean"
      ? v ? <CheckCircle2 className="h-4 w-4 text-[#4ADE80] mx-auto" /> : <Minus className="h-4 w-4 text-muted-foreground mx-auto" />
      : <span className="text-sm">{v}</span>;
  return (
    <section className="py-16 bg-surface/40 border-y border-border">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <FadeUp className="text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold">Compare plans</h2>
        </FadeUp>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left border-b border-border">
                <th className="py-4 px-4 text-muted-foreground font-medium">Feature</th>
                <th className="py-4 px-4 text-center font-display font-semibold">Starter</th>
                <th className="py-4 px-4 text-center font-display font-semibold">Business</th>
                <th className="py-4 px-4 text-center font-display font-semibold">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([f, s, b, e]) => (
                <tr key={f as string} className="border-b border-border/60">
                  <td className="py-3 px-4 text-muted-foreground">{f as string}</td>
                  <td className="py-3 px-4 text-center"><Cell v={s} /></td>
                  <td className="py-3 px-4 text-center"><Cell v={b} /></td>
                  <td className="py-3 px-4 text-center"><Cell v={e} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    ["Is there a free trial?", "We offer a guided demo instead of a self-serve trial. Contact us."],
    ["How does billing work?", "Monthly invoice via Razorpay. Annual plans available."],
    ["Can we try before buying?", "Yes — request a demo and we'll run a live session with your team."],
    ["Is our data private?", "Yes. Vote choices are encrypted at rest. Even VoteSync cannot read anonymous votes."],
    ["What happens if we cancel?", "Your data is retained for 90 days. You can export everything before cancellation."],
    ["Do you offer a DPA?", "Yes. Available on Business and Enterprise plans."],
  ];
  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <FadeUp className="text-center">
          <h2 className="text-3xl font-display font-bold">Frequently asked questions</h2>
        </FadeUp>
        <div className="mt-10 space-y-4">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-xl border border-border bg-card p-5">
              <summary className="cursor-pointer font-display font-semibold flex items-center justify-between list-none">
                <span>{q}</span>
                <span className="text-muted-foreground group-open:rotate-45 transition">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
