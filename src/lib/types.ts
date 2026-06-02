export type TimerMode = "focus" | "break";
export type SessionState = "idle" | "running" | "paused" | "completed" | "abandoned";
export type PenguinMood = "idle" | "study" | "happy" | "sleepy" | "sad";

export type Cosmetic = {
  id: string;
  name: string;
  category: "scarf" | "glasses" | "hat" | "jacket" | "theme";
  requirement: string;
};

export type StudyFriend = {
  id: string;
  name: string;
  status: "studying" | "break" | "idle";
  minutesLeft: number;
  penguinLevel: number;
  mood: PenguinMood;
};

export type Resource = {
  id: string;
  title: string;
  kind: "note" | "image" | "pdf" | "link";
  owner: string;
  savedBy: number;
  createdAt: string;
};

export type StudyStats = {
  dailyMinutes: number;
  weeklyMinutes: number;
  streakDays: number;
  focusSessions: number;
  abandonedSessions: number;
  xp: number;
};
