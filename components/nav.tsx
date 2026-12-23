"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "@/lib/data";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Nav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease }}
        className="fixed inset-x-0 top-3 z-50 flex justify-center px-4 md:top-4"
      >
        <nav
          aria-label="Primary"
          className={`flex w-full items-center justify-between gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-colors duration-500 sm:w-auto sm:justify-start ${
            scrolled || open ? "border-line bg-ink-2/80" : "border-transparent bg-transparent"
          }`}
        >
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="mr-1 grid size-9 place-items-center rounded-full bg-paper font-serif text-lg italic text-ink"
            aria-label="Back to top"
          >
            IA
          </a>
          <ul className="hidden items-center sm:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`relative block rounded-full px-4 py-2 text-sm transition-colors ${
                    active === l.id ? "text-ink" : "text-fog hover:text-paper"
                  }`}
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-lime"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5 sm:hidden">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-lime px-4 py-2 text-sm font-medium text-ink"
            >
              Let&apos;s talk
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid size-9 place-items-center rounded-full border border-line bg-ink-3"
            >
              <span
                className={`absolute h-px w-4 bg-paper transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`}
              />
              <span
                className={`absolute h-px w-4 bg-paper transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at 90% 32px)" }}
            animate={{ clipPath: "circle(150% at 90% 32px)" }}
            exit={{ clipPath: "circle(0% at 90% 32px)" }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto overflow-x-hidden bg-ink px-5 pb-8 pt-24 sm:hidden"
          >
            <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
            <div
              className="pointer-events-none absolute -right-32 top-20 size-80 rounded-full bg-lime/15 blur-[100px]"
              aria-hidden
            />
            <ul className="relative flex flex-col">
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.05, ease }}
                  className="border-b border-line"
                >
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span
                      className={`text-5xl font-medium tracking-[-0.04em] ${
                        active === l.id ? "font-serif font-normal italic text-lime" : "text-paper"
                      }`}
                    >
                      {l.label}
                    </span>
                    <span className="font-mono text-xs text-fog">{String(i + 1).padStart(2, "0")}</span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="relative mt-auto space-y-5 pt-10"
            >
              <a href={`mailto:${profile.email}`} className="block text-lg text-paper">
                {profile.email}
              </a>
              <div className="flex flex-wrap gap-2">
                {profile.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="rounded-full border border-line px-4 py-2 text-sm text-fog"
                  >
                    {s.label}
                  </a>
                ))}
                <a href={profile.cv} download className="rounded-full bg-paper px-4 py-2 text-sm text-ink">
                  CV ↓
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
