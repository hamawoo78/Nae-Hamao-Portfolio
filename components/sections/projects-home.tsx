import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Project = {
  tag: string;
  title: string;
  body: string;
  stack: string[];
  bg: string;
  text: string;
  rotate: string;
  span?: string;
};

const featured: Project[] = [
  {
    tag: "Featured / 01",
    title: "Internal Tooling Rewrite",
    body: "Replaced a hand-run report process with a Python service that pulled from Azure SQL and emitted dashboards on a schedule. The team stopped doing it on Mondays.",
    stack: ["Python", "Azure SQL", "Automation", "REST"],
    bg: "bg-primary",
    text: "text-primary-foreground",
    rotate: "-rotate-1",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    tag: "Project / 02",
    title: "API Integration Layer",
    body: "Bridged two third-party services through a single internal Flask endpoint so downstream consumers stopped re-implementing the same auth dance.",
    stack: ["Flask", "REST", "Python"],
    bg: "bg-accent",
    text: "text-accent-foreground",
    rotate: "rotate-1",
  },
  {
    tag: "Project / 03",
    title: "Scheduled Data Pipeline",
    body: "Cron-style ingestion on Azure with structured logging the support team could actually search through.",
    stack: ["Azure", "Python", "SQL"],
    bg: "bg-card",
    text: "text-foreground",
    rotate: "-rotate-1",
  },
];

export default function ProjectsHome() {
  return (
    <section
      id="projects"
      className="px-6 sm:px-16 max-w-7xl mx-auto py-24 space-y-12"
    >
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-2">
            selected work / 01–03
          </p>
          <h2 className="font-heading text-5xl sm:text-7xl font-bold uppercase leading-none">
            Projects
          </h2>
        </div>
        <Link
          href="/projects"
          className="self-start sm:self-end font-mono text-sm uppercase tracking-widest border-b-2 border-current pb-1 hover:text-primary transition-colors"
        >
          View all →
        </Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 md:auto-rows-[20rem] gap-6 sm:gap-10">
        {featured.map((p) => (
          <article
            key={p.title}
            className={`${p.bg} ${p.text} ${p.rotate} ${p.span ?? ""} border-4 border-[var(--ink)] shadow-[8px_8px_0_0_var(--ink)] p-6 sm:p-8 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-1`}
          >
            <div>
              <div className="font-mono text-xs sm:text-sm uppercase tracking-widest opacity-80">
                {p.tag}
              </div>
              <h3 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold uppercase mt-3 leading-tight">
                {p.title}
              </h3>
              <p className="mt-4 sm:mt-6 text-sm sm:text-base leading-relaxed">
                {p.body}
              </p>
            </div>
            <div className="flex items-end justify-between gap-4 mt-6">
              <ul className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li
                    key={s}
                    className="font-mono text-[10px] sm:text-xs uppercase tracking-widest border-2 border-current px-2 py-0.5"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              <ArrowUpRight
                className="size-7 sm:size-9 shrink-0"
                strokeWidth={2.5}
                aria-hidden
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
