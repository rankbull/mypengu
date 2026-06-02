"use client";

import { Activity, Flame, HeartHandshake, Sparkles } from "lucide-react";
import { getEvolution, getLevel, getNextEvolution } from "@/lib/progression";
import type { StudyStats } from "@/lib/types";

export function Dashboard({ stats }: { stats: StudyStats }) {
  const level = getLevel(stats.xp);
  const stage = getEvolution(stats.xp);
  const next = getNextEvolution(stats.xp);
  const progress = next.minXp === stage.minXp ? 100 : Math.min(100, Math.round(((stats.xp - stage.minXp) / (next.minXp - stage.minXp)) * 100));

  const cards = [
    { label: "Today", value: `${stats.dailyMinutes}m`, icon: Activity, tint: "bg-ice-100 text-ice-500" },
    { label: "This week", value: `${Math.floor(stats.weeklyMinutes / 60)}h ${stats.weeklyMinutes % 60}m`, icon: HeartHandshake, tint: "bg-pengu-mint text-pengu-dusk" },
    { label: "Streak", value: `${stats.streakDays} days`, icon: Flame, tint: "bg-pengu-gold/30 text-pengu-dusk" },
    { label: "Level", value: String(level), icon: Sparkles, tint: "bg-pengu-blush/30 text-pengu-dusk" }
  ];

  return (
    <section className="glass-panel rounded-3xl p-5 sm:p-6" id="dashboard">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-500">Dashboard</p>
          <h2 className="mt-1 text-2xl font-black text-pengu-navy">Your cozy study rhythm</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((card) => (
          <article className="rounded-2xl bg-white/82 p-4 shadow-sm" key={card.label}>
            <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-2xl ${card.tint}`}>
              <card.icon size={19} />
            </div>
            <p className="text-sm font-semibold text-pengu-dusk">{card.label}</p>
            <p className="mt-1 text-2xl font-black text-pengu-navy">{card.value}</p>
          </article>
        ))}
      </div>

      <div className="mt-5 rounded-2xl bg-white/82 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-pengu-dusk">Evolution</p>
            <h3 className="text-xl font-black text-pengu-navy">{stage.name}</h3>
          </div>
          <span className="rounded-full bg-ice-100 px-3 py-1 text-sm font-bold text-ice-500">{stats.xp} XP</span>
        </div>
        <p className="mt-2 text-sm text-pengu-dusk">{stage.description}</p>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-ice-100">
          <div className="h-full rounded-full bg-ice-400" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-xs font-semibold text-pengu-dusk">{progress}% toward {next.name}</p>
      </div>
    </section>
  );
}
