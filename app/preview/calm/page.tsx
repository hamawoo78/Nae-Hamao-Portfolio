"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { motion, useSpring } from "motion/react";
import { Mail, ArrowDown } from "lucide-react";

// Cursor-repel hook — element pushes AWAY from the cursor when it gets within `radius`.
function useRepel<T extends HTMLElement>(
  strength: number,
  radius = 220,
  maxPush = 90
) {
  const ref = useRef<T>(null);
  const x = useSpring(0, { stiffness: 220, damping: 22 });
  const y = useSpring(0, { stiffness: 220, damping: 22 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = cx - e.clientX;
      const dy = cy - e.clientY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 0 && dist < radius) {
        const t = (radius - dist) / radius;
        const ease = t * t;
        x.set((dx / dist) * ease * maxPush * strength);
        y.set((dy / dist) * ease * maxPush * strength);
      } else {
        x.set(0);
        y.set(0);
      }
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [strength, radius, maxPush, x, y]);

  return { ref, x, y };
}

// A decorative dot inside the big circle that repels from the cursor.
const RepelDot = ({
  strength,
  size,
  color,
  offsetX,
  offsetY,
  delay,
}: {
  strength: number;
  size: number;
  color: string;
  offsetX: number;
  offsetY: number;
  delay: number;
}) => {
  const { ref, x, y } = useRepel<HTMLDivElement>(strength);
  return (
    <motion.div
      ref={ref}
      aria-hidden
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      style={{
        x,
        y,
        top: `calc(50% + ${offsetY}px - ${size / 2}px)`,
        left: `calc(50% + ${offsetX}px - ${size / 2}px)`,
        width: size,
        height: size,
      }}
      className={`pointer-events-none absolute rounded-full ${color}`}
    />
  );
};

// Brand icons aren't in lucide-react anymore; inline minimal SVGs.
const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 .3a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.64.25 2.86.12 3.16.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .3" />
  </svg>
);

const ResumeIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="16" y2="17" />
  </svg>
);

// CSS-var overrides scoped to this page only — does NOT affect the live homepage.
// Pulled from Nae's portrait: warm cream bg, brown text, coral circle, sage secondary.
const calmPalette: CSSProperties = {
  ["--background" as string]: "#FAF4EA",
  ["--foreground" as string]: "#3A2A20",
  ["--ink" as string]: "#3A2A20",
  ["--card" as string]: "#FFFFFF",
  ["--card-foreground" as string]: "#3A2A20",
  ["--primary" as string]: "#E58A85",
  ["--primary-foreground" as string]: "#FFFFFF",
  ["--secondary" as string]: "#B5C8A0",
  ["--secondary-foreground" as string]: "#3A2A20",
  ["--accent" as string]: "#B5C8A0",
  ["--accent-foreground" as string]: "#3A2A20",
  ["--muted" as string]: "#F1EAD9",
  ["--muted-foreground" as string]: "#6B5848",
  ["--border" as string]: "#3A2A20",
};

const navLinks = [
  { label: "PROJECTS", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "SKILLS", href: "#skills" },
  { label: "CONTACT", href: "#contact" },
];

