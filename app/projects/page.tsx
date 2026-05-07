import Link from "next/link";
import type { Metadata } from "next";

import ProjectsList from "@/components/sections/projects-list";
import Contact from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Projects — Nae Hamao",
  description:
    "Selected work by Nae Hamao — internal tooling, Python automation, API integration, and Azure SQL pipelines.",
};

export default function ProjectsPage() {
  return (
    <>
      <nav className="px-6 sm:px-16 max-w-6xl mx-auto pt-10">
        <Link
          href="/"
          className="font-mono text-xs sm:text-sm uppercase tracking-widest border-b-2 border-current pb-1 hover:text-primary transition-colors"
        >
          ← Back home
        </Link>
      </nav>
      <ProjectsList />
      <Contact />
    </>
  );
}
