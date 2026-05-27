import { achievements } from "@/data/achievements";
import AchievementsClient from "./AchievementsClient";

export default function Achievements() {
  return <AchievementsClient achievements={achievements} />;
}
