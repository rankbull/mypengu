"use client";

import { Gift, Milestone } from "lucide-react";
import { friends } from "@/lib/data";
import { PenguinMascot } from "@/components/PenguinMascot";

export function Colony({ isStudying }: { isStudying: boolean }) {
  const activeCount = friends.filter((friend) => friend.status === "studying").length + (isStudying ? 1 : 0);
  const progress = Math.min(100, activeCount * 24 + 18);

  return (
    <section className="glass-panel rounded-3xl p-5 sm:p-6" id="colony">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-500">Penguin Colony</p>
          <h2 className="mt-1 text-2xl font-black text-pengu-navy">Friends make the igloo glow</h2>
        </div>
        <span className="rounded-full bg-pengu-mint px-3 py-1 text-sm font-black text-pengu-dusk">{activeCount} active</span>
      </div>

      <div className="mt-5 overflow-hidden rounded-3xl bg-gradient-to-b from-ice-100 to-white p-4">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {friends.slice(0, 4).map((friend) => (
            <div className="grid place-items-center rounded-2xl bg-white/60 p-2" key={friend.id}>
              <PenguinMascot compact level={friend.penguinLevel} mood={friend.mood} />
            </div>
          ))}
          <div className="grid place-items-center rounded-2xl bg-white/60 p-2">
            <PenguinMascot compact level={4} mood={isStudying ? "study" : "happy"} />
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-white/82 p-4">
        <div className="mb-3 flex items-center gap-2 font-black text-pengu-navy">
          <Milestone size={18} />
          Colony milestone
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-ice-100">
          <div className="h-full rounded-full bg-pengu-gold" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-3 flex items-center gap-2 text-sm text-pengu-dusk">
          <Gift size={16} />
          Unlock the Lantern Igloo decoration when the colony reaches 10 shared hours this week.
        </p>
      </div>
    </section>
  );
}
