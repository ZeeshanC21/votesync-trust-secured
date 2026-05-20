import { createFileRoute } from "@tanstack/react-router";
import { SectionLabel } from "@/components/site/Primitives";

export const Route = createFileRoute("/blog")({
  component: BlogPage,
  head: () => ({ meta: [{ title: "Blog — VoteSync" }] }),
});

function BlogPage() {
  const posts = [
    { title: "Why a database field isn't an audit trail", date: "May 12, 2025", tag: "Engineering" },
    { title: "Anonymous voting that you can still defend in court", date: "April 28, 2025", tag: "Trust" },
    { title: "How we build Decision Certificates", date: "April 15, 2025", tag: "Product" },
  ];
  return (
    <div className="mx-auto max-w-5xl px-6 lg:px-8 py-20">
      <SectionLabel>Blog</SectionLabel>
      <h1 className="mt-4 text-4xl md:text-5xl font-display font-bold">Notes on building trust infrastructure.</h1>
      <div className="mt-12 grid gap-4">
        {posts.map((p) => (
          <a key={p.title} href="#" className="block rounded-2xl border border-border bg-card p-6 hover:border-[#8B7CF8]/40 transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-[#A8C7FA]">{p.tag}</span>
              <span className="text-xs text-muted-foreground">{p.date}</span>
            </div>
            <h3 className="mt-3 font-display text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">Coming soon — early access readers will get the first issues via email.</p>
          </a>
        ))}
      </div>
    </div>
  );
}
