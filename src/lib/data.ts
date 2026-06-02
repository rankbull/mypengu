import type { Resource, StudyFriend, StudyStats } from "@/lib/types";

export const initialStats: StudyStats = {
  dailyMinutes: 86,
  weeklyMinutes: 412,
  streakDays: 6,
  focusSessions: 7,
  abandonedSessions: 1,
  xp: 640
};

export const friends: StudyFriend[] = [
  { id: "mira", name: "Mira", status: "studying", minutesLeft: 18, penguinLevel: 5, mood: "study" },
  { id: "jo", name: "Jo", status: "break", minutesLeft: 4, penguinLevel: 3, mood: "happy" },
  { id: "sam", name: "Sam", status: "studying", minutesLeft: 32, penguinLevel: 4, mood: "study" },
  { id: "lena", name: "Lena", status: "idle", minutesLeft: 0, penguinLevel: 2, mood: "sleepy" }
];

export const resources: Resource[] = [
  { id: "r1", title: "Organic chemistry reaction map", kind: "pdf", owner: "Mira", savedBy: 12, createdAt: "Today" },
  { id: "r2", title: "Calculus final review notes", kind: "note", owner: "Jo", savedBy: 8, createdAt: "Yesterday" },
  { id: "r3", title: "Anki deck: cellular respiration", kind: "link", owner: "Sam", savedBy: 19, createdAt: "2 days ago" }
];

export const architectureItems = [
  "Next.js app router for landing, dashboard, rooms, resources, and settings.",
  "Supabase Auth with email magic links, OAuth providers, protected room routes, and row-level security.",
  "Postgres tables for profiles, penguins, sessions, rooms, memberships, reactions, cosmetics, colony milestones, and resources.",
  "Supabase Realtime channels broadcast timer presence, room reactions, shared resources, and colony activity.",
  "Storage buckets hold notes, images, PDFs, and future avatar/cosmetic media.",
  "Audio service abstracts local ambience today and Spotify or YouTube playlist providers later."
];
