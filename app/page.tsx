import { calmPalette } from "@/lib/calm-palette";
import CalmHero from "@/components/sections/calm-hero";
import CalmExperience from "@/components/sections/calm-experience";
import CalmProjectsGallery from "@/components/sections/calm-projects-gallery";
import CalmContact from "@/components/sections/calm-contact";

export default function Home() {
  return (
    <div style={calmPalette} className="bg-background text-foreground">
      <CalmHero />
      <CalmExperience />
      <CalmProjectsGallery />
      <CalmContact />
    </div>
  );
}
