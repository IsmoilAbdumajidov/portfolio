import type { Project } from "@/lib/data";

/* Abstract, CSS-only product mockups so each card has its own visual identity. */

function Frame({ children, accent }: { children: React.ReactNode; accent: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-3 shadow-2xl shadow-black/50">
      <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2.5">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full" style={{ background: accent }} />
        <span className="ml-3 h-2 w-24 rounded-full bg-white/5" />
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

function Dashboard({ accent }: { accent: string }) {
  const bars = [38, 62, 45, 80, 56, 92, 70, 84, 60, 96, 74, 88];
  return (
    <Frame accent={accent}>
      <div className="flex gap-3">
        <div className="hidden w-16 shrink-0 flex-col gap-2 sm:flex">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="h-2 rounded-full" style={{ background: i === 1 ? accent : "rgb(255 255 255 / 0.07)" }} />
          ))}
        </div>
        <div className="flex-1 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {["12.4k", "318", "96%"].map((v, i) => (
              <div key={v} className="rounded-lg bg-white/[0.04] p-2">
                <div className="h-1.5 w-8 rounded-full bg-white/10" />
                <div className="mt-2 font-mono text-xs" style={{ color: i === 0 ? accent : undefined }}>{v}</div>
              </div>
            ))}
          </div>
          <div className="flex h-24 items-end gap-1.5 rounded-lg bg-white/[0.03] p-2">
            {bars.map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-sm transition-all duration-700 group-hover:opacity-100"
                style={{ height: `${h}%`, background: i === 9 ? accent : "rgb(255 255 255 / 0.12)" }}
              />
            ))}
          </div>
          <div className="space-y-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-2 rounded-md bg-white/[0.03] px-2 py-1.5">
                <span className="size-3 rounded-full bg-white/10" />
                <span className="h-1.5 flex-1 rounded-full bg-white/[0.07]" />
                <span className="h-3 w-10 rounded-full" style={{ background: i === 0 ? `${accent}33` : "rgb(255 255 255 / 0.05)" }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

function Calendar({ accent }: { accent: string }) {
  const shifts: Record<number, number> = { 1: 2, 3: 1, 4: 3, 8: 2, 9: 2, 12: 1, 15: 3, 16: 2, 18: 1, 22: 2, 23: 3, 26: 1 };
  return (
    <Frame accent={accent}>
      <div className="mb-2 flex items-center justify-between">
        <span className="h-2 w-20 rounded-full bg-white/10" />
        <span className="rounded-full px-2 py-0.5 font-mono text-[10px] text-ink" style={{ background: accent }}>Week 12</span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: 28 }).map((_, i) => (
          <div key={i} className="flex aspect-square flex-col justify-end gap-0.5 rounded-md bg-white/[0.04] p-1">
            {Array.from({ length: shifts[i] ?? 0 }).map((__, j) => (
              <span
                key={j}
                className="h-1 rounded-full"
                style={{ background: j === 0 ? accent : "rgb(255 255 255 / 0.18)" }}
              />
            ))}
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Stream({ accent }: { accent: string }) {
  return (
    <Frame accent={accent}>
      <div className="relative aspect-video overflow-hidden rounded-lg" style={{ background: `radial-gradient(circle at 30% 40%, ${accent}55, transparent 60%), #1d1d21` }}>
        <span className="absolute left-2 top-2 flex items-center gap-1 rounded bg-red-500 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
          <span className="size-1.5 rounded-full bg-white" /> LIVE
        </span>
        <span className="absolute right-2 top-2 rounded bg-black/50 px-1.5 py-0.5 font-mono text-[9px] text-white/80">2.4k</span>
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid size-10 place-items-center rounded-full bg-white/15 backdrop-blur">
            <span className="ml-0.5 border-y-[7px] border-l-[11px] border-y-transparent border-l-white" />
          </span>
        </div>
        <div className="absolute inset-x-2 bottom-2 h-1 rounded-full bg-white/15">
          <span className="block h-full w-2/3 rounded-full" style={{ background: accent }} />
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className="size-6 rounded-full" style={{ background: accent }} />
        <span className="h-1.5 w-20 rounded-full bg-white/10" />
        <span className="ml-auto flex gap-1.5">
          <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-white/70">▲ 1.2k</span>
          <span className="rounded-full px-2 py-0.5 text-[10px] text-ink" style={{ background: accent }}>Follow</span>
        </span>
      </div>
    </Frame>
  );
}

function Queue({ accent }: { accent: string }) {
  return (
    <Frame accent={accent}>
      <div className="flex gap-3">
        <div className="flex w-2/5 flex-col items-center justify-center rounded-lg bg-white/[0.04] py-4">
          <span className="font-mono text-[9px] uppercase tracking-widest text-white/40">Now serving</span>
          <span className="mt-1 font-mono text-3xl font-semibold" style={{ color: accent }}>A-27</span>
          <span className="mt-2 h-1.5 w-12 rounded-full bg-white/10" />
        </div>
        <div className="flex-1 space-y-1.5">
          {["A-28", "A-29", "B-04", "A-30", "B-05"].map((t, i) => (
            <div key={t} className="flex items-center gap-2 rounded-md bg-white/[0.03] px-2 py-1.5">
              <span className="font-mono text-[10px] text-white/70">{t}</span>
              <span className="h-1.5 flex-1 rounded-full bg-white/[0.06]" />
              <span className="size-1.5 rounded-full" style={{ background: i === 0 ? accent : "rgb(255 255 255 / 0.15)" }} />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function ProjectVisual({ project }: { project: Project }) {
  const { visual, accent } = project;
  return (
    <div className="relative">
      <div
        className="absolute -inset-10 opacity-40 blur-3xl transition-opacity duration-700 group-hover:opacity-70"
        style={{ background: `radial-gradient(circle, ${accent}40, transparent 65%)` }}
        aria-hidden
      />
      <div className="relative transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2 group-hover:rotate-[-1deg]">
        {visual === "dashboard" && <Dashboard accent={accent} />}
        {visual === "calendar" && <Calendar accent={accent} />}
        {visual === "stream" && <Stream accent={accent} />}
        {visual === "queue" && <Queue accent={accent} />}
      </div>
    </div>
  );
}
