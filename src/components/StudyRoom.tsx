"use client";

import { Copy, Radio, Send, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";
import { friends as initialFriends } from "@/lib/data";
import type { StudyFriend } from "@/lib/types";
import { PenguinMascot } from "@/components/PenguinMascot";

const reactions = ["👍", "🔥", "😭", "🐧"];

export function StudyRoom({ isStudying }: { isStudying: boolean }) {
  const [reactionFeed, setReactionFeed] = useState(["Mira sent 🔥", "Jo joined Snowcap Biology"]);
  const friends = useMemo<StudyFriend[]>(
    () => [
      { id: "you", name: "You", status: isStudying ? "studying" : "idle", minutesLeft: isStudying ? 24 : 0, penguinLevel: 4, mood: isStudying ? "study" : "happy" },
      ...initialFriends
    ],
    [isStudying]
  );

  function sendReaction(reaction: string) {
    setReactionFeed((feed) => [`You sent ${reaction}`, ...feed].slice(0, 5));
  }

  return (
    <section className="glass-panel rounded-3xl p-5 sm:p-6" id="rooms">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-500">Shared Room</p>
          <h2 className="mt-1 text-2xl font-black text-pengu-navy">Snowcap Biology</h2>
          <p className="mt-1 text-sm text-pengu-dusk">Realtime-ready presence for timers, status, resources, and reactions.</p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-pengu-dusk shadow-sm">
          <Copy size={16} />
          Invite link
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {friends.map((friend) => (
          <article className="flex items-center gap-3 rounded-2xl bg-white/82 p-3 shadow-sm" key={friend.id}>
            <PenguinMascot compact level={friend.penguinLevel} mood={friend.mood} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate font-black text-pengu-navy">{friend.name}</p>
                {friend.status === "studying" && <Radio className="text-ice-500" size={15} />}
              </div>
              <p className="text-sm capitalize text-pengu-dusk">{friend.status}</p>
              <p className="text-xs font-bold text-pengu-dusk">{friend.minutesLeft ? `${friend.minutesLeft} min left` : "Settling in"}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 rounded-2xl bg-white/82 p-4">
        <div className="flex items-center gap-2 text-sm font-bold text-pengu-dusk">
          <UsersRound size={16} />
          Quick reactions
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {reactions.map((reaction) => (
            <button className="grid h-11 w-11 place-items-center rounded-full bg-ice-50 text-xl shadow-sm" key={reaction} onClick={() => sendReaction(reaction)}>
              {reaction}
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-2">
          {reactionFeed.map((item, index) => (
            <p className="flex items-center gap-2 rounded-2xl bg-ice-50 px-3 py-2 text-sm font-semibold text-pengu-dusk" key={`${item}-${index}`}>
              <Send size={14} />
              {item}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
