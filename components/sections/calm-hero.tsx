"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring } from "motion/react";
import { Mail, ArrowDown } from "lucide-react";

import {
  GithubIcon,
  LinkedinIcon,
  ResumeIcon,
} from "@/components/icons/brand";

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

const navLinks = [
  { label: "PROJECTS", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

const socialPills = [
  { icon: GithubIcon, href: "https://github.com/hamawoo78" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/nae-hamao/" },
  { icon: ResumeIcon, href: "/resume.pdf" },
];

export default function CalmHero() {
  const portrait = useRepel<HTMLImageElement>(1.0, 280, 80);

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden bg-background p-8 font-sans md:p-12"
    >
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

      {/* Centered stack */}
      <div className="relative flex flex-grow flex-col items-center justify-center text-center">
        {/* Coral circle + 5 decorative dots, clipped */}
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

        {/* Portrait */}
        <motion.img
          ref={portrait.ref}
          src="/nae.png"
          alt="Nae Hamao"
          style={{ x: portrait.x, y: portrait.y, scale: 1.25 }}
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

        {/* CTAs */}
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
    </section>
  );
}
