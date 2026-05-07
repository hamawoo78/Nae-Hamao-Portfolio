type Project = {
  tag: string;
  title: string;
  body: string;
  stack: string[];
  bg: string;
  text: string;
  rotate: string;
  github?: string;
};

const projects: Project[] = [
  {
    tag: "Featured / 01",
    title: "Hourly Data Integration & Reporting",
    body: "Replaced an hour-a-day manual reporting routine with a Python service on Azure. Pulled hourly data from external systems — some via vendor APIs, others via authenticated HTTP requests when no API existed — surfaced it through HTML / CSS / jQuery dashboards, and restructured tables so queries actually scaled. Saved roughly an hour of manual work, every day.",
    stack: ["Python", "Azure SQL", "REST APIs", "jQuery"],
    bg: "bg-primary",
    text: "text-primary-foreground",
    rotate: "-rotate-1",
  },
  {
    tag: "Project / 02",
    title: "Contract Extraction Utility",
    body: "Python tool that parses Statements of Work as PDFs and pulls out contract terms and durations automatically. Turns the fragmented documents vendor management was tracking by hand into a structured dataset leadership can actually look at.",
    stack: ["Python", "PDF parsing", "Data extraction"],
    bg: "bg-accent",
    text: "text-accent-foreground",
    rotate: "rotate-1",
  },
  {
    tag: "Project / 03",
    title: "Interview Tracker",
    body: "Personal Django app for keeping job-search activity in one place — companies, interview stages, prep notes. Wired up the OpenAI API to parse confirmation emails into prefilled records and give feedback on interview notes for next-round prep. Built to solve my own problem during an active job search.",
    stack: ["Django", "OpenAI", "Python", "SQL"],
    bg: "bg-secondary",
    text: "text-secondary-foreground",
    rotate: "-rotate-1",
    github: "https://github.com/hamawoo78/interview-tracker",
  },
  {
    tag: "Project / 04",
    title: "Django on EC2",
    body: "Deployed a Django web app on AWS EC2 with Apache and mod_wsgi for an AWS technical test. Configured virtual hosts, static file serving, and environment variables for a production-like setup; learned Linux server config along the way.",
    stack: ["Django", "AWS EC2", "Apache", "mod_wsgi", "Linux"],
    bg: "bg-card",
    text: "text-foreground",
    rotate: "rotate-1",
  },
];

export default function ProjectsList() {
  return (
    <section className="px-6 sm:px-16 max-w-6xl mx-auto py-20 space-y-14">
      <header>
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-2">
          all work / 01–04
        </p>
        <h1 className="font-heading text-6xl sm:text-9xl font-bold uppercase leading-none">
          Projects
        </h1>
        <p className="mt-6 text-lg max-w-2xl">
          A working list of things I&apos;ve shipped — internal tooling at
          work, plus personal projects I built to solve my own problems.
          Most of the work code is private; titles and outcomes are what I
          can share publicly.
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
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-mono text-xs uppercase tracking-widest border-b-2 border-current pb-0.5 hover:opacity-70 transition-opacity"
                >
                  GitHub →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
