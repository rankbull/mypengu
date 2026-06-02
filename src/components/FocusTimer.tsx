"use client";

import { motion } from "framer-motion";
import { Pause, Play, RotateCcw, TimerReset } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { SessionState, StudyStats, TimerMode } from "@/lib/types";

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const rest = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${rest}`;
}

export function FocusTimer({
  stats,
  setStats,
  onStudyingChange
}: {
  stats: StudyStats;
  setStats: React.Dispatch<React.SetStateAction<StudyStats>>;
  onStudyingChange: (studying: boolean) => void;
}) {
  const [focusMinutes, setFocusMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);
  const [mode, setMode] = useState<TimerMode>("focus");
  const [state, setState] = useState<SessionState>("idle");
  const [remaining, setRemaining] = useState(focusMinutes * 60);

  const totalSeconds = mode === "focus" ? focusMinutes * 60 : breakMinutes * 60;
  const progress = useMemo(() => 1 - remaining / totalSeconds, [remaining, totalSeconds]);

  useEffect(() => {
    if (state !== "running") return;
    const interval = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(interval);
          setState("completed");
          onStudyingChange(false);
          if (mode === "focus") {
            setStats((current) => ({
              ...current,
              dailyMinutes: current.dailyMinutes + focusMinutes,
              weeklyMinutes: current.weeklyMinutes + focusMinutes,
              focusSessions: current.focusSessions + 1,
              xp: current.xp + focusMinutes * 4
            }));
            setMode("break");
            return breakMinutes * 60;
          }
          setMode("focus");
          return focusMinutes * 60;
        }
        return value - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [breakMinutes, focusMinutes, mode, onStudyingChange, setStats, state]);

  useEffect(() => {
    if (state === "idle") {
      setRemaining(mode === "focus" ? focusMinutes * 60 : breakMinutes * 60);
    }
  }, [breakMinutes, focusMinutes, mode, state]);

  function start() {
    setState("running");
    onStudyingChange(mode === "focus");
  }

  function pause() {
    setState("paused");
    onStudyingChange(false);
  }

  function reset(abandoned = false) {
    if (abandoned && mode === "focus" && state !== "idle") {
      setStats((current) => ({ ...current, abandonedSessions: current.abandonedSessions + 1 }));
    }
    setState(abandoned ? "abandoned" : "idle");
    setRemaining(mode === "focus" ? focusMinutes * 60 : breakMinutes * 60);
    onStudyingChange(false);
  }

  return (
    <section className="glass-panel rounded-3xl p-5 sm:p-6" id="timer">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-500">Focus Timer</p>
          <h2 className="mt-1 text-2xl font-black text-pengu-navy">Grow through gentle focus</h2>
        </div>
        <span className="rounded-full bg-ice-100 px-3 py-1 text-sm font-bold text-pengu-dusk">{mode}</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="rounded-2xl bg-white/80 p-4 text-sm font-bold text-pengu-dusk">
          Study minutes
          <input
            aria-label="Study minutes"
            className="mt-2 w-full rounded-2xl border border-ice-200 bg-ice-50 px-4 py-3 text-lg font-black"
            max={120}
            min={5}
            type="number"
            value={focusMinutes}
            onChange={(event) => setFocusMinutes(Number(event.target.value))}
          />
        </label>
        <label className="rounded-2xl bg-white/80 p-4 text-sm font-bold text-pengu-dusk">
          Break minutes
          <input
            aria-label="Break minutes"
            className="mt-2 w-full rounded-2xl border border-ice-200 bg-ice-50 px-4 py-3 text-lg font-black"
            max={45}
            min={1}
            type="number"
            value={breakMinutes}
            onChange={(event) => setBreakMinutes(Number(event.target.value))}
          />
        </label>
      </div>

      <div className="my-8 flex flex-col items-center">
        <div className="relative grid h-56 w-56 place-items-center rounded-full bg-white shadow-cozy">
          <div
            className="absolute inset-3 rounded-full"
            style={{ background: `conic-gradient(#38bdf8 ${progress * 360}deg, #e3f5ff 0deg)` }}
          />
          <div className="absolute inset-7 rounded-full bg-white" />
          <motion.div className="relative text-center" animate={{ scale: state === "running" ? [1, 1.02, 1] : 1 }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <p className="text-5xl font-black text-pengu-navy">{formatTime(remaining)}</p>
            <p className="mt-2 text-sm font-semibold text-pengu-dusk">{state === "running" ? "Penguin is studying" : "Ready when you are"}</p>
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-pengu-navy px-4 py-3 font-bold text-white shadow-cozy" onClick={state === "running" ? pause : start}>
          {state === "running" ? <Pause size={18} /> : <Play size={18} />}
          {state === "running" ? "Pause" : "Start"}
        </button>
        <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 font-bold text-pengu-dusk shadow-sm" onClick={() => reset(false)}>
          <RotateCcw size={18} />
          Reset
        </button>
        <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 font-bold text-pengu-dusk shadow-sm" onClick={() => reset(true)}>
          <TimerReset size={18} />
          Leave
        </button>
      </div>

      <p className="mt-4 text-sm text-pengu-dusk">
        Completed focus adds XP and unlock progress. Frequent abandoned sessions make your penguin sleepy and sad until you rebuild a calmer rhythm.
      </p>
    </section>
  );
}
