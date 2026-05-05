"use client";

import CursorRepel, {
  RepelElement,
} from "@/components/fancy/image/cursor-repel";

const blocks = [
  // Row 1 — top
  { pos: "top-[6%] left-[4%]",   strength: 1.0, size: "w-32 h-32",   bg: "bg-primary",    rot: "-rotate-3" },
  { pos: "top-[3%] left-[28%]",  strength: 1.4, size: "w-20 h-14",   bg: "bg-card",       rot: "rotate-2" },
  { pos: "top-[8%] right-[26%]", strength: 0.8, size: "w-44 h-28",   bg: "bg-accent",     rot: "rotate-2" },
  { pos: "top-[5%] right-[5%]",  strength: 1.2, size: "w-24 h-24",   bg: "bg-secondary",  rot: "rotate-6" },

  // Row 2 — upper middle
  { pos: "top-[28%] left-[12%]", strength: 1.1, size: "w-16 h-28",   bg: "bg-foreground", rot: "rotate-4" },
  { pos: "top-[32%] right-[8%]", strength: 1.3, size: "w-28 h-20",   bg: "bg-muted",      rot: "-rotate-2" },
  { pos: "top-[36%] left-[42%]", strength: 1.6, size: "w-12 h-12",   bg: "bg-primary",    rot: "rotate-12" },

  // Row 3 — center band
  { pos: "top-[48%] left-[2%]",  strength: 1.0, size: "w-24 h-16",   bg: "bg-secondary",  rot: "-rotate-6" },
  { pos: "top-[52%] right-[3%]", strength: 0.9, size: "w-32 h-24",   bg: "bg-accent",     rot: "rotate-3" },

  // Row 4 — lower middle
  { pos: "bottom-[24%] left-[18%]",  strength: 0.8, size: "w-36 h-36", bg: "bg-card",       rot: "rotate-1" },
  { pos: "bottom-[28%] right-[22%]", strength: 1.0, size: "w-28 h-40", bg: "bg-foreground", rot: "-rotate-4" },

  // Row 5 — bottom
  { pos: "bottom-[6%] left-[8%]",    strength: 1.3, size: "w-20 h-20", bg: "bg-primary",    rot: "rotate-8" },
  { pos: "bottom-[4%] left-[40%]",   strength: 1.1, size: "w-40 h-20", bg: "bg-muted",      rot: "rotate-1" },
  { pos: "bottom-[8%] right-[10%]",  strength: 1.0, size: "w-28 h-28", bg: "bg-secondary",  rot: "-rotate-6" },
];

export default function HeroPreview() {
  return (
    <main className="relative h-screen w-full overflow-hidden bg-background">
      <CursorRepel
        radius={240}
        maxPush={90}
        easingFactor={0.14}
        className="absolute inset-0"
      >
        {blocks.map((b, i) => (
          <RepelElement key={i} strength={b.strength} className={b.pos}>
            <div
              className={`${b.size} ${b.bg} ${b.rot} border-4 border-[var(--ink)] shadow-[6px_6px_0_0_var(--ink)]`}
            />
          </RepelElement>
        ))}
      </CursorRepel>

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4 pointer-events-none">
        <h1 className="font-heading text-6xl sm:text-9xl font-bold uppercase leading-none">
          Nae Hamao
        </h1>
        <p className="mt-6 text-xl sm:text-2xl font-heading font-semibold uppercase tracking-tight">
          Software developer. Python, APIs, Azure SQL.
        </p>
        <p className="mt-2 text-sm sm:text-base text-foreground/70 max-w-xl">
          Bellevue, WA — by way of Tokyo and a fermentation lab.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center pointer-events-auto">
          <a
            href="#projects"
            className="inline-block cursor-pointer font-heading font-bold uppercase tracking-wide bg-accent text-accent-foreground border-4 border-[var(--ink)] px-8 py-4 shadow-[6px_6px_0_0_var(--ink)] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_var(--ink)] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-block cursor-pointer font-heading font-bold uppercase tracking-wide bg-card text-foreground border-4 border-[var(--ink)] px-8 py-4 shadow-[6px_6px_0_0_var(--ink)] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_var(--ink)] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none"
          >
            Get in touch
          </a>
        </div>
      </div>
    </main>
  );
}
