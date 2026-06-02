"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bell, Menu, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { AuthFlow } from "@/components/AuthFlow";
import { ArchitecturePanel } from "@/components/ArchitecturePanel";
import { Colony } from "@/components/Colony";
import { Dashboard } from "@/components/Dashboard";
import { FocusTimer } from "@/components/FocusTimer";
import { InteractiveLogo } from "@/components/InteractiveLogo";
import { MusicAmbience } from "@/components/MusicAmbience";
import { PenguinMascot } from "@/components/PenguinMascot";
import { ProgressionPanel } from "@/components/ProgressionPanel";
import { ResourceSection } from "@/components/ResourceSection";
import { Snowfall } from "@/components/Snowfall";
import { StudyRoom } from "@/components/StudyRoom";
import { initialStats } from "@/lib/data";
import { getLevel, getMood } from "@/lib/progression";

const navItems = ["Timer", "Rooms", "Progression", "Resources", "Colony"];

export function MyPenguApp() {
  const [stats, setStats] = useState(initialStats);
  const [isStudying, setIsStudying] = useState(false);
  const mood = useMemo(() => getMood(stats, isStudying), [isStudying, stats]);
  const level = getLevel(stats.xp);

  return (
    <main className="relative min-h-screen overflow-hidden" id="home">
      <Snowfall />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-5 sm:px-6 lg:px-8">
        <header className="sticky top-3 z-30 flex items-center justify-between rounded-full border border-white/70 bg-white/78 px-3 py-2 shadow-cozy backdrop-blur-2xl">
          <InteractiveLogo />
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a className="rounded-full px-4 py-2 text-sm font-bold text-pengu-dusk hover:bg-ice-50" href={`#${item.toLowerCase()}`} key={item}>
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button aria-label="Notifications" className="grid h-10 w-10 place-items-center rounded-full bg-ice-50 text-pengu-dusk">
              <Bell size={18} />
            </button>
            <button aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full bg-pengu-navy text-white lg:hidden">
              <Menu size={18} />
            </button>
          </div>
        </header>

        <section className="grid min-h-[calc(100vh-7rem)] items-center gap-8 py-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.p
              className="inline-flex items-center gap-2 rounded-full border border-ice-200/30 bg-white/12 px-4 py-2 text-sm font-black text-ice-100 shadow-sm backdrop-blur-xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Sparkles size={16} className="text-ice-500" />
              Cozy focus, shared with friends
            </motion.p>
            <motion.h1
              className="mt-5 max-w-3xl text-5xl font-black tracking-normal text-white drop-shadow-[0_0_28px_rgba(125,211,252,0.35)] sm:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
            >
              MyPengu
            </motion.h1>
            <motion.p
              className="mt-5 max-w-2xl text-lg font-medium leading-8 text-ice-100 sm:text-xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
            >
              A social study platform where focus sessions raise an adorable penguin, shared rooms keep friends gently accountable, and progress feels soft instead of stressful.
            </motion.p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a className="inline-flex items-center justify-center gap-2 rounded-2xl bg-pengu-navy px-6 py-4 font-black text-white shadow-cozy" href="#timer">
                Start focusing
                <ArrowRight size={18} />
              </a>
              <a className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-4 font-black text-pengu-dusk shadow-sm" href="#rooms">
                Join a room
              </a>
            </div>
          </div>

          <motion.div
            className="glass-panel relative mx-auto w-full max-w-xl overflow-hidden rounded-[2rem] p-5 sm:p-7"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.18 }}
          >
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ice-200/70 to-transparent" />
            <div className="relative grid place-items-center">
              <PenguinMascot level={level} mood={mood} />
            </div>
            <div className="relative grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/82 p-4 text-center">
                <p className="text-sm font-bold text-pengu-dusk">Mood</p>
                <p className="mt-1 text-xl font-black capitalize text-pengu-navy">{mood}</p>
              </div>
              <div className="rounded-2xl bg-white/82 p-4 text-center">
                <p className="text-sm font-bold text-pengu-dusk">Level</p>
                <p className="mt-1 text-xl font-black text-pengu-navy">{level}</p>
              </div>
              <div className="rounded-2xl bg-white/82 p-4 text-center">
                <p className="text-sm font-bold text-pengu-dusk">XP</p>
                <p className="mt-1 text-xl font-black text-pengu-navy">{stats.xp}</p>
              </div>
            </div>
          </motion.div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <FocusTimer stats={stats} setStats={setStats} onStudyingChange={setIsStudying} />
          <Dashboard stats={stats} />
          <StudyRoom isStudying={isStudying} />
          <ProgressionPanel stats={stats} />
          <ResourceSection />
          <MusicAmbience />
          <Colony isStudying={isStudying} />
          <AuthFlow />
        </div>

        <ArchitecturePanel />
      </div>
    </main>
  );
}
