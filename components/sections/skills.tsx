"use client";

import Gravity, { MatterBody } from "@/components/fancy/physics/gravity";

const skills = [
  { label: "Python", x: "10%", y: "5%", angle: -8 },
  { label: "Django", x: "30%", y: "5%", angle: 4 },
  { label: "Flask", x: "55%", y: "5%", angle: -3 },
  { label: "SQL", x: "80%", y: "5%", angle: 6 },
  { label: "Azure", x: "15%", y: "20%", angle: -2 },
  { label: "REST APIs", x: "45%", y: "20%", angle: 8 },
  { label: "Automation", x: "70%", y: "20%", angle: -6 },
  { label: "Pandas", x: "35%", y: "35%", angle: 2 },
];

const swatches = [
  "bg-primary text-primary-foreground",
  "bg-accent text-accent-foreground",
  "bg-secondary text-secondary-foreground",
  "bg-card text-foreground",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="px-6 sm:px-16 max-w-6xl mx-auto py-24 space-y-10"
    >
      <header>
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-2">
          stack / drag the pills
        </p>
        <h2 className="font-heading text-5xl sm:text-7xl font-bold uppercase">
          Skills
        </h2>
        <p className="mt-4 text-lg max-w-2xl">
          Drag them. Drop them. Throw them around. The whole pile lives here so
          you can poke at it instead of skimming a logo grid.
        </p>
      </header>

      <div
        className="bg-muted border-4 border-[var(--ink)] shadow-[8px_8px_0_0_var(--ink)] relative h-[600px] w-full overflow-hidden"
        style={{ touchAction: "none" }}
      >
        <Gravity gravity={{ x: 0, y: 0.7 }} className="absolute inset-0">
          {skills.map((s, i) => (
            <MatterBody
              key={s.label}
              x={s.x}
              y={s.y}
              angle={s.angle}
              matterBodyOptions={{ friction: 0.3, restitution: 0.4 }}
            >
              <div
                className={`${swatches[i % swatches.length]} border-4 border-[var(--ink)] shadow-[4px_4px_0_0_var(--ink)] font-heading font-bold uppercase tracking-wide px-5 py-2.5 select-none`}
              >
                {s.label}
              </div>
            </MatterBody>
          ))}
        </Gravity>
      </div>
    </section>
  );
}
