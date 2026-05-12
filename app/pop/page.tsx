import type { Metadata } from "next";

import Hero from "@/components/sections/hero";
import ProjectsHome from "@/components/sections/projects-home";
import Timeline from "@/components/sections/timeline";
import Skills from "@/components/sections/skills";
import Contact from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Nae Hamao — POP",
  description:
    "Loud brutalist edition of Nae Hamao's portfolio: cursor-repel hero blocks, gravity physics skills, bold pink + cyan color blocks. The calm/warm version lives at /.",
};

export default function PopPage() {
  return (
    <>
      <Hero />
      <ProjectsHome />
      <Timeline />
      <Skills />
      <Contact />
    </>
  );
}
