import { ArrowUpRight } from "lucide-react";

type Project = {
  tag: string;
  title: string;
  body: string;
  stack: string[];
  bg: string;
  text: string;
  rotate: string;
};

const projects: Project[] = [
  {
    tag: "Featured / 01",
    title: "Internal Tooling Rewrite",
    body: "Replaced a hand-run report process with a Python service that pulled from Azure SQL and emitted dashboards on a schedule. The team stopped doing it on Mondays.",
    stack: ["Python", "Azure SQL", "Automation", "REST"],
    bg: "bg-primary",
    text: "text-primary-foreground",
    rotate: "-rotate-1",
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
    body: "Cron-style ingestion job on Azure with structured logging the support team could actually search through.",
    stack: ["Azure", "Python", "SQL"],
    bg: "bg-secondary",
    text: "text-secondary-foreground",
    rotate: "-rotate-1",
  },
  {
    tag: "Project / 04",
    title: "Forms → DB Sync",
    body: "Web form submissions parsed into typed records and written to the warehouse without manual hand-off.",
    stack: ["Django", "Postgres", "Python"],
    bg: "bg-card",
    text: "text-foreground",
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

export default function ProjectsList() {
  return (
    <section className="px-6 sm:px-16 max-w-6xl mx-auto py-20 space-y-14">
      <header>
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-2">
          all work / 01–06
        </p>
        <h1 className="font-heading text-6xl sm:text-9xl font-bold uppercase leading-none">
          Projects
        </h1>
        <p className="mt-6 text-lg max-w-2xl">
          A working list of things I&apos;ve shipped — internal tooling,
          automation, and integrations. Most are private code; titles and
          outcomes are what I can share publicly.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
        {projects.map((p) => (
          <article
            key={p.title}
            className={`${p.bg} ${p.text} ${p.rotate} border-4 border-[var(--ink)] shadow-[10px_10px_0_0_var(--ink)] p-6 sm:p-10 flex flex-col justify-between min-h-[24rem] transition-transform duration-150 hover:-translate-y-1`}
          >
            <div>
              <div className="font-mono text-xs sm:text-sm uppercase tracking-widest opacity-80">
                {p.tag}
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase mt-3 leading-tight">
                {p.title}
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed">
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
                className="size-8 shrink-0"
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
