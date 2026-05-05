"use client";

import CursorRepel, {
  RepelElement,
} from "@/components/fancy/image/cursor-repel";

const COLS = 7;
const ROWS = 6;
const COUNT = COLS * ROWS; // 42 blocks

const colors = [
  "bg-primary",
  "bg-primary",
  "bg-secondary",
  "bg-secondary",
  "bg-accent",
  "bg-accent",
  "bg-card",
  "bg-card",
  "bg-muted",
  "bg-foreground",
];

const sizes = [
  "w-10 h-10",
  "w-12 h-12",
  "w-14 h-14",
  "w-16 h-16",
  "w-20 h-20",
  "w-24 h-24",
  "w-12 h-20",
  "w-20 h-12",
  "w-14 h-24",
  "w-24 h-14",
  "w-16 h-28",
  "w-28 h-16",
];

// mulberry32: integer-only PRNG. Math.imul + bitwise ops are bit-identical
// across all JS engines, so server-render and client-hydration produce the
// same numbers (Math.sin is NOT — that's the hydration mismatch trap).
function mulberry32(seed: number) {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) | 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function prand(i: number, salt: number) {
  return mulberry32(i * 73856093 + salt * 19349663)();
}

// Round to 2 decimals so the % strings can't drift between server/client.
const r = (n: number) => Math.round(n * 100) / 100;

const blocks = Array.from({ length: COUNT }, (_, i) => {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const cellW = 100 / COLS;
  const cellH = 100 / ROWS;
  const cx = (col + 0.5) * cellW;
  const cy = (row + 0.5) * cellH;
  const ox = (prand(i, 1) - 0.5) * cellW * 0.7;
  const oy = (prand(i, 2) - 0.5) * cellH * 0.7;
  return {
    left: `${r(cx + ox)}%`,
    top: `${r(cy + oy)}%`,
    size: sizes[Math.floor(prand(i, 3) * sizes.length)],
    bg: colors[Math.floor(prand(i, 4) * colors.length)],
    rotDeg: Math.round((prand(i, 5) - 0.5) * 24), // -12..+12
    strength: r(0.6 + prand(i, 6) * 1.2), // 0.6..1.8
  };
});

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
          <RepelElement
            key={i}
            strength={b.strength}
            style={{ top: b.top, left: b.left }}
          >
            <div
              className={`${b.size} ${b.bg} border-4 border-[var(--ink)] shadow-[6px_6px_0_0_var(--ink)]`}
              style={{ transform: `rotate(${b.rotDeg}deg)` }}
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
