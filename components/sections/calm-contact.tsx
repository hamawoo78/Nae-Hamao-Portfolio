"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";

import {
  GithubIcon,
  LinkedinIcon,
  ResumeIcon,
} from "@/components/icons/brand";

type LinkCard = {
  label: string;
  value: string;
  href: string;
  icon: ({ className }: { className?: string }) => React.ReactElement;
  bg: string;
  text: string;
  rotate: string;
  external?: boolean;
};

const links: LinkCard[] = [
  {
    label: "LinkedIn",
    value: "/in/nae-hamao",
    href: "https://www.linkedin.com/in/nae-hamao/",
    icon: LinkedinIcon,
    bg: "bg-primary",
    text: "text-primary-foreground",
    rotate: "-rotate-1",
    external: true,
  },
  {
    label: "GitHub",
    value: "@hamawoo78",
    href: "https://github.com/hamawoo78",
    icon: GithubIcon,
    bg: "bg-secondary",
    text: "text-secondary-foreground",
    rotate: "rotate-1",
    external: true,
  },
  {
    label: "Resume",
    value: "PDF / one page",
    href: "/resume.pdf",
    icon: ResumeIcon,
    bg: "bg-card",
    text: "text-foreground",
    rotate: "-rotate-1",
    external: true,
  },
];

export default function CalmContact() {
  return (
    <>
      <section
        id="contact"
        className="px-6 sm:px-16 max-w-5xl mx-auto py-24 w-full"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.4, once: false }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-4"
        >
          contact / open to dev roles
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.4, once: false }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-heading text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.95]"
        >
          Let&apos;s build
          <br />
          something.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.4, once: false }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 text-lg sm:text-xl max-w-2xl text-foreground/80"
        >
          Open to roles building internal tools, automation, and
          backend-heavy products. Most comfortable in Python and SQL,
          friendly with Django, Flask, and Azure. Bilingual JP / EN.
        </motion.p>

        <div className="mt-14 flex flex-col gap-6">
          {links.map((l, i) => {
            const Icon = l.icon;
            return (
              <motion.a
                key={l.label}
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ amount: 0.3, once: false }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.1 + i * 0.05,
                }}
                whileHover={{ y: -2 }}
                className={`group ${l.bg} ${l.text} ${l.rotate} cursor-pointer border-2 px-6 sm:px-10 py-6 sm:py-7 flex items-center justify-between gap-6 transition-all duration-200 hover:shadow-[6px_6px_0_0_var(--ink)] no-underline`}
                style={{
                  borderColor: "var(--ink)",
                  boxShadow: "3px 3px 0 0 var(--ink)",
                }}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Icon className="size-6 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-xs sm:text-sm uppercase tracking-widest opacity-80 mb-1">
                      {l.label}
                    </div>
                    <div className="font-heading text-2xl sm:text-3xl font-bold truncate">
                      {l.value}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="size-7 sm:size-8 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={2.5}
                />
              </motion.a>
            );
          })}
        </div>
      </section>

      <footer
        className="border-t-2 bg-foreground text-background mt-12"
        style={{ borderColor: "var(--ink)" }}
      >
        <div className="px-6 sm:px-16 py-6 max-w-5xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="font-mono text-xs uppercase tracking-widest">
            © Nae Hamao
          </div>
          <div className="font-mono text-xs uppercase tracking-widest opacity-80 flex items-center gap-2">
            <Mail className="size-3.5" strokeWidth={2.5} aria-hidden />
            <span>Built in Bellevue. Bilingual JP / EN.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
