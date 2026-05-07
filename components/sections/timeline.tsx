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
    range: "Feb 2026 — present",
    title: "Technical Recruiter (System Specialist)",
    org: "Toyota Tsusho Systems US",
    location: "Plano, TX (Remote)",
    outcomes: [
      "Bilingual EN / JP point of contact for external vendors. Keeps engineering specs aligned across global teams.",
      "Built a Python utility that extracts contract terms out of SOWs, turning unstructured documents into a structured view for leadership.",
      "Modeled raw exports into Excel reports with lookups and pivots to track system health and pipeline metrics.",
      "Run initial technical screens for IT Management, Support, and Data Governance roles. Dev background helps actually verify the claims.",
    ],
    bg: "bg-primary",
    text: "text-primary-foreground",
    rotate: "-rotate-1",
  },
  {
    range: "Apr 2024 — Aug 2025",
    title: "Database Developer (Intern)",
    org: "Dental Professionals",
    location: "Bellevue, WA",
    outcomes: [
      "Wrote Python on Azure to retrieve and integrate hourly data via REST APIs. Reverse-engineered upstream workflows where vendors had no API.",
      "Built interactive web reports on top of the integration layer in HTML / CSS / jQuery.",
      "Optimized database queries and restructured tables for performance and scalability.",
    ],
    bg: "bg-accent",
    text: "text-accent-foreground",
    rotate: "rotate-1",
  },
  {
    range: "Aug 2023 — Jun 2024",
    title: "Event Organizer",
    org: "Bellevue College Student Engagement Office",
    location: "Bellevue, WA",
    outcomes: [
      "Organized, marketed, and ran campus events with Student Life to bring students back into campus life after the pandemic.",
      "Worked across departments and clubs to put on cultural and social events end-to-end.",
      "Public-facing service work for a diverse student body — the kind of thing that builds patience for support tickets later.",
    ],
    bg: "bg-secondary",
    text: "text-secondary-foreground",
    rotate: "-rotate-1",
  },
  {
    range: "Sep 2022 — Jun 2024",
    title: "Software Development AAS-T",
    org: "Bellevue College",
    location: "Bellevue, WA",
    outcomes: [
      "Career-changer move into software, two years of formal CS + dev coursework.",
      "Capstone work in Python, Django, and SQL.",
    ],
    bg: "bg-card",
    text: "text-foreground",
    rotate: "rotate-1",
  },
  {
    range: "Apr 2017 — Jul 2019",
    title: "Event Organizer",
    org: "Shibataya Liquor Store",
    location: "Nakano, Tokyo",
    outcomes: [
      "Supported a nationwide hospitality competition for restaurant and bar servers — handled advertising, participant recruitment, and inquiries from restaurants across Japan.",
      "Coordinated all competition rounds (1–3 plus Finals): scheduling, announcements, deadline reminders, meeting notes.",
      "Managed warehouse inventory and event materials so every round ran clean.",
    ],
    bg: "bg-muted",
    text: "text-foreground",
    rotate: "-rotate-1",
  },
  {
    range: "Apr 2013 — Mar 2017",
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

export default function Timeline() {
  return (
    <section
      id="experience"
      className="px-6 sm:px-16 max-w-5xl mx-auto py-24 space-y-14"
    >
      <header>
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-2">
          path / outcomes over titles
        </p>
        <h2 className="font-heading text-5xl sm:text-7xl font-bold uppercase">
          Experience
        </h2>
        <p className="mt-4 text-lg max-w-2xl">
          Reverse-chronological. The Tokyo → fermentation-lab → liquor-store →
          Bellevue College → developer arc is the differentiator, not a
          footnote.
        </p>
      </header>

      <ol className="relative pl-8 sm:pl-14 border-l-4 border-[var(--ink)] space-y-12">
        {stages.map((s, i) => (
          <li key={i} className="relative">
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
    </section>
  );
}
