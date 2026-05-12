"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { X } from "lucide-react";

// Brand icons (lucide dropped these)
const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 .3a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.64.25 2.86.12 3.16.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .3" />
  </svg>
);

// Calm palette — same as /preview/calm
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

type Project = {
  tag: string;
  title: string;
  body: string;
  stack: string[];
  github?: string;
  /** Hex color of the central object in this project's "active" state */
  color: string;
  /** Rotation (degrees) the central object rotates to */
  rotation: number;
};

const projects: Project[] = [
  {
    tag: "Featured / 01",
    title: "Hourly Data Integration & Reporting",
    body: "Replaced an hour-a-day manual reporting routine with a Python service on Azure. Pulled hourly data from external systems — some via vendor APIs, others via authenticated HTTP requests when no API existed — surfaced it through HTML / CSS / jQuery dashboards, and restructured tables so queries actually scaled. Saved roughly an hour of manual work, every day.",
    stack: ["Python", "Azure SQL", "REST APIs", "jQuery"],
    color: "#E58A85", // coral
    rotation: 0,
  },
  {
    tag: "Project / 02",
    title: "Contract Extraction Utility",
    body: "Python tool that parses Statements of Work as PDFs and pulls out contract terms and durations automatically. Turns the fragmented documents vendor management was tracking by hand into a structured dataset leadership can actually look at.",
    stack: ["Python", "PDF parsing", "Data extraction"],
    color: "#B5C8A0", // sage
    rotation: 90,
  },
  {
    tag: "Project / 03",
    title: "Interview Tracker",
    body: "Personal Django app for keeping job-search activity in one place — companies, interview stages, prep notes. Wired up the OpenAI API to parse confirmation emails into prefilled records and give feedback on interview notes for next-round prep. Built to solve my own problem during an active job search.",
    stack: ["Django", "OpenAI", "Python", "SQL"],
    github: "https://github.com/hamawoo78/interview-tracker",
    color: "#D4A574", // warm tan
    rotation: 180,
  },
  {
    tag: "Project / 04",
    title: "Django on EC2",
    body: "Deployed a Django web app on AWS EC2 with Apache and mod_wsgi for an AWS technical test. Configured virtual hosts, static file serving, and environment variables for a production-like setup; learned Linux server config along the way.",
    stack: ["Django", "AWS EC2", "Apache", "mod_wsgi", "Linux"],
    color: "#C8A8B0", // dusty rose
    rotation: 270,
  },
];

export default function ThreeDGalleryPreview() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalIdx, setModalIdx] = useState<number | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  // Map scroll progress through the gallery to an active project index.
  const { scrollYProgress } = useScroll({ target: containerRef });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.max(
      0,
      Math.min(projects.length - 1, Math.floor(v * projects.length))
    );
    setActiveIdx(idx);
  });

  // Esc closes the modal; body scroll locks when modal open.
  useEffect(() => {
    if (modalIdx === null) {
      document.body.style.overflow = "";
      return;
    }
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalIdx(null);
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [modalIdx]);

  const active = projects[activeIdx];

  return (
    <div
      style={calmPalette}
      className="bg-background text-foreground min-h-screen"
    >
      {/* Sticky-anchored 3D gallery */}
      <section
        ref={containerRef}
        className="relative"
        style={{ height: `${projects.length * 100}vh` }}
      >
        {/* Sticky stage — central object stays in viewport while panels scroll past */}
        <div
          className="sticky top-0 flex h-screen w-full items-center justify-start px-6 sm:px-16 lg:pl-32"
          style={{ perspective: "1200px" }}
        >
          <motion.div
            animate={{
              backgroundColor: active.color,
              rotate: active.rotation,
            }}
            transition={{
              backgroundColor: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
              rotate: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
            }}
            className="relative h-[300px] w-[300px] rounded-full shadow-[10px_10px_0_0_var(--ink)] md:h-[500px] md:w-[500px]"
          >
            {/* Flip-on-y project number — gives the 3D feel without three.js */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeIdx}
                  initial={{ rotateY: -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: 90, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="font-heading text-7xl font-bold text-foreground/30 md:text-9xl"
                >
                  {String(activeIdx + 1).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Absolute-positioned panels — each takes one screen of scroll */}
        {projects.map((p, i) => (
          <div
            key={i}
            className="absolute inset-x-0 flex h-screen items-center justify-end px-6 sm:px-16 lg:pr-32"
            style={{ top: `${i * 100}vh` }}
          >
            <motion.button
              type="button"
              onClick={() => setModalIdx(i)}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ amount: 0.4, once: false }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-md cursor-pointer border-2 bg-card p-6 text-left transition-shadow hover:shadow-[6px_6px_0_0_var(--ink)] sm:p-8"
              style={{
                borderColor: "var(--ink)",
                boxShadow: "4px 4px 0 0 var(--ink)",
              }}
            >
              <div className="font-mono text-xs uppercase tracking-widest text-foreground/60">
                {p.tag}
              </div>
              <h3 className="mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl">
                {p.title}
              </h3>
              <p className="mt-4 line-clamp-3 text-sm text-foreground/80 sm:text-base">
                {p.body}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.stack.slice(0, 3).map((s) => (
                  <span
                    key={s}
                    className="border-2 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest"
                    style={{ borderColor: "var(--ink)" }}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-6 font-mono text-xs uppercase tracking-widest text-foreground/60">
                Click for details →
              </div>
            </motion.button>
          </div>
        ))}
      </section>

      {/* Below the gallery — orientation note for the preview */}
      <section className="px-6 py-24 sm:px-16">
        <div
          className="mx-auto max-w-3xl border-t pt-6"
          style={{ borderColor: "var(--ink)" }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-foreground/60">
            preview / 3d-gallery — the live /projects route is unchanged. scroll
            up to retry. click any card to see the details modal.
          </p>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {modalIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 px-6 backdrop-blur-md"
            onClick={() => setModalIdx(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl border-2 bg-background p-8 sm:p-12"
              style={{
                borderColor: "var(--ink)",
                boxShadow: "10px 10px 0 0 var(--ink)",
              }}
            >
              <button
                type="button"
                onClick={() => setModalIdx(null)}
                className="absolute right-4 top-4 rounded-md p-2 transition-colors hover:bg-muted"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
              <div className="font-mono text-xs uppercase tracking-widest text-foreground/60">
                {projects[modalIdx].tag}
              </div>
              <h2 className="mt-3 font-heading text-3xl font-bold leading-tight sm:text-5xl">
                {projects[modalIdx].title}
              </h2>
              <p className="mt-6 text-base leading-relaxed sm:text-lg">
                {projects[modalIdx].body}
              </p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {projects[modalIdx].stack.map((s) => (
                  <li
                    key={s}
                    className="border-2 px-2 py-0.5 font-mono text-xs uppercase tracking-widest"
                    style={{ borderColor: "var(--ink)" }}
                  >
                    {s}
                  </li>
                ))}
              </ul>
              {projects[modalIdx].github && (
                <a
                  href={projects[modalIdx].github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 border-b-2 border-current pb-0.5 font-mono text-sm uppercase tracking-widest transition-opacity hover:opacity-70"
                >
                  <GithubIcon className="size-4" />
                  View on GitHub →
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
