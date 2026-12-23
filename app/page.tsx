import { Nav } from "@/components/nav";
import { Clock } from "@/components/clock";
import { Reveal, SplitWords } from "@/components/reveal";
import { ProjectVisual } from "@/components/project-visual";
import { experience, marquee, profile, projects, skills, stats } from "@/lib/data";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="mb-10 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-fog md:mb-14">
      <span className="text-lime">{index}</span>
      <span className="h-px w-10 bg-line" />
      <span>{children}</span>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-10 pt-28 md:px-10">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[620px] rounded-full bg-lime/15 blur-[140px]"
        aria-hidden
      />

      <Reveal y={12} className="relative flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.18em] text-fog">
        <span className="flex items-center gap-3">
          <span className="size-2 animate-pulse-dot rounded-full bg-lime" />
          Open to new opportunities
        </span>
        <span className="hidden sm:inline">{profile.location}</span>
        <span>
          Local time <Clock />
        </span>
      </Reveal>

      <div className="relative mt-auto">
        <p className="mb-6 max-w-md text-lg text-fog md:text-xl">
          <SplitWords text="Hi, I'm Ismoil —" delay={0.3} className="text-paper" />
          <SplitWords text="a software engineer building fast, reliable products for the web." delay={0.5} />
        </p>
        <h1 className="text-[17vw] font-semibold leading-[0.82] tracking-[-0.06em] md:text-[13.5vw]">
          <SplitWords text="Ismoil" delay={0.15} />
          <br />
          <SplitWords text="Abdumajidov" delay={0.3} className="font-serif font-normal italic tracking-[-0.04em] text-lime" />
        </h1>
      </div>

      <Reveal delay={0.9} y={16} className="relative mt-10 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-sm leading-relaxed text-fog md:text-base">
          Full-stack · React, Next.js, Vue.js, TypeScript & Laravel. Full-Stack Developer at{" "}
          <span className="text-paper">DGSTAY & 2ROOMZ</span>, building a hotel guest-service platform.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-ink transition hover:bg-paper"
          >
            View my work
            <Arrow className="size-4 transition-transform group-hover:rotate-45" />
          </a>
          <a
            href={profile.cv}
            download
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm transition hover:border-paper"
          >
            Download CV
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="relative overflow-hidden border-y border-line bg-ink-2 py-6" aria-hidden>
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {items.map((m, i) => (
          <span key={i} className="flex items-center gap-12 text-3xl font-medium tracking-tight md:text-5xl">
            <span className={i % 2 ? "font-serif italic text-fog" : ""}>{m}</span>
            <span className="text-lime">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="px-5 py-24 md:px-10 md:py-32">
      <SectionLabel index="01">About</SectionLabel>
      <Reveal>
        <h2 className="max-w-5xl text-4xl font-medium leading-[1.08] tracking-[-0.035em] md:text-6xl lg:text-7xl">
          I turn complex business logic into{" "}
          <span className="font-serif font-normal italic text-lime">calm, fast</span> interfaces people
          actually enjoy using.
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-12">
        <Reveal className="rounded-3xl border border-line bg-ink-2 p-8 md:col-span-8 md:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fog">Summary</p>
          <p className="mt-6 text-lg leading-relaxed text-paper/90 md:text-2xl md:leading-relaxed">
            {profile.summary} I led the migration of a production hotel platform from Vue.js to React, built its
            GA4 analytics, and shipped a hotel TV app for Android TV and Samsung Tizen.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col justify-between rounded-3xl bg-lime p-8 text-ink md:col-span-4 md:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-70">Currently</p>
          <div className="mt-10">
            <p className="font-serif text-4xl italic leading-none">DGSTAY</p>
            <p className="mt-3 text-sm leading-relaxed opacity-80">
              Full-Stack Developer — hotel guest-service platform for Europe & Russia.
            </p>
          </div>
        </Reveal>

        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={0.05 * i}
            className="group rounded-3xl border border-line bg-ink-2 p-8 transition-colors hover:border-lime/40 md:col-span-6 lg:col-span-3"
          >
            <p className="text-6xl font-semibold tracking-[-0.05em] transition-colors group-hover:text-lime md:text-7xl">
              {s.value}
            </p>
            <p className="mt-4 text-sm text-fog">{s.label}</p>
          </Reveal>
        ))}

        <Reveal className="rounded-3xl border border-line bg-ink-2 p-8 md:col-span-6 md:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fog">Education</p>
          <p className="mt-6 text-2xl font-medium tracking-tight">BS in Software Engineering</p>
          <p className="mt-2 text-fog">Namangan Engineering-Construction Institute · 2020 — 2024</p>
        </Reveal>
        <Reveal delay={0.1} className="rounded-3xl border border-line bg-ink-2 p-8 md:col-span-6 md:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fog">Languages</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-line px-4 py-2">Uzbek — Native</span>
            <span className="rounded-full border border-line px-4 py-2">English — B1/B2</span>
          </div>
          <p className="mt-6 text-sm text-fog">Based in {profile.location}, working remotely with teams worldwide.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="px-5 py-24 md:px-10 md:py-32">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel index="02">Selected work</SectionLabel>
          <Reveal>
            <h2 className="text-5xl font-medium tracking-[-0.045em] md:text-8xl">
              Products <span className="font-serif font-normal italic text-fog">I&apos;ve built</span>
            </h2>
          </Reveal>
        </div>
        <p className="max-w-sm text-fog">
          Admin platforms, real-time systems and consumer products — used in production every day.
        </p>
      </div>

      <div className="mt-16 space-y-6 md:mt-24">
        {projects.map((p, i) => {
          const Wrapper = p.url ? "a" : "div";
          return (
            <Reveal key={p.title}>
              <Wrapper
                {...(p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group grid overflow-hidden rounded-[2rem] border border-line bg-ink-2 transition-colors duration-500 hover:border-white/20 lg:grid-cols-2"
              >
                <div className={`flex flex-col justify-between gap-10 p-8 md:p-12 ${i % 2 ? "lg:order-2" : ""}`}>
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-fog">
                      <span>
                        {String(i + 1).padStart(2, "0")} / {p.kind}
                      </span>
                      {p.url && (
                        <span className="grid size-11 place-items-center rounded-full border border-line text-paper transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-lime group-hover:text-ink">
                          <Arrow className="size-4" />
                        </span>
                      )}
                    </div>
                    <h3 className="mt-8 text-4xl font-medium tracking-[-0.04em] md:text-6xl">{p.title}</h3>
                    <p className="mt-5 max-w-lg leading-relaxed text-fog md:text-lg">{p.description}</p>
                    <ul className="mt-8 space-y-3">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3 text-sm text-paper/85 md:text-base">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: p.accent }} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {p.stack.map((s) => (
                      <span key={s} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-fog">
                        {s}
                      </span>
                    ))}
                    {p.url && (
                      <span className="ml-auto font-mono text-xs text-fog transition-colors group-hover:text-paper">
                        {p.url.replace("https://", "")}
                      </span>
                    )}
                  </div>
                </div>
                <div className={`relative flex items-center overflow-hidden bg-ink-3/60 p-8 md:p-14 ${i % 2 ? "lg:order-1" : ""}`}>
                  <div className="w-full">
                    <ProjectVisual project={p} />
                  </div>
                </div>
              </Wrapper>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="border-t border-line px-5 py-24 md:px-10 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel index="03">Experience</SectionLabel>
          <Reveal>
            <h2 className="text-5xl font-medium tracking-[-0.045em] md:text-7xl">
              Where I&apos;ve <span className="font-serif font-normal italic text-lime">worked</span>
            </h2>
            <a
              href={profile.cv}
              download
              className="group mt-10 inline-flex items-center gap-2 border-b border-line pb-1 text-sm text-fog transition hover:border-lime hover:text-paper"
            >
              Full résumé (PDF)
              <Arrow className="size-4 transition-transform group-hover:rotate-45" />
            </a>
          </Reveal>
        </div>

        <ol className="border-t border-line">
          {experience.map((job, i) => (
            <Reveal key={job.company + job.period} delay={i * 0.05}>
              <li className="group grid gap-6 border-b border-line py-10 md:grid-cols-[180px_1fr] md:py-12">
                <div className="font-mono text-xs uppercase tracking-[0.15em] text-fog">
                  <p className={i === 0 ? "text-lime" : ""}>{job.period}</p>
                  <p className="mt-2">{job.place}</p>
                </div>
                <div>
                  <h3 className="text-2xl font-medium tracking-tight md:text-3xl">
                    {job.role}
                    <span className="font-serif font-normal italic text-fog"> at </span>
                    {job.company}
                  </h3>
                  <ul className="mt-6 space-y-3">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3 leading-relaxed text-fog">
                        <span className="mt-[0.7em] h-px w-4 shrink-0 bg-fog/50 transition-all group-hover:w-6 group-hover:bg-lime" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {job.stack.map((s) => (
                      <span key={s} className="rounded-full bg-white/[0.04] px-3 py-1 font-mono text-xs text-paper/70">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="border-t border-line px-5 py-24 md:px-10 md:py-32">
      <SectionLabel index="04">Toolkit</SectionLabel>
      <Reveal>
        <h2 className="max-w-4xl text-5xl font-medium tracking-[-0.045em] md:text-7xl">
          The stack I <span className="font-serif font-normal italic text-lime">ship</span> with
        </h2>
      </Reveal>
      <div className="mt-16 grid gap-4 md:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.08} className="rounded-3xl border border-line bg-ink-2 p-8 md:p-10">
            <div className="flex items-baseline justify-between">
              <h3 className="text-xl font-medium">{g.group}</h3>
              <span className="font-mono text-xs text-fog">{String(g.items.length).padStart(2, "0")}</span>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="cursor-default rounded-full border border-line px-4 py-2 text-sm text-paper/85 transition hover:border-lime hover:bg-lime hover:text-ink"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line px-5 pb-10 pt-24 md:px-10 md:pt-32">
      <div
        className="pointer-events-none absolute -bottom-60 left-1/2 size-[800px] -translate-x-1/2 rounded-full bg-lime/10 blur-[160px]"
        aria-hidden
      />
      <div className="relative">
        <SectionLabel index="05">Contact</SectionLabel>
        <Reveal>
          <h2 className="text-[13vw] font-semibold leading-[0.88] tracking-[-0.06em] md:text-[10vw]">
            Let&apos;s build
            <br />
            <span className="font-serif font-normal italic text-lime">something</span>{" "}
            <span className="text-outline">great.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-4 text-2xl font-medium tracking-tight md:text-5xl"
          >
            <span className="border-b-2 border-line pb-1 transition-colors group-hover:border-lime">{profile.email}</span>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 group-hover:rotate-45 md:size-16">
              <Arrow className="size-5 md:size-6" />
            </span>
          </a>
          <div className="flex flex-col gap-2 text-fog md:items-end">
            <a href={profile.phoneHref} className="transition hover:text-paper">
              {profile.phone}
            </a>
            <div className="flex gap-5">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="transition hover:text-lime"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <footer className="mt-28 flex flex-col gap-3 border-t border-line pt-6 font-mono text-xs uppercase tracking-[0.15em] text-fog sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>
            Namangan, UZ · <Clock />
          </span>
          <a href="#top" className="transition hover:text-lime">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
