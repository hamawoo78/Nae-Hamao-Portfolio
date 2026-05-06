"use client";

import { ArrowUpRight, Mail } from "lucide-react";

type Link = {
  label: string;
  value: string;
  href: string;
  bg: string;
  text: string;
  rotate: string;
  external?: boolean;
};

const links: Link[] = [
  {
    label: "Email",
    value: "[ todo: real email ]",
    href: "mailto:hello@example.com",
    bg: "bg-primary",
    text: "text-primary-foreground",
    rotate: "-rotate-1",
  },
  {
    label: "LinkedIn",
    value: "/in/nae-hamao",
    href: "https://www.linkedin.com/in/nae-hamao/",
    bg: "bg-accent",
    text: "text-accent-foreground",
    rotate: "rotate-1",
    external: true,
  },
  {
    label: "GitHub",
    value: "@hamawoo78",
    href: "https://github.com/hamawoo78",
    bg: "bg-card",
    text: "text-foreground",
    rotate: "-rotate-1",
    external: true,
  },
];

export default function ContactPreview() {
  return (
    <main className="relative min-h-screen w-full bg-background flex flex-col">
      <section className="flex-1 flex flex-col justify-center px-6 sm:px-16 py-20 max-w-5xl mx-auto w-full">
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-4">
          phase 3 / contact
        </p>
        <h2 className="font-heading text-6xl sm:text-9xl font-bold uppercase leading-[0.9]">
          Let&apos;s build
          <br />
          something.
        </h2>
        <p className="mt-8 text-lg sm:text-xl max-w-2xl">
          Open to roles building internal tools, automation, and
          backend-heavy products. Most comfortable in Python and SQL,
          friendly with Django, Flask, and Azure. Bilingual JP / EN.
        </p>

        <div className="mt-14 flex flex-col gap-6">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noopener noreferrer" : undefined}
              className={`group ${l.bg} ${l.text} ${l.rotate} cursor-pointer border-4 border-[var(--ink)] shadow-[8px_8px_0_0_var(--ink)] px-6 sm:px-10 py-6 sm:py-7 flex items-center justify-between gap-6 transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_0_var(--ink)] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink)] no-underline`}
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              <div className="min-w-0">
                <div className="font-mono text-xs sm:text-sm uppercase tracking-widest opacity-80 mb-1">
                  {l.label}
                </div>
                <div className="font-heading text-2xl sm:text-4xl font-bold uppercase truncate">
                  {l.value}
                </div>
              </div>
              <ArrowUpRight
                className="size-8 sm:size-10 shrink-0 transition-transform duration-150 group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={2.5}
              />
            </a>
          ))}
        </div>
      </section>

      <footer className="border-t-4 border-[var(--ink)] bg-foreground text-background">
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
    </main>
  );
}
