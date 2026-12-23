"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { coreSkills, skills, type Skill, type SkillGroup } from "@/lib/data";
import { TechIcon, brandColor } from "@/components/tech-icon";

const filters: ("All" | SkillGroup)[] = ["All", "Frontend", "Backend", "Platforms"];

/* Tracks the pointer so the brand-coloured spotlight follows it across the card. */
function spotlight(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

function CoreCard({ skill, index }: { skill: Skill; index: number }) {
  const color = brandColor(skill.icon);
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={spotlight}
      style={{ "--c": color } as React.CSSProperties}
      className={`group relative overflow-hidden rounded-3xl border border-line bg-ink-2 p-6 transition-colors duration-500 hover:border-[color-mix(in_srgb,var(--c)_45%,transparent)] md:p-8 ${
        index === 0 ? "col-span-2 lg:col-span-1" : ""
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--c) 22%, transparent), transparent 60%)",
        }}
      />
      <TechIcon
        icon={skill.icon}
        className="pointer-events-none absolute -bottom-8 -right-8 size-36 text-white/[0.03] transition-all duration-700 group-hover:-rotate-12 group-hover:scale-110 group-hover:text-[color-mix(in_srgb,var(--c)_12%,transparent)]"
      />
      <div className="relative flex h-full min-h-44 flex-col justify-between gap-10">
        <div className="flex items-start justify-between">
          <span className="grid size-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-paper transition-colors duration-500 group-hover:text-[var(--c)]">
            <TechIcon icon={skill.icon} className="size-7" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">Core</span>
        </div>
        <div>
          <p className="text-2xl font-medium tracking-tight md:text-3xl">{skill.name}</p>
          <p className="mt-2 text-sm leading-snug text-fog">{skill.note}</p>
        </div>
      </div>
    </motion.li>
  );
}

function Tile({ skill }: { skill: Skill }) {
  const color = brandColor(skill.icon);
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={spotlight}
      style={{ "--c": color } as React.CSSProperties}
      className="group relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl border border-line bg-ink-2 p-4 transition-colors duration-500 hover:border-[color-mix(in_srgb,var(--c)_40%,transparent)] md:p-5"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(200px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--c) 20%, transparent), transparent 65%)",
        }}
      />
      <span className="relative font-mono text-[9px] uppercase tracking-[0.18em] text-fog/70">{skill.group}</span>
      <TechIcon
        icon={skill.icon}
        className="relative mx-auto size-9 text-paper/80 transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:text-[var(--c)] md:size-10"
      />
      <span className="relative text-center text-xs leading-tight text-paper/85 md:text-sm">{skill.name}</span>
    </motion.li>
  );
}

export function Skills() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = filter === "All" ? skills : skills.filter((s) => s.group === filter);
  const count = (f: (typeof filters)[number]) =>
    f === "All" ? skills.length : skills.filter((s) => s.group === f).length;

  return (
    <div className="mt-16 space-y-12 md:mt-20">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-5 md:gap-4">
        {coreSkills.map((s, i) => (
          <CoreCard key={s.name} skill={s} index={i} />
        ))}
      </ul>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fog">Also in the toolbox</p>
          <div role="tablist" aria-label="Filter skills" className="flex flex-wrap gap-1 rounded-full border border-line bg-ink-2 p-1">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-4 py-1.5 text-sm transition-colors ${
                  filter === f ? "text-ink" : "text-fog hover:text-paper"
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="skill-filter"
                    className="absolute inset-0 -z-0 rounded-full bg-lime"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">
                  {f}
                  <span className="ml-1.5 font-mono text-[10px] opacity-60">{count(f)}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9">
          <AnimatePresence mode="popLayout">
            {visible.map((s) => (
              <Tile key={s.name} skill={s} />
            ))}
            {filter === "All" && (
              <motion.li
                key="cv"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="aspect-square"
              >
                <a
                  href="/Ismoil_Abdumajidov_CV.pdf"
                  download
                  className="group flex h-full flex-col justify-between rounded-2xl bg-lime p-4 text-ink transition-transform duration-500 hover:-rotate-2 md:p-5"
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] opacity-70">Résumé</span>
                  <span className="text-center font-serif text-3xl italic leading-none transition-transform duration-500 group-hover:translate-y-1">
                    ↓
                  </span>
                  <span className="text-center text-xs font-medium md:text-sm">Full CV</span>
                </a>
              </motion.li>
            )}
          </AnimatePresence>
        </motion.ul>
      </div>
    </div>
  );
}
