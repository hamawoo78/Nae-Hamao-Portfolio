"use client";

type Stage = {
  range: string;
  title: string;
  org: string;
  location: string;
  outcomes: string[];
  bg: string;
  text: string;
  rotate: string;
};

const stages: Stage[] = [
  {
    range: "Apr 2024 — Aug 2025",
    title: "Internal Software Developer",
    org: "Dental Professionals",
    location: "Bellevue, WA",
    outcomes: [
      "Built Python services that turned manual report runs into scheduled jobs.",
      "Wired API integrations across the internal stack so teams stopped re-implementing the same auth flow.",
      "Modeled data on Azure SQL the analysts could actually query.",
    ],
    bg: "bg-primary",
    text: "text-primary-foreground",
    rotate: "-rotate-1",
  },
  {
    range: "2022 — 2024",
    title: "Software Development AAS-T",
    org: "Bellevue College",
    location: "Bellevue, WA",
    outcomes: [
      "Career-changer move into software, two years of formal CS + dev coursework.",
      "Capstone work in Python, Django, and SQL.",
    ],
    bg: "bg-accent",
    text: "text-accent-foreground",
    rotate: "rotate-1",
  },
  {
    range: "Apr 2017 — Jul 2019",
    title: "Event Organizer",
    org: "Shibataya Liquor Store",
    location: "Nakano, Tokyo",
    outcomes: [
      "Ran customer-facing events end-to-end — logistics, vendor coordination, on-the-day operations.",
      "Cross-cultural service work that shows up later as a calmer hand on user-facing tooling.",
    ],
    bg: "bg-secondary",
    text: "text-secondary-foreground",
    rotate: "-rotate-1",
  },
  {
    range: "2013 — 2017",
    title: "B.S. Bio-Science (Fermentation Science)",
    org: "Tokyo University of Agriculture",
    location: "Tokyo, Japan",
    outcomes: [
      "Original training: lab work, experimental design, careful documentation.",
      "The discipline that makes broken pipelines easier to debug.",
    ],
    bg: "bg-card",
    text: "text-foreground",
    rotate: "rotate-1",
  },
];

export default function TimelinePreview() {
  return (
    <main className="p-8 sm:p-16 max-w-5xl mx-auto space-y-14">
      <header>
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-2">
          phase 3 / experience
        </p>
        <h1 className="font-heading text-5xl sm:text-7xl font-bold uppercase">
          Path
        </h1>
        <p className="mt-4 text-lg max-w-2xl">
          Reverse-chronological. Outcomes over titles. The Tokyo →
          fermentation-lab → liquor-store → Bellevue College → developer arc
          is the differentiator, not a footnote.
        </p>
      </header>

      <ol className="relative pl-8 sm:pl-14 border-l-4 border-[var(--ink)] space-y-12">
        {stages.map((s, i) => (
          <li key={i} className="relative">
            {/* Marker dot */}
            <span
              aria-hidden
              className="absolute -left-[42px] sm:-left-[66px] top-3 size-6 sm:size-7 bg-[var(--ink)] border-4 border-[var(--ink)]"
              style={{ transform: "rotate(45deg)" }}
            />

            <div className="font-mono text-xs sm:text-sm uppercase tracking-widest text-foreground/70 mb-3">
              {s.range}
            </div>

            <article
              className={`${s.bg} ${s.text} ${s.rotate} border-4 border-[var(--ink)] shadow-[8px_8px_0_0_var(--ink)] p-6 sm:p-8`}
            >
              <h3 className="font-heading text-2xl sm:text-3xl font-bold uppercase leading-tight">
                {s.title}
              </h3>
              <div className="font-mono text-xs uppercase tracking-widest opacity-80 mt-1 mb-4">
                {s.org} — {s.location}
              </div>
              <ul className="space-y-2 text-sm sm:text-base leading-relaxed">
                {s.outcomes.map((o, j) => (
                  <li key={j} className="flex gap-3">
                    <span aria-hidden className="font-heading font-bold">
                      —
                    </span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>

      <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 max-w-2xl">
        [ todo: replace placeholder outcome lines with real numbers and
        company-specific scope before phase 4 ]
      </p>
    </main>
  );
}
