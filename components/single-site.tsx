"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { ventures, contact, personal, monogram } from "@/lib/data";
import { Counter } from "@/components/counter";
import { ContactForm } from "@/components/contact-form";
import { SkillsGrid } from "@/components/skills-grid";
import { Badge, Card } from "@/components/ui/card";
import { LocaleSwitch } from "@/components/locale-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  MailIcon,
  PhoneIcon,
  SendIcon,
  InstagramIcon,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/* ---------- Motion helpers ---------- */

const EASE = [0.22, 1, 0.36, 1] as const;

/** Magnetic wrapper: the element leans toward the pointer, springs back. */
function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        setOffset({
          x: (e.clientX - (r.left + r.width / 2)) * 0.25,
          y: (e.clientY - (r.top + r.height / 2)) * 0.25,
        });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

/** Accent dot that follows the pointer (desktop, motion-permitting only). */
function CursorDot() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || reduce) return;
    setEnabled(true);
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduce]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-[70] size-2.5 rounded-full bg-accent mix-blend-difference"
      animate={{ x: pos.x - 5, y: pos.y - 5 }}
      transition={{ type: "spring", stiffness: 500, damping: 32 }}
    />
  );
}

/* ---------- Shared bits ---------- */

const tabKeys = ["home", "about", "experience", "projects", "contact"] as const;
type TabKey = (typeof tabKeys)[number];

function Cta({
  onClick,
  children,
  primary,
}: {
  onClick: () => void;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <Magnetic>
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "inline-flex h-12 select-none items-center justify-center gap-2 rounded-lg px-7 text-base font-semibold",
          "transition-[background-color,border-color,color,opacity] duration-200",
          "active:scale-[0.98]",
          primary
            ? "bg-accent text-accent-foreground shadow-card hover:opacity-90"
            : "border border-border bg-card text-foreground hover:border-accent hover:text-accent"
        )}
      >
        {children}
      </button>
    </Magnetic>
  );
}

/** Mask-reveal word-by-word display headline (Persian: split by words only). */
function DisplayWords({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  if (reduce) return <h1 className={className}>{text}</h1>;
  return (
    <h1 className={cn("flex flex-wrap gap-x-[0.28em]", className)} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em]">
          <motion.span
            className="inline-block"
            initial={{ y: "115%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ delay: 0.12 + i * 0.09, duration: 0.65, ease: EASE }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

/* ---------- Panels ---------- */

function HomePanel({ go }: { go: (tab: TabKey) => void }) {
  const { locale, t } = useI18n();
  return (
    <div className="mx-auto grid h-full max-w-6xl items-center gap-8 px-5 py-4 lg:grid-cols-[1fr_auto]">
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute -inset-x-24 -inset-y-32 -z-10">
          <div className="aurora-blob aurora-blob-1 !absolute" />
          <div className="aurora-blob aurora-blob-2 !absolute" />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.5, ease: EASE }}
          className="text-sm font-medium text-accent"
        >
          {t.hero.kicker}
        </motion.p>

        <DisplayWords
          text={t.hero.name}
          className="mt-3 text-[clamp(2.4rem,7vw,4.6rem)] font-black leading-[1.15] tracking-tight"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5, ease: EASE }}
        >
          <Badge tone="gold" className="mt-3">
            <span dir="ltr">{t.hero.degrees}</span>
          </Badge>
          <p className="mt-4 max-w-xl text-base font-light leading-8 text-muted-foreground sm:text-lg">
            {t.hero.positioning}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5, ease: EASE }}
          className="mt-6 flex flex-wrap items-center gap-3"
        >
          <Cta onClick={() => go("contact")} primary>
            <MailIcon width={18} height={18} />
            {t.hero.ctaContact}
          </Cta>
          <Cta onClick={() => go("projects")}>{t.nav.projects}</Cta>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-4 text-xs text-muted-foreground/70"
        >
          {t.hero.trust}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.7, ease: EASE }}
        aria-hidden="true"
        className="mx-auto flex size-24 items-center justify-center rounded-3xl border border-border bg-card shadow-lift sm:size-40"
      >
        <span
          dir="ltr"
          className="bg-gradient-to-br from-accent to-blue-500 bg-clip-text text-5xl font-black text-transparent sm:text-6xl"
        >
          {monogram.initials[locale]}
        </span>
      </motion.div>
    </div>
  );
}

