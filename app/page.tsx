import Hero from "@/components/sections/hero";
import ProjectsHome from "@/components/sections/projects-home";
import Timeline from "@/components/sections/timeline";
import Skills from "@/components/sections/skills";
import Contact from "@/components/sections/contact";

export default function Home() {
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
