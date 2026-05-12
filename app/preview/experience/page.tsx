"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
} from "motion/react";

// Calm palette — same as /preview/calm + /preview/3d-gallery
const calmPalette: CSSProperties = {
  ["--background" as string]: "#FAF4EA",
  ["--foreground" as string]: "#3A2A20",
  ["--ink" as string]: "#3A2A20",
  ["--card" as string]: "#FFFFFF",
  ["--card-foreground" as string]: "#3A2A20",
  ["--primary" as string]: "#E58A85",
  ["--primary-foreground" as string]: "#FFFFFF",
  ["--secondary" as string]: "#B5C8A0",
  ["--secondary-foreground" as string]: "#3A2A20",
  ["--accent" as string]: "#B5C8A0",
  ["--accent-foreground" as string]: "#3A2A20",
  ["--muted" as string]: "#F1EAD9",
  ["--muted-foreground" as string]: "#6B5848",
  ["--border" as string]: "#3A2A20",
};

type Stage = {
  range: string;
  year: string;
  title: string;
  org: string;
  location: string;
  outcomes: string[];
};

const stages: Stage[] = [
  {
    range: "Feb 2026 — present",
    year: "2026",
    title: "Technical Recruiter (System Specialist)",
    org: "Toyota Tsusho Systems US",
    location: "Plano, TX (Remote)",
    outcomes: [
      "Bilingual EN / JP point of contact for external vendors. Keeps engineering specs aligned across global teams.",
      "Built a Python utility that extracts contract terms out of SOWs, turning unstructured documents into a structured view for leadership.",
      "Modeled raw exports into Excel reports with lookups and pivots to track system health and pipeline metrics.",
      "Run initial technical screens for IT Management, Support, and Data Governance roles. Dev background helps actually verify the claims.",
    ],
  },
  {
    range: "Apr 2024 — Aug 2025",
    year: "2024",
    title: "Database Developer (Intern)",
    org: "Dental Professionals",
    location: "Bellevue, WA",
    outcomes: [
      "Wrote Python on Azure to retrieve and integrate hourly data via REST APIs. Reverse-engineered upstream workflows where vendors had no API.",
      "Built interactive web reports on top of the integration layer in HTML / CSS / jQuery.",
      "Optimized database queries and restructured tables for performance and scalability.",
    ],
  },
  {
    range: "Aug 2023 — Jun 2024",
    year: "2023",
    title: "Event Organizer",
    org: "Bellevue College Student Engagement Office",
    location: "Bellevue, WA",
    outcomes: [
      "Organized, marketed, and ran campus events with Student Life to bring students back into campus life after the pandemic.",
      "Worked across departments and clubs to put on cultural and social events end-to-end.",
      "Public-facing service work for a diverse student body — the kind of thing that builds patience for support tickets later.",
    ],
  },
  {
    range: "Sep 2022 — Jun 2024",
    year: "2022",
    title: "Software Development\nAAS-T",
    org: "Bellevue College",
    location: "Bellevue, WA",
    outcomes: [
      "Career-changer move into software, two years of formal CS + dev coursework.",
      "Capstone work in Python, Django, and SQL.",
    ],
  },
  {
    range: "Apr 2017 — Jul 2019",
    year: "2017",
    title: "Event Organizer",
    org: "Shibataya Liquor Store",
    location: "Nakano, Tokyo",
    outcomes: [
      "Supported a nationwide hospitality competition for restaurant and bar servers — handled advertising, participant recruitment, and inquiries from restaurants across Japan.",
      "Coordinated all competition rounds (1–3 plus Finals): scheduling, announcements, deadline reminders, meeting notes.",
      "Managed warehouse inventory and event materials so every round ran clean.",
    ],
  },
  {
    range: "Apr 2013 — Mar 2017",
    year: "2013",
    title: "B.S. Bio-Science (Fermentation Science)",
    org: "Tokyo University of Agriculture",
    location: "Tokyo, Japan",
    outcomes: [
      "Original training: lab work, experimental design, careful documentation.",
      "The discipline that makes broken pipelines easier to debug.",
    ],
  },
];

/**
 * Returns 3 sibling elements (title block, year, detail) into the surrounding
 * grid. Using Fragment is critical — wrapping in a <div> would cram all three
 * into a single grid cell instead of spanning the three columns.
 */
