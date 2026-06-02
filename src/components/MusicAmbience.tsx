"use client";

import { Coffee, Music2, Snowflake, Umbrella } from "lucide-react";
import { useState } from "react";

const tracks = [
  { id: "lofi", name: "Lo-fi", icon: Music2, note: "Soft study loop" },
  { id: "rain", name: "Rain", icon: Umbrella, note: "Window drizzle" },
  { id: "cafe", name: "Cafe", icon: Coffee, note: "Warm room hum" },
  { id: "snow", name: "Snow", icon: Snowflake, note: "Quiet winter air" }
];

export function MusicAmbience() {
  const [active, setActive] = useState("lofi");
  const [volume, setVolume] = useState(42);

  return (
    <section className="glass-panel rounded-3xl p-5 sm:p-6" id="ambience">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-500">Music & Ambience</p>
      <h2 className="mt-1 text-2xl font-black text-pengu-navy">Sound that stays gentle</h2>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {tracks.map((track) => (
          <button
            className={`rounded-2xl p-4 text-left shadow-sm transition ${active === track.id ? "bg-pengu-navy text-white" : "bg-white/82 text-pengu-dusk"}`}
            key={track.id}
            onClick={() => setActive(track.id)}
          >
            <track.icon size={20} />
            <span className="mt-3 block font-black">{track.name}</span>
            <span className={`text-sm ${active === track.id ? "text-ice-100" : "text-pengu-dusk"}`}>{track.note}</span>
          </button>
        ))}
      </div>
      <label className="mt-5 block rounded-2xl bg-white/82 p-4 text-sm font-bold text-pengu-dusk">
        Volume
        <input className="mt-3 w-full accent-sky-400" max={100} min={0} type="range" value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
      </label>
      <p className="mt-4 text-sm text-pengu-dusk">The audio provider is isolated so Spotify and YouTube playlist integrations can plug in without changing the room UI.</p>
    </section>
  );
}
