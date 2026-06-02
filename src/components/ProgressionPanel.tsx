"use client";

import { Check, LockKeyhole } from "lucide-react";
import { cosmetics, getUnlockedCosmetics } from "@/lib/progression";
import type { StudyStats } from "@/lib/types";

export function ProgressionPanel({ stats }: { stats: StudyStats }) {
  const unlocked = new Set(getUnlockedCosmetics(stats).map((item) => item.id));

  return (
    <section className="glass-panel rounded-3xl p-5 sm:p-6" id="progression">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-500">Penguin Progression</p>
      <h2 className="mt-1 text-2xl font-black text-pengu-navy">Cosmetics that feel earned</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {cosmetics.map((item) => {
          const isUnlocked = unlocked.has(item.id);
          return (
            <article className="rounded-2xl bg-white/82 p-4 shadow-sm" key={item.id}>
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-ice-50 px-3 py-1 text-xs font-black uppercase text-pengu-dusk">{item.category}</span>
                <span className={`grid h-8 w-8 place-items-center rounded-full ${isUnlocked ? "bg-pengu-mint text-pengu-dusk" : "bg-slate-100 text-slate-400"}`}>
                  {isUnlocked ? <Check size={16} /> : <LockKeyhole size={16} />}
                </span>
              </div>
              <h3 className="font-black text-pengu-navy">{item.name}</h3>
              <p className="mt-1 text-sm text-pengu-dusk">{item.requirement}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