function AboutPanel() {
  const { locale, t } = useI18n();
  return (
    <div className="mx-auto h-full max-w-4xl px-5 py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <p className="text-sm font-medium text-accent">{t.aboutTeaser.title}</p>
        <h2 className="mt-2 text-2xl font-black leading-snug tracking-tight sm:text-3xl">
          {t.aboutTeaser.lead}
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge tone="neutral">{personal.born[locale]}</Badge>
          <Badge tone="neutral">{personal.based[locale]}</Badge>
          <Badge tone="gold">
            <span dir="ltr">MBA / DBA</span>
          </Badge>
        </div>
        <div className="mt-5 space-y-4 text-sm font-light leading-8 text-muted-foreground sm:text-base sm:leading-8 lg:columns-2 lg:gap-10">
          <p>{t.aboutTeaser.body1}</p>
          <p>{t.aboutTeaser.body2}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.55, ease: EASE }}
        className="mt-7 grid gap-4 md:grid-cols-3"
      >
        {t.values.items.map((item) => (
          <Card key={item.title} className="p-5 hover:-translate-y-1 hover:border-accent/40 transition">
            <h3 className="text-sm font-extrabold text-accent">{item.title}</h3>
            <p className="mt-2 text-xs font-light leading-6 text-muted-foreground">
              {item.desc}
            </p>
          </Card>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.55, ease: EASE }}
        className="mt-7"
      >
        <h3 className="mb-4 text-lg font-extrabold">{t.skills.title}</h3>
        <SkillsGrid />
      </motion.div>
    </div>
  );
}

