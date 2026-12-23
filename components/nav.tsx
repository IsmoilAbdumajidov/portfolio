"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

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

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        aria-label="Primary"
        className={`flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-colors duration-500 ${
          scrolled ? "border-line bg-ink-2/80" : "border-transparent bg-transparent"
        }`}
      >
        <a
          href="#top"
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
        <a
          href="#contact"
          className="ml-1 rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink transition hover:bg-lime sm:hidden"
        >
          Let&apos;s talk
        </a>
      </nav>
    </motion.header>
  );
}
