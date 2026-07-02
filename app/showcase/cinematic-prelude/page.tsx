import type { Metadata } from "next";
import { CinematicPreludeExperience } from "@/components/showcase/CinematicPreludeExperience";

export const metadata: Metadata = {
  title: "Cinematic Prelude 独立动效 - BinaryLoveLetter",
  description: "BinaryLoveLetter 的光影序章沉浸式动效画面。",
  alternates: {
    canonical: "/showcase/cinematic-prelude",
  },
};

export default function CinematicPreludeExperiencePage() {
  return <CinematicPreludeExperience />;
}
