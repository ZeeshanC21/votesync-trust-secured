import { type ReactNode, useEffect, useState } from "react";

export function LegalLayout({ title, lastUpdated, sections }: {
  title: string;
  lastUpdated: string;
  sections: Array<{ id: string; title: string; body: ReactNode }>;
}) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const onScroll = () => {
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top < 140) setActive(s.id);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-display font-bold">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: {lastUpdated}</p>
      </div>
      <div className="grid gap-12 lg:grid-cols-[220px,1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24 space-y-1 text-sm">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`}
                className={`block py-1.5 border-l-2 pl-3 transition ${active === s.id ? "border-[#8B7CF8] text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                {s.title}
              </a>
            ))}
          </nav>
        </aside>
        <article className="prose-invert max-w-none space-y-12">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold border-b border-border pb-3 mb-4">{s.title}</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-[15px]">{s.body}</div>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
