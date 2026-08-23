import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { contact, content, type Dict, type Lang } from "./content";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({ num, title, note }: { num: string; title: string; note?: string }) {
  return (
    <Reveal>
      <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-4">
        <h2 className="font-mono text-xs tracking-[0.25em] uppercase">
          <span className="mr-3 text-accent">{num}</span>
          {title}
        </h2>
        {note && <span className="font-mono text-xs text-muted">{note}</span>}
      </div>
    </Reveal>
  );
}

function ThemeToggle({ c }: { c: Dict }) {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  const toggle = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <button
      onClick={toggle}
      aria-label={dark ? c.theme.toLight : c.theme.toDark}
      className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-sm border border-ink/15 p-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted transition-colors hover:border-ink/40 hover:text-ink"
    >
      {dark ? (
        <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  );
}

function LangToggle({ lang, onLang }: { lang: Lang; onLang: (lang: Lang) => void }) {
  const next = lang === "en" ? "id" : "en";
  return (
    <button
      onClick={() => onLang(next)}
      aria-label={content[lang].langAria}
      className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-sm border border-ink/15 p-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted transition-colors hover:border-ink/40 hover:text-ink"
    >
      <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.5 3.9 5.6 3.9 9s-1.4 6.5-3.9 9c-2.5-2.5-3.9-5.6-3.9-9S9.5 5.5 12 3z" />
      </svg>
      <span>{next}</span>
    </button>
  );
}

function Header({ c, lang, onLang }: { c: Dict; lang: Lang; onLang: (lang: Lang) => void }) {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/15 bg-paper/85 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase sm:text-xs sm:tracking-[0.25em]"
        >
          Ardhi Sasongko<span className="text-accent">.</span>
        </a>
        <div className="flex items-center gap-4">
          <nav className="hidden gap-7 md:flex">
            {c.nav.map(([label, href], i) => (
              <a
                key={href}
                href={href}
                className="group flex min-h-[44px] items-center font-mono text-[11px] tracking-[0.15em] uppercase text-muted hover:text-ink"
              >
                <span className="mr-1 text-accent">0{i + 1}</span>
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LangToggle lang={lang} onLang={onLang} />
            <ThemeToggle c={c} />
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero({ c }: { c: Dict }) {
  const reduce = useReducedMotion();
  const [pre, em, post] = c.hero.h1;
  return (
    <section id="top" className="border-b border-ink/15">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex items-baseline justify-between pt-10 pb-6 font-mono text-[11px] tracking-[0.2em] uppercase text-muted"
        >
          <span>{c.hero.role}</span>
          <span className="hidden sm:inline">{c.hero.location}</span>
        </motion.div>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 40 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: EASE }}
          className="font-display text-[clamp(2.9rem,8.5vw,7.5rem)] leading-[0.98] tracking-[-0.02em] font-light"
        >
          {pre}
          <em className="text-accent italic">{em}</em>
          {post}
        </motion.h1>

        <div className="grid gap-10 border-t border-ink/15 py-10 md:grid-cols-12">
          <Reveal delay={0.3} className="md:col-span-7">
            <p className="max-w-xl text-lg leading-relaxed text-muted">{c.hero.about}</p>
          </Reveal>
          <Reveal delay={0.4} className="md:col-span-5 md:text-right">
            <img
              src="/ardhi.jpg"
              alt={c.hero.photoAlt}
              width={112}
              height={112}
              className="mr-1 mb-6 inline-block size-24 rotate-[1.5deg] border border-ink/20 object-cover sm:size-28"
            />
            <a
              href="#karya"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase"
            >
              {c.hero.cta}
              <span aria-hidden>↓</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.45}>
          <dl className="grid grid-cols-2 gap-y-6 border-t border-ink/15 py-8 font-mono text-xs sm:grid-cols-4">
            {c.hero.stats.map(([label, value]) => (
              <div key={label}>
                <dt className="tracking-[0.2em] uppercase text-muted">{label}</dt>
                <dd className="mt-2 flex items-center gap-2 text-sm normal-case">
                  {label === "Status" && (
                    <span className="inline-block size-1.5 rounded-full bg-accent" />
                  )}
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Work({ c }: { c: Dict }) {
  return (
    <section id="karya" className="border-b border-ink/15 scroll-mt-14">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHead num="01" title={c.work.title} note={c.work.note} />
        <ul>
          {c.work.projects.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={i * 0.05}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid grid-cols-12 items-start gap-x-4 gap-y-2 border-b border-ink/15 py-7 transition-colors hover:bg-ink/[0.04]"
                >
                  <span className="col-span-2 font-mono text-xs text-muted sm:col-span-1">
                    0{i + 1}
                  </span>
                  <div className="col-span-10 sm:col-span-5">
                    {p.shot && (
                      <img
                        src={p.shot}
                        alt={c.work.shotAlt(p.name)}
                        width={1280}
                        height={800}
                        loading="lazy"
                        className="mb-4 w-full max-w-sm border border-ink/15 object-cover sm:hidden"
                      />
                    )}
                    <h3 className="font-display text-2xl leading-snug font-normal group-hover:text-accent sm:text-[1.7rem]">
                      {p.name}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{p.desc}</p>
                  </div>
                  <p className="col-span-9 col-start-3 font-mono text-[11px] leading-relaxed tracking-wide text-muted sm:col-span-3 sm:col-start-auto">
                    {p.stack}
                  </p>
                  <div className="col-span-12 flex items-center justify-end font-mono text-[11px] tracking-[0.15em] uppercase sm:col-span-1 sm:justify-start">
                    <span className="flex items-center gap-1.5 text-ink">
                      {p.live ? c.work.live : c.work.repo}
                      <span
                        aria-hidden
                        className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </span>
                  </div>
                  {p.shot && (
                    <div className="hidden sm:col-span-2 sm:block">
                      <img
                        src={p.shot}
                        alt=""
                        width={1280}
                        height={800}
                        loading="lazy"
                        className="aspect-video w-full border border-ink/15 object-cover grayscale-[40%] transition duration-300 group-hover:scale-[1.02] group-hover:grayscale-0"
                      />
                    </div>
                  )}
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Capabilities({ c }: { c: Dict }) {
  const [pre, em, post] = c.skills.lead;
  return (
    <section id="keahlian" className="border-b border-ink/15 scroll-mt-14">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHead num="02" title={c.skills.title} />
        <div className="grid gap-12 pt-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="font-display text-2xl leading-snug font-light sm:text-3xl">
              {pre}
              <em className="text-accent italic">{em}</em>
              {post}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{c.skills.sub}</p>
          </Reveal>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 md:col-span-7">
            {c.skills.capabilities.map((cap, i) => (
              <Reveal key={cap.title} delay={i * 0.08}>
                <h3 className="border-b border-ink/15 pb-2 font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
                  {cap.title}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {cap.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Approach({ c }: { c: Dict }) {
  return (
    <section id="pendekatan" className="border-b border-ink/15 bg-band text-bandfg scroll-mt-14">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Reveal>
          <div className="flex items-baseline justify-between gap-4 border-b border-bandfg/20 pb-4">
            <h2 className="font-mono text-xs tracking-[0.25em] uppercase text-bandfg">
              <span className="mr-3 text-accent">03</span>
              {c.approach.title}
            </h2>
            <span className="font-mono text-xs text-bandfg/60">{c.approach.note}</span>
          </div>
        </Reveal>
        <ol className="mt-4">
          {c.approach.principles.map((pr, i) => (
            <li key={pr.title}>
              <Reveal delay={i * 0.05}>
                <div className="grid gap-4 border-b border-bandfg/15 py-10 md:grid-cols-12">
                  <span className="font-mono text-xs text-accent md:col-span-2">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-2xl leading-snug font-light sm:text-3xl md:col-span-5">
                    {pr.title}
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-bandfg/70 md:col-span-5">
                    {pr.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact({ c }: { c: Dict }) {
  const [pre, em, post] = c.contact.h1;
  const links = [
    ["Email", `mailto:${contact.email}`, contact.email],
    ["GitHub", contact.github, "@ardhisasongko"],
    ["WhatsApp", `https://wa.me/${contact.whatsapp.replace(/^0/, "62")}`, "+62 812-9892-4977"],
    ["LinkedIn", contact.linkedin, "in/ardhisasongko"],
  ];
  return (
    <section id="kontak" className="scroll-mt-14">
      <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
        <SectionHead num="04" title={c.contact.title} />
        <Reveal>
          <p className="pt-16 font-display text-[clamp(2.5rem,7vw,6rem)] leading-[1.02] font-light tracking-[-0.01em]">
            {pre}
            <em className="text-accent italic">{em}</em>
            {post}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{c.contact.body}</p>
        </Reveal>
        <Reveal delay={0.25}>
          <ul className="mt-14 grid gap-px overflow-hidden border border-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {links.map(([label, href, display]) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex h-full flex-col justify-between gap-6 p-5 transition-colors hover:bg-ink hover:text-paper"
                >
                  <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted group-hover:text-paper/70">
                    {label} ↗
                  </span>
                  <span className="text-sm break-all">{display}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.35}>
          <a
            href="/cv.pdf"
            download
            className="group mt-8 inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase hover:text-accent"
          >
            {c.contact.cv}
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5">↧</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ c }: { c: Dict }) {
  return (
    <footer className="border-t border-ink/15">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 font-mono text-[11px] tracking-[0.15em] uppercase text-muted sm:px-8">
        <span>© 2026 Ardhi Sasongko</span>
        <span className="hidden md:inline">{c.footer.made}</span>
        <a href="#top" className="hover:text-ink">
          {c.footer.top} ↑
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  // Default English; only a saved choice overrides it.
  const [lang, setLang] = useState<Lang>(() =>
    localStorage.getItem("lang") === "id" ? "id" : "en",
  );
  const c = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = c.metaTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", c.metaDescription);
  }, [lang]);

  const onLang = (next: Lang) => {
    localStorage.setItem("lang", next);
    setLang(next);
  };

  return (
    <>
      <Header c={c} lang={lang} onLang={onLang} />
      <main>
        <Hero c={c} />
        <Work c={c} />
        <Capabilities c={c} />
        <Approach c={c} />
        <Contact c={c} />
      </main>
      <Footer c={c} />
    </>
  );
}
