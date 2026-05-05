const colorTokens = [
  { name: "Background", hex: "#FDF2F8", bg: "bg-background", text: "text-foreground" },
  { name: "Foreground", hex: "#831843", bg: "bg-foreground", text: "text-background" },
  { name: "Primary", hex: "#EC4899", bg: "bg-primary", text: "text-primary-foreground" },
  { name: "Secondary", hex: "#F472B6", bg: "bg-secondary", text: "text-secondary-foreground" },
  { name: "Accent", hex: "#0891B2", bg: "bg-accent", text: "text-accent-foreground" },
  { name: "Muted", hex: "#F1EEF5", bg: "bg-muted", text: "text-muted-foreground" },
  { name: "Card", hex: "#FFFFFF", bg: "bg-card", text: "text-card-foreground" },
  { name: "Destructive", hex: "#DC2626", bg: "bg-destructive", text: "text-white" },
];

const brutalBtn =
  "cursor-pointer font-heading font-bold uppercase tracking-wide border-4 border-[var(--ink)] px-6 py-3 shadow-[6px_6px_0_0_var(--ink)] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_var(--ink)] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink)]";

export default function PreviewPage() {
  return (
    <main className="p-8 sm:p-16 max-w-6xl mx-auto space-y-20">
      <header>
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-2">
          design system / token preview
        </p>
        <h1 className="font-heading text-5xl sm:text-7xl font-bold uppercase">
          Nae Hamao
        </h1>
        <p className="mt-4 text-lg max-w-2xl">
          Phase 2 token check. Every swatch on this page is a Tailwind utility
          backed by a CSS variable in{" "}
          <code className="font-mono bg-muted px-1.5 py-0.5">app/globals.css</code>.
          Source of truth:{" "}
          <code className="font-mono bg-muted px-1.5 py-0.5">
            design-system/nae-hamao-portfolio/MASTER.md
          </code>
          .
        </p>
      </header>

      <section>
        <h2 className="font-heading text-3xl font-bold uppercase mb-6">
          Colors
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {colorTokens.map((c, i) => (
            <div
              key={c.name}
              className={`${c.bg} ${c.text} border-4 border-[var(--ink)] p-6 shadow-[6px_6px_0_0_var(--ink)]`}
              style={{ transform: `rotate(${i % 2 === 0 ? -1.5 : 1.5}deg)` }}
            >
              <div className="font-heading text-xl font-bold">{c.name}</div>
              <div className="font-mono text-sm mt-2">{c.hex}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-heading text-3xl font-bold uppercase mb-6">
          Type Scale
        </h2>
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-6">
          headings: archivo · body: space grotesk
        </p>
        <div className="space-y-4">
          <h1 className="font-heading text-7xl font-bold uppercase leading-none">
            H1 Display
          </h1>
          <h2 className="font-heading text-5xl font-bold uppercase">
            H2 Section
          </h2>
          <h3 className="font-heading text-3xl font-semibold">H3 Subsection</h3>
          <p className="text-lg">
            Body large — hero subhead size. The quick brown fox jumps over the
            lazy dog. 0123456789.
          </p>
          <p>
            Body default — Space Grotesk renders cleanly at small sizes. Long
            paragraphs read well on the cream background; deep-wine foreground
            keeps contrast above 4.5:1.
          </p>
          <p className="text-sm text-muted-foreground">
            Caption / muted — for timestamps, metadata, footnotes.
          </p>
        </div>
      </section>

      <section>
        <h2 className="font-heading text-3xl font-bold uppercase mb-6">
          Buttons
        </h2>
        <div className="flex flex-wrap gap-6 items-start">
          <button
            type="button"
            className={`${brutalBtn} bg-primary text-primary-foreground`}
          >
            Primary CTA
          </button>
          <button
            type="button"
            className={`${brutalBtn} bg-accent text-accent-foreground`}
          >
            Accent CTA
          </button>
          <button
            type="button"
            className={`${brutalBtn} bg-card text-foreground`}
          >
            Secondary
          </button>
          <button
            type="button"
            className={`${brutalBtn} bg-secondary text-secondary-foreground`}
          >
            Soft Pink
          </button>
        </div>
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mt-4">
          hover: mechanical press (translate + shadow shrink) · active:
          fully pressed
        </p>
      </section>

      <section>
        <h2 className="font-heading text-3xl font-bold uppercase mb-6">
          Cards
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            {
              tag: "Project / 01",
              title: "Internal Tooling Rewrite",
              body: "Cut a manual workflow from hours to minutes — Python automation + Azure SQL.",
            },
            {
              tag: "Project / 02",
              title: "API Integration Layer",
              body: "Bridged third-party services into a single internal Flask API.",
            },
            {
              tag: "Project / 03",
              title: "Data Pipeline",
              body: "Scheduled jobs + structured logging on Azure for the support team.",
            },
          ].map((card, i) => (
            <article
              key={card.title}
              className="bg-card text-card-foreground border-4 border-[var(--ink)] p-6 shadow-[8px_8px_0_0_var(--ink)]"
              style={{ transform: `rotate(${i % 2 === 0 ? -1.5 : 1.5}deg)` }}
            >
              <div className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
                {card.tag}
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3 uppercase">
                {card.title}
              </h3>
              <p className="text-sm">{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-heading text-3xl font-bold uppercase mb-6">
          Acceptance check
        </h2>
        <ul className="space-y-2 text-sm font-mono">
          <li>[x] Light mode only — no dark variant offered</li>
          <li>[x] Body text: deep-wine on cream, contrast well above 4.5:1</li>
          <li>[x] cursor-pointer on every interactive element</li>
          <li>[x] Hover transitions ≈150ms (mechanical-press effect)</li>
          <li>[x] prefers-reduced-motion override set in globals.css base layer</li>
          <li>[x] Tokens map: bg-*, text-*, border-* utilities all driven by var(--*)</li>
        </ul>
      </section>
    </main>
  );
}