function ExperiencePanel() {
  const { locale, t } = useI18n();
  const list = [...ventures].sort((a, b) => a.startYear - b.startYear);
  const [selected, setSelected] = useState(0);
  const v = list[selected];

  return (
    <div className="grid h-full grid-cols-1 gap-4 px-5 py-4 mx-auto max-w-6xl lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-6">
      {/* Horizontal chips on mobile, vertical list on desktop */}
      <div className="min-h-0 min-w-0">
        <p className="mb-3 hidden text-xs font-semibold text-muted-foreground lg:block">
          {t.experience.subtitle}
        </p>
        <div className="flex w-full min-w-0 gap-2 overflow-x-auto pb-2 no-scrollbar lg:flex-col lg:overflow-visible">
          {list.map((item, i) => (
            <button
              key={item.slug}
              onClick={() => setSelected(i)}
              aria-current={i === selected ? "true" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-start text-sm transition-colors lg:w-full",
                i === selected
                  ? "border-accent/50 bg-accent-soft font-bold text-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-accent/40 hover:text-foreground"
              )}
            >
              <span className="whitespace-nowrap font-semibold">{item.name}</span>
              <span dir="ltr" className="whitespace-nowrap text-[11px] opacity-70">
                {item.years[locale]}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={v.slug}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="min-h-0 min-w-0"
        >
          <Card className="flex h-full flex-col p-6">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-xl font-black">{v.name}</h3>
              {v.domain ? (
                <span dir="ltr" className="text-sm font-medium text-muted-foreground">
                  {v.domain}
                </span>
              ) : null}
              <Badge tone="gold" className="ms-auto">
                <span dir="ltr">{v.years[locale]}</span>
              </Badge>
            </div>
            <p className="mt-2 text-sm font-semibold text-accent">{v.metrics[locale]}</p>
            <p className="mt-3 text-sm font-light leading-7 text-muted-foreground">
              {v.desc[locale]}
            </p>
            <p className="mt-4 border-t border-border pt-4 text-sm font-light leading-8 text-muted-foreground">
              {v.story[locale]}
            </p>
            <Badge tone={v.role === "founder" ? "gold" : "accent"} className="mt-4 w-fit">
              {v.roleLabel[locale]}
            </Badge>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ProjectsPanel() {
  const { locale, t } = useI18n();
  const list = [...ventures].sort((a, b) => a.startYear - b.startYear);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const open = list.find((v) => v.slug === openSlug) ?? null;

  return (
    <div className="mx-auto h-full max-w-6xl px-5 py-4">
      <p className="mb-3 text-xs font-semibold text-muted-foreground">
        {t.projects.subtitle}
      </p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((v, i) => (
          <motion.button
            key={v.slug}
            type="button"
            onClick={() => setOpenSlug(v.slug)}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.04, 0.3), duration: 0.45, ease: EASE }}
            className="rounded-2xl border border-border bg-card p-4 text-start shadow-card transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
          >
            <div className="flex items-baseline gap-2">
              <span className="font-extrabold">{v.name}</span>
              <Badge tone="neutral" className="ms-auto">
                <span dir="ltr">{v.years[locale]}</span>
              </Badge>
            </div>
            <p className="mt-1.5 text-xs font-semibold text-accent">{v.metrics[locale]}</p>
            <p className="mt-1.5 line-clamp-2 text-xs font-light text-muted-foreground">
              {v.desc[locale]}
            </p>
            {v.domain ? (
              <p dir="ltr" className="mt-2 text-[11px] font-medium text-muted-foreground/70">
                {v.domain}
              </p>
            ) : null}
          </motion.button>
        ))}
      </div>

      {/* Detail overlay — same stage, no scroll of the page */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setOpenSlug(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-lift panel-scroll"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-xl font-black">{open.name}</h3>
                <Badge tone="gold" className="ms-auto">
                  <span dir="ltr">{open.years[locale]}</span>
                </Badge>
              </div>
              <p className="mt-2 text-sm font-semibold text-accent">{open.metrics[locale]}</p>
              <p className="mt-3 text-sm font-light leading-7 text-foreground/90">
                {open.desc[locale]}
              </p>
              <p className="mt-4 border-t border-border pt-4 text-sm font-light leading-8 text-muted-foreground">
                {open.story[locale]}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <Badge tone={open.role === "founder" ? "gold" : "accent"}>
                  {open.roleLabel[locale]}
                </Badge>
                {open.domain ? (
                  <span dir="ltr" className="text-xs font-medium text-muted-foreground">
                    {open.domain}
                  </span>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setOpenSlug(null)}
                className="mt-5 w-full rounded-lg border border-border py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                {t.projects.detailsClose}
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function ContactPanel() {
  return (
    <div className="mx-auto h-full max-w-4xl px-5 py-4">
      <ContactForm />
    </div>
  );
}

/* ---------- Shell ---------- */

export function SingleSite() {
  const { locale, t } = useI18n();
  const [tab, setTab] = useState<TabKey>("home");
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Reset the stage's internal scroll whenever the panel changes.
  useEffect(() => {
    stageRef.current?.scrollTo({ top: 0 });
  }, [tab]);

  const labels: Record<TabKey, string> = {
    home: t.nav.home,
    about: t.nav.about,
    experience: t.nav.experience,
    projects: t.nav.projects,
    contact: t.nav.contact,
  };

  return (
    <div className="flex h-full flex-col">
      <CursorDot />

      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
          <button
            type="button"
            onClick={() => setTab("home")}
            className="whitespace-nowrap text-lg font-extrabold tracking-tight"
          >
            {t.hero.name.split(" ")[0]}{" "}
            <span className="text-accent">{t.hero.name.split(" ").slice(1).join(" ")}</span>
          </button>

          <nav aria-label={t.a11y.mainNav} className="hidden items-center gap-1 md:flex">
            {tabKeys.map((key) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                aria-current={tab === key ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm transition-colors",
                  tab === key
                    ? "bg-muted font-bold text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {labels[key]}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Magnetic>
              <LocaleSwitch />
            </Magnetic>
            <Magnetic>
              <ThemeToggle />
            </Magnetic>
            <div className="max-sm:hidden">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => setTab("contact")}
                  className="inline-flex h-11 select-none items-center rounded-lg bg-accent px-5 text-sm font-semibold text-accent-foreground shadow-card transition-opacity hover:opacity-90 active:scale-[0.98]"
                >
                  {t.nav.contact}
                </button>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Mobile chips row */}
        <nav
          aria-label={t.a11y.mainNav}
          className="flex items-center gap-1 overflow-x-auto px-5 pb-2 no-scrollbar md:hidden"
        >
          {tabKeys.map((key) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              aria-current={tab === key ? "page" : undefined}
              className={cn(
                "whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-colors",
                tab === key
                  ? "bg-muted font-bold text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {labels[key]}
            </button>
          ))}
        </nav>
      </header>

      {/* Main stage — the only region that may scroll internally, never the page */}
      <main id="content" className="relative min-h-0 flex-1">
        <div ref={stageRef} className="panel-scroll absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: reduce ? 0 : 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -18 }}
              transition={{ duration: 0.38, ease: EASE }}
              className="min-h-full"
            >
              {tab === "home" ? <HomePanel go={setTab} /> : null}
              {tab === "about" ? <AboutPanel /> : null}
              {tab === "experience" ? <ExperiencePanel /> : null}
              {tab === "projects" ? <ProjectsPanel /> : null}
              {tab === "contact" ? <ContactPanel /> : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Persistent Bento rail: key numbers + endless product marquee */}
      <footer className="shrink-0 border-t border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center gap-5 px-5 pt-2">
          {t.facts.items.map((item) => (
            <div key={item.label} className="flex items-baseline gap-1.5 whitespace-nowrap">
              <Counter
                value={item.value}
                suffix={item.suffix}
                className="text-lg font-black text-accent sm:text-xl"
              />
              <span className="hidden truncate text-[11px] text-muted-foreground lg:inline">
                {item.label}
              </span>
            </div>
          ))}
          <div className="ms-auto hidden items-center gap-4 text-[11px] text-muted-foreground/70 md:flex">
            <a href={contact.phoneHref} className="hover:text-accent">
              <span dir="ltr">{contact.phoneDisplay[locale]}</span>
            </a>
            <a
              href={contact.telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              <SendIcon width={12} height={12} className="inline" />{" "}
              <span dir="ltr">{`@${contact.telegramHandle}`}</span>
            </a>
            <a
              href={contact.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              <InstagramIcon width={12} height={12} className="inline" />{" "}
              <span dir="ltr">{`@${contact.instagramHandle}`}</span>
            </a>
          </div>
        </div>
        <div className="overflow-hidden pb-2 pt-1" dir="ltr">
          <div className="marquee-track gap-3">
            {[...ventures, ...ventures].map((v, i) => (
              <span
                key={`${v.slug}-${i}`}
                dir="ltr"
                className="flex items-baseline gap-2 whitespace-nowrap rounded-lg border border-border bg-card px-3.5 py-1 text-xs"
              >
                <span className="font-bold">{v.name}</span>
                {v.domain ? (
                  <span className="text-[10px] text-muted-foreground">{v.domain}</span>
                ) : null}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