function StageRow({ stage }: { stage: Stage }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4, once: false });

  return (
    <>
      {/* COLUMN 1 — role title block */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ amount: 0.3, once: false }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <h3 className="whitespace-pre-line font-heading text-2xl font-bold leading-tight sm:text-3xl">
          {stage.title}
        </h3>
        <div className="mt-2 font-mono text-xs uppercase tracking-widest text-foreground/70">
          {stage.org}
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-foreground/60">
          {stage.location}
        </div>
        <div className="mt-3 font-mono text-xs uppercase tracking-widest text-foreground/60">
          {stage.range}
        </div>
      </motion.div>

      {/* COLUMN 2 — year, large display */}
      <motion.div
        animate={{
          color: inView ? "#E58A85" : "var(--foreground)",
          opacity: inView ? 1 : 0.5,
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="font-heading text-4xl font-bold leading-none sm:text-5xl lg:text-6xl"
      >
        {stage.year}
      </motion.div>

      {/* COLUMN 3 — detail (outcomes only), with the diamond marker on the line */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ amount: 0.3, once: false }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
          delay: 0.15,
        }}
        className="relative"
      >
        {/* 3D marker — diamond cube that pops forward in Z when active,
            spins on hover. Wrapping div carries the 45° base rotation so
            motion's transforms compose cleanly on top. */}
        <div
          className="pointer-events-auto absolute top-2 hidden size-4 lg:block"
          style={{
            left: "-28px",
            perspective: "600px",
            transformStyle: "preserve-3d",
          }}
        >
          <motion.div
            aria-hidden
            initial={false}
            animate={{
              scale: inView ? 1.6 : 1,
              backgroundColor: inView ? "#E58A85" : "#3A2A20",
              rotateY: inView ? 360 : 0,
              z: inView ? 24 : 0,
              boxShadow: inView
                ? "0 6px 14px rgba(229,138,133,0.45), 0 12px 28px rgba(229,138,133,0.25)"
                : "0 0 0 rgba(0,0,0,0)",
            }}
            whileHover={{
              rotateY: 720,
              scale: 1.9,
            }}
            transition={{
              rotateY: { duration: 1.3, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
              backgroundColor: { duration: 0.4 },
              z: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
              boxShadow: { duration: 0.4 },
            }}
            className="size-full border-2"
            style={{
              borderColor: "var(--ink)",
              transformStyle: "preserve-3d",
              transformOrigin: "center",
              rotate: "45deg",
            }}
          />
        </div>
        <ul className="space-y-2.5 text-sm leading-relaxed sm:text-base">
          {stage.outcomes.map((o, j) => (
            <li key={j} className="flex gap-3">
              <span aria-hidden className="font-heading font-bold text-primary">
                —
              </span>
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </>
  );
}

export default function ExperiencePreview() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Filled-line height tracks scroll progress through the timeline.
  // Offset is biased EARLIER so the leading edge stays roughly at the user's
  // eye line (~40% down viewport) instead of trailing below the center.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 90%", "end 60%"],
  });

  // `ready` animates 0 → 1 on mount, gating the line's visible height so the
  // line grows in from 0 on refresh instead of snapping to whatever position
  // matches the current scroll. After mount, ready = 1 and the line tracks
  // scroll normally.
  const ready = useMotionValue(0);
  useEffect(() => {
    const controls = animate(ready, 1, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.3,
    });
    return () => controls.stop();
  }, [ready]);

  const lineHeight = useTransform(
    () => `${scrollYProgress.get() * ready.get() * 100}%`
  );

  return (
    <div
      style={calmPalette}
      className="min-h-screen bg-background text-foreground"
    >
      {/* Section title — top banner */}
      <section className="px-6 pt-24 pb-12 sm:px-16 lg:px-32 lg:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-foreground/60">
            experience / 2013 — present
          </p>
          <h2 className="font-heading text-5xl font-bold leading-[0.95] sm:text-7xl lg:text-8xl">
            Career & Experience
          </h2>
          <p className="mt-6 max-w-2xl text-base text-foreground/80 sm:text-lg">
            Tokyo → fermentation lab → Tokyo hospitality → Bellevue College →
            developer → recruiter. The arc that makes me different from a
            CS-only hire.
          </p>
        </div>
      </section>

      {/* Timeline rows */}
      <section
        ref={sectionRef}
        className="relative px-6 pb-24 sm:px-16 lg:px-32 lg:pb-32"
      >
        <div className="mx-auto max-w-7xl">
          <div
            className="relative grid grid-cols-1 gap-y-8 sm:gap-y-10 lg:grid-cols-[minmax(0,1fr)_170px_minmax(0,1.5fr)] lg:gap-x-10 lg:gap-y-20"
            style={{ perspective: "1200px" }}
          >
            {/* Static background line — also grows in on mount */}
            <motion.div
              aria-hidden
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                duration: 1.4,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.3,
              }}
              className="absolute top-0 bottom-0 hidden w-[3px] origin-top bg-foreground/10 lg:block"
              style={{
                left: "calc((100% - 250px) * 0.4 + 229px)",
                borderRadius: "2px",
              }}
            />
            {/* Animated filled line — gradient + glow gives 3D depth */}
            <motion.div
              aria-hidden
              style={{
                height: lineHeight,
                left: "calc((100% - 250px) * 0.4 + 229px)",
                background:
                  "linear-gradient(to right, rgba(229,138,133,0.5), rgba(229,138,133,1) 50%, rgba(229,138,133,0.5))",
                boxShadow:
                  "0 0 10px rgba(229,138,133,0.5), 0 0 20px rgba(229,138,133,0.3)",
                borderRadius: "2px",
              }}
              className="absolute top-0 hidden w-[3px] origin-top lg:block"
            >
              {/* Leading-edge glow at the bottom of the fill */}
              <div
                aria-hidden
                className="absolute -bottom-2 left-1/2 size-4 -translate-x-1/2 rounded-full bg-primary"
                style={{
                  filter: "blur(6px)",
                  opacity: 0.7,
                }}
              />
            </motion.div>

            {/* 18 items (6 stages × 3 cells each), flat into the grid */}
            {stages.map((s, i) => (
              <Fragment key={i}>
                <StageRow stage={s} />
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Preview footer */}
      <section className="px-6 pb-24 sm:px-16">
        <div
          className="mx-auto max-w-3xl border-t pt-6"
          style={{ borderColor: "var(--ink)" }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-foreground/60">
            preview / experience — the live homepage is unchanged.
          </p>
        </div>
      </section>
    </div>
  );
}
