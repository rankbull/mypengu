import type { Cosmetic, PenguinMood, StudyStats } from "@/lib/types";

export const evolutionStages = [
  { name: "Eggling", minXp: 0, description: "A tiny egg wrapped in a soft scarf." },
  { name: "Waddler", minXp: 120, description: "Takes brave little study steps." },
  { name: "Scholar Chick", minXp: 360, description: "Keeps notes tucked under one flipper." },
  { name: "Aurora Pengu", minXp: 780, description: "Glows after long cozy focus streaks." },
  { name: "Colony Mentor", minXp: 1300, description: "Helps the whole colony settle in." }
];

export const cosmetics: Cosmetic[] = [
  { id: "sky-scarf", name: "Sky Knit Scarf", category: "scarf", requirement: "Complete 2 focus sessions" },
  { id: "round-glasses", name: "Round Study Glasses", category: "glasses", requirement: "Reach level 3" },
  { id: "pom-hat", name: "Pom Snow Hat", category: "hat", requirement: "Study 3 days in a row" },
  { id: "quilted-jacket", name: "Quilted Winter Jacket", category: "jacket", requirement: "Hit 5 weekly hours" },
  { id: "aurora-room", name: "Aurora Background", category: "theme", requirement: "Host a colony session" }
];

export function getLevel(xp: number) {
  return Math.max(1, Math.floor(Math.sqrt(xp / 80)) + 1);
}

export function getEvolution(xp: number) {
  return evolutionStages.reduce((current, stage) => (xp >= stage.minXp ? stage : current), evolutionStages[0]);
}

export function getNextEvolution(xp: number) {
  return evolutionStages.find((stage) => stage.minXp > xp) ?? evolutionStages[evolutionStages.length - 1];
}

export function getMood(stats: StudyStats, isStudying: boolean): PenguinMood {
  if (isStudying) return "study";
  if (stats.abandonedSessions >= 3) return "sad";
  if (stats.focusSessions === 0) return "sleepy";
  if (stats.focusSessions > stats.abandonedSessions) return "happy";
  return "idle";
}

export function getUnlockedCosmetics(stats: StudyStats) {
  return cosmetics.filter((item) => {
    if (item.id === "sky-scarf") return stats.focusSessions >= 2;
    if (item.id === "round-glasses") return getLevel(stats.xp) >= 3;
    if (item.id === "pom-hat") return stats.streakDays >= 3;
    if (item.id === "quilted-jacket") return stats.weeklyMinutes >= 300;
    if (item.id === "aurora-room") return stats.focusSessions >= 5;
    return false;
  });
}