const socialPills = [
  { icon: GithubIcon, href: "https://github.com/hamawoo78" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/nae-hamao/" },
  { icon: ResumeIcon, href: "/resume.pdf" },
];

// One softened-brutalist card to demonstrate how the rest of the site would feel
// once we dial down: 2px borders (was 4px), 4px shadow (was 8px), gentler rotation.
const SoftCard = ({
  tag,
  title,
  body,
  stack,
}: {
  tag: string;
  title: string;
  body: string;
  stack: string[];
}) => (
  <article
    className="bg-card border-2 p-6 sm:p-8 flex flex-col justify-between"
    style={{
      borderColor: "var(--ink)",
      boxShadow: "4px 4px 0 0 var(--ink)",
      transform: "rotate(-0.5deg)",
    }}
  >
    <div>
      <div className="font-mono text-xs uppercase tracking-widest text-foreground/60">
        {tag}
      </div>
      <h3 className="font-heading text-2xl sm:text-3xl font-bold mt-3 leading-tight">
        {title}
      </h3>
      <p className="mt-4 text-sm sm:text-base leading-relaxed text-foreground/80">
        {body}
      </p>
    </div>
    <ul className="flex flex-wrap gap-2 mt-6">
      {stack.map((s) => (
        <li
          key={s}
          className="font-mono text-[10px] uppercase tracking-widest border-2 px-2 py-0.5"
          style={{ borderColor: "var(--ink)" }}
        >
          {s}
        </li>
      ))}
    </ul>
  </article>
);

export default function CalmPreview() {
  // Portrait gets the same cursor-repel behavior.
  const portrait = useRepel<HTMLImageElement>(1.0, 280, 80);

  return (
    <div style={calmPalette} className="bg-background text-foreground">
      {/* Single combined hero — portrait + circle as visual anchor, centered intro stacked below */}
      <div className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden bg-background p-8 font-sans md:p-12">
        {/* Top nav */}
        <header className="z-30 flex w-full max-w-7xl items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xl font-bold tracking-wider"
          >
            nae hamao.
          </motion.div>
          <div className="hidden items-center space-x-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium tracking-widest text-foreground/60 transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col space-y-1.5 md:hidden"
            aria-label="Open menu"
          >
            <span className="block h-0.5 w-6 bg-foreground"></span>
            <span className="block h-0.5 w-6 bg-foreground"></span>
            <span className="block h-0.5 w-5 bg-foreground"></span>
          </motion.button>
        </header>

        {/* Centered stack: portrait + circle, then heading + summary + CTAs + socials */}
        <div className="relative flex flex-grow flex-col items-center justify-center text-center">
          {/* Coral circle + 5 decorative dots, clipped to the circle so dots can't escape */}
          <motion.div
            aria-hidden
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="pointer-events-none absolute top-1/4 left-1/2 z-0 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full md:h-[640px] md:w-[640px]"
          >
            <div className="absolute inset-0 rounded-full bg-primary/80" />
            <RepelDot
              strength={1.2}
              size={48}
              color="bg-secondary"
              offsetX={-130}
              offsetY={-110}
              delay={0.5}
            />
            <RepelDot
              strength={1.0}
              size={72}
              color="bg-foreground/25"
              offsetX={140}
              offsetY={-90}
              delay={0.6}
            />
            <RepelDot
              strength={1.3}
              size={36}
              color="bg-secondary"
              offsetX={-140}
              offsetY={90}
              delay={0.7}
            />
            <RepelDot
              strength={1.1}
              size={56}
              color="bg-primary/60"
              offsetX={130}
              offsetY={130}
              delay={0.8}
            />
            <RepelDot
              strength={1.4}
              size={28}
              color="bg-foreground/35"
              offsetX={30}
              offsetY={-170}
              delay={0.9}
            />
          </motion.div>

          {/* Portrait — single motion.img with the ref directly on it.
              Opacity-only entrance so it doesn't fight the repel spring. */}
          <motion.img
            ref={portrait.ref}
            src="/nae.png"
            alt="Nae Hamao"
            style={{
              x: portrait.x,
              y: portrait.y,
              scale: 1.25,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="relative z-10 h-auto w-52 object-cover md:w-72"
          />

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="font-heading relative z-10 mt-12 text-5xl font-bold text-foreground md:text-7xl"
          >
            Software Developer
          </motion.h1>

          {/* Summary */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="relative z-10 mx-auto mt-6 mb-8 max-w-3xl text-lg text-muted-foreground md:text-xl"
          >
            Python, APIs, and Azure SQL — with the discipline of a fermentation
            lab and the calm of bilingual hospitality work. Most useful on
            internal tools and automation.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="relative z-10 mb-10 flex flex-wrap justify-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Mail className="h-4 w-4" />
              Get in Touch
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md border-2 px-6 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
              style={{ borderColor: "var(--ink)" }}
            >
              View Projects
              <ArrowDown className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Social pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="relative z-10 flex justify-center gap-4"
          >
            {socialPills.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <social.icon className="h-5 w-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Footer location */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          className="z-30 mt-8 text-sm font-medium text-foreground/80"
        >
          Bellevue, WA
        </motion.div>
      </div>

      {/* Below-the-fold preview: how a softened brutalist card would look */}
      <section className="px-6 sm:px-16 max-w-6xl mx-auto py-24 space-y-10">
        <header>
          <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-2">
            preview / softened brutalism
          </p>
          <h2 className="font-heading text-4xl sm:text-6xl font-bold uppercase">
            Same cards, calmer
          </h2>
          <p className="mt-4 text-base text-foreground/80 max-w-2xl">
            This is what the project, timeline, and contact sections would
            look like after dialing the brutalism down: 2px borders instead
            of 4px, 4px shadow offset instead of 8px, gentler rotations.
            Same vocabulary, lower volume.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <SoftCard
            tag="Featured / 01"
            title="Hourly Data Integration & Reporting"
            body="Replaced an hour-a-day manual reporting routine with a Python service on Azure. Pulled hourly data from external systems and surfaced it through dashboards. Saved roughly an hour of manual work, every day."
            stack={["Python", "Azure SQL", "REST APIs"]}
          />
          <SoftCard
            tag="Project / 03"
            title="Interview Tracker"
            body="Personal Django app for keeping job-search activity in one place. OpenAI parses confirmation emails into prefilled records. Built to solve my own problem during an active job search."
            stack={["Django", "OpenAI", "Python"]}
          />
        </div>

        <div className="border-t pt-6" style={{ borderColor: "var(--ink)" }}>
          <p className="font-mono text-xs uppercase tracking-widest text-foreground/60">
            this is a preview — the live homepage at <code>/</code> is unchanged
          </p>
        </div>
      </section>
    </div>
  );
}
