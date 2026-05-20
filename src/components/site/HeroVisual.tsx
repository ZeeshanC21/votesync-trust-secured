import { motion } from "framer-motion";

const hashes = [
  "0x8f3a91c2b7e4d6a1...",
  "0x2d9e7c1f4a8b3e95...",
  "0x6b4c8a2e1d7f9c03...",
  "0xa1d5f8e3b9c2647d...",
  "0x4e7b2a9c1f6d8e30...",
  "0xc3f6a82d1e9b475c...",
  "0x91e4b7d2c8a5f036...",
  "0x5a8d3c1e7b9f24a6...",
];

export function HeroVisual() {
  return (
    <div className="relative w-full h-[460px] md:h-[520px]">
      {/* Background scrolling hashes */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none opacity-[0.07]">
        <div className="absolute inset-0 flex">
          {Array.from({ length: 3 }).map((_, col) => (
            <div key={col} className="flex-1 animate-hash" style={{ animationDelay: `${col * -8}s`, animationDuration: `${60 + col * 10}s` }}>
              {Array.from({ length: 80 }).map((_, i) => (
                <div key={i} className="font-mono text-xs text-[#A8C7FA] whitespace-nowrap py-1">
                  {hashes[(i + col) % hashes.length]}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Center glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-[#8B7CF8] opacity-20 blur-3xl" />

      {/* Floating phone mockup */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto mt-6 w-[280px] md:w-[320px]"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative rounded-[2.4rem] border border-border bg-card p-3 shadow-2xl glow-purple"
        >
          <div className="rounded-[1.8rem] bg-[#0D0F1A] border border-border overflow-hidden">
            {/* Status bar */}
            <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[10px] font-mono text-muted-foreground">
              <span>9:41</span>
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-success" /> Live</span>
            </div>
            {/* Session header */}
            <div className="px-5 pb-3">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Active session</div>
              <div className="font-display font-semibold text-sm mt-1">Q4 Budget Allocation</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">14 of 18 voted · 2:14 remaining</div>
            </div>
            {/* Options */}
            <div className="px-5 space-y-2 pb-4">
              {[
                { label: "Approve as proposed", pct: 64 },
                { label: "Approve with revisions", pct: 28 },
                { label: "Reject", pct: 8 },
              ].map((o, i) => (
                <div key={i} className="rounded-lg border border-border bg-surface p-2.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span>{o.label}</span>
                    <span className="font-mono text-muted-foreground">{o.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-1 bg-[#0D0F1A] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${o.pct}%` }}
                      transition={{ duration: 1.4, delay: 0.6 + i * 0.2, ease: "easeOut" }}
                      className="h-full brand-gradient rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
            {/* Hash chip */}
            <div className="mx-5 mb-4 rounded-lg bg-[#141720] border border-border px-3 py-2">
              <div className="text-[9px] uppercase tracking-widest text-muted-foreground">Block hash</div>
              <div className="font-mono text-[10px] text-[#A8C7FA] truncate">0x8f3a91c2b7e4d6a1f29c4e8b...</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Chain blocks underneath */}
      <svg className="absolute inset-x-0 bottom-4 mx-auto" width="100%" height="80" viewBox="0 0 600 80" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="chainGrad" x1="0" x2="1">
            <stop offset="0" stopColor="#8B7CF8" stopOpacity="0.2" />
            <stop offset="0.5" stopColor="#A8C7FA" stopOpacity="0.6" />
            <stop offset="1" stopColor="#8B7CF8" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <motion.line
          x1="40" y1="40" x2="560" y2="40"
          stroke="url(#chainGrad)" strokeWidth="1"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.4 }}
        />
        {[80, 180, 280, 380, 480].map((x, i) => (
          <motion.g key={x}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.12, duration: 0.5 }}
          >
            <rect x={x - 18} y={26} width="36" height="28" rx="6" fill="#1C2030" stroke="rgba(168,199,250,0.4)" />
            <text x={x} y={43} textAnchor="middle" fontSize="8" fill="#A8C7FA" fontFamily="JetBrains Mono">0x{(i + 9).toString(16)}f</text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
