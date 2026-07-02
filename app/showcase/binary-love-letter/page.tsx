import type { Metadata } from "next";
import { BinaryLoveLetterExperience } from "@/components/showcase/BinaryLoveLetterExperience";

export const metadata: Metadata = {
  title: "Binary Love Letter 独立动效 - BinaryLoveLetter",
  description: "BinaryLoveLetter 的二进制情书沉浸式动效画面。",
  alternates: {
    canonical: "/showcase/binary-love-letter",
  },
};

export default function BinaryLoveLetterExperiencePage() {
  return <BinaryLoveLetterExperience />;
}
