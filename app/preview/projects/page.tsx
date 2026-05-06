"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";

import { ContainerScroll } from "@/components/ui/container-scroll-animation";

type Project = {
  tag: string;
  title: string;
  body: string;
  stack: string[];
  bg: string;
  text: string;
  rotate: string;
};

const featured: Project = {
  tag: "Featured / 01",
  title: "Internal Tooling Rewrite",
  body: "Replaced a hand-run report process with a Python service that pulled from Azure SQL and emitted dashboards on a schedule. The team stopped doing it on Mondays.",
  stack: ["Python", "Azure SQL", "Automation", "REST"],
  bg: "bg-primary",
  text: "text-primary-foreground",
  rotate: "",
};

const others: Project[] = [
  {
    tag: "Project / 02",
    title: "API Integration Layer",
    body: "Bridged two third-party services through a single internal Flask endpoint so downstream consumers stopped re-implementing the same auth dance.",
    stack: ["Flask", "REST", "Python"],
    bg: "bg-card",
    text: "text-foreground",
    rotate: "rotate-1",
  },
  {
    tag: "Project / 03",
    title: "Scheduled Data Pipeline",
    body: "Cron-style ingestion job on Azure with structured logging the support team could actually search through.",
    stack: ["Azure", "Python", "SQL"],
    bg: "bg-accent",
    text: "text-accent-foreground",
    rotate: "-rotate-1",
  },
  {
    tag: "Project / 04",
    title: "Forms → DB Sync",
    body: "Web form submissions parsed into typed records and written to the warehouse without manual hand-off.",
    stack: ["Django", "Postgres", "Python"],
    bg: "bg-secondary",
    text: "text-secondary-foreground",
    rotate: "rotate-1",
  },
  {
    tag: "Project / 05",
    title: "Pandas Reporting",
    body: "Replaced Excel macros with Pandas notebooks the analysts could actually re-run themselves.",
    stack: ["Pandas", "Python", "Jupyter"],
    bg: "bg-muted",
    text: "text-foreground",
    rotate: "-rotate-1",
  },
  {
    tag: "Project / 06",
    title: "Internal Search",
    body: "Full-text search over years of internal docs nobody could find. Indexed nightly, served from Flask.",
    stack: ["Flask", "Python", "SQL"],
    bg: "bg-foreground",
    text: "text-background",
    rotate: "rotate-1",
  },
];

function ProjectCard({
  p,
  asLink = true,
}: {
  p: Project;
  asLink?: boolean;
}) {
  const inner = (
    <>
      <div>
        <div className="font-mono text-xs sm:text-sm uppercase tracking-widest opacity-80">
          {p.tag}
        </div>
        <h3 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold uppercase mt-3 leading-tight">
          {p.title}
        </h3>
        <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed">
          {p.body}
        </p>
      </div>
      <div className="flex items-end justify-between gap-4 mt-8">
        <ul className="flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li
              key={s}
              className="font-mono text-xs uppercase tracking-widest border-2 border-current px-2 py-0.5"
            >
              {s}
            </li>
          ))}
        </ul>
        <ArrowUpRight
          className="size-8 sm:size-10 shrink-0"
          strokeWidth={2.5}
          aria-hidden
        />
      </div>
    </>
  );

  const className = `shrink-0 w-[80vw] h-[30rem] md:h-[40rem] ${p.bg} ${p.text} ${p.rotate} border-4 border-[var(--ink)] shadow-[12px_12px_0_0_var(--ink)] p-6 sm:p-10 flex flex-col justify-between`;

  if (asLink) {
    return (
      <a
        href="#"
        className={`${className} cursor-pointer transition-transform duration-150 hover:-translate-y-1 no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink)]`}
      >
        {inner}
      </a>
    );
  }

  return <article className={className}>{inner}</article>;
}

function HorizontalProjects({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });

  // 5 cards × 80vw + 4 gaps × 5vw + 10vw left pad = 430vw inner width.
  // Translate-out distance = 430vw - 100vw viewport ≈ 330vw.
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", "-330vw"]);

  return (
    <section ref={ref} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <motion.div
          style={{ x }}
          className="flex gap-[5vw] pl-[10vw] will-change-transform"
        >
          {projects.map((p, i) => (
            <ProjectCard key={i} p={p} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default function ProjectsPreview() {
  return (
    <main className="bg-background">
      <ContainerScroll
        titleComponent={
          <>
            <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-foreground/60 mb-4">
              phase 3 / projects
            </p>
            <h1 className="font-heading text-5xl sm:text-7xl md:text-9xl font-bold uppercase leading-none">
              Selected Work
            </h1>
            <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mt-6">
              scroll ↓
            </p>
          </>
        }
      >
        <div className="h-full w-full bg-primary text-primary-foreground p-6 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs sm:text-sm uppercase tracking-widest opacity-80">
              {featured.tag}
            </div>
            <h2 className="font-heading text-3xl sm:text-6xl font-bold uppercase mt-3 leading-tight">
              {featured.title}
            </h2>
            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed">
              {featured.body}
            </p>
          </div>
          <div className="flex items-end justify-between gap-4 mt-8">
            <ul className="flex flex-wrap gap-2">
              {featured.stack.map((s) => (
                <li
                  key={s}
                  className="font-mono text-xs uppercase tracking-widest border-2 border-current px-2 py-0.5"
                >
                  {s}
                </li>
              ))}
            </ul>
            <ArrowUpRight
              className="size-8 sm:size-10 shrink-0"
              strokeWidth={2.5}
              aria-hidden
            />
          </div>
        </div>
      </ContainerScroll>

      <section className="px-6 sm:px-16 max-w-7xl mx-auto pt-16 pb-8 -mt-32 sm:-mt-48 relative z-10">
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-2">
          more work / 02–06
        </p>
        <h2 className="font-heading text-3xl sm:text-5xl font-bold uppercase">
          Other projects
        </h2>
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mt-2">
          scroll ↓ — panels translate horizontally
        </p>
      </section>

      <HorizontalProjects projects={others} />
    </main>
  );
}
