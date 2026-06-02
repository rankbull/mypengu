"use client";

import { motion } from "framer-motion";
import type { PenguinMood } from "@/lib/types";

export function PenguinMascot({
  mood,
  level,
  compact = false
}: {
  mood: PenguinMood;
  level: number;
  compact?: boolean;
}) {
  const animation =
    mood === "sleepy"
      ? { rotate: [-2, 2, -2], y: [0, 3, 0] }
      : mood === "study"
        ? { y: [0, -8, 0], rotate: [0, -2, 2, 0] }
        : mood === "happy"
          ? { y: [0, -12, 0], scale: [1, 1.03, 1] }
          : { y: [0, -4, 0] };

  return (
    <motion.div
      aria-label={`Level ${level} penguin, ${mood}`}
      className={compact ? "relative h-20 w-20" : "relative h-52 w-52 sm:h-64 sm:w-64"}
      animate={animation}
      transition={{ duration: mood === "study" ? 1.2 : 2.8, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute inset-x-[12%] bottom-[2%] h-[18%] rounded-full bg-sky-950/30 blur-lg" />
      <div className="absolute inset-x-[16%] bottom-[9%] h-[73%] rounded-[46%_46%_42%_42%] bg-gradient-to-b from-[#17263a] via-pengu-navy to-[#07111f] shadow-[0_24px_48px_rgba(2,8,23,0.28)]" />
      <div className="absolute inset-x-[27%] bottom-[11%] h-[58%] rounded-[48%_48%_44%_44%] bg-gradient-to-b from-white via-ice-50 to-ice-100" />

      <div className="absolute left-[23%] top-[17%] h-[22%] w-[23%] rounded-full bg-gradient-to-br from-white to-ice-100" />
      <div className="absolute right-[23%] top-[17%] h-[22%] w-[23%] rounded-full bg-gradient-to-bl from-white to-ice-100" />

      {mood === "sleepy" ? (
        <>
          <div className="absolute left-[31%] top-[27%] h-[2px] w-[9%] rounded-full bg-[#07111f]" />
          <div className="absolute right-[31%] top-[27%] h-[2px] w-[9%] rounded-full bg-[#07111f]" />
        </>
      ) : (
        <>
          <div className="absolute left-[32%] top-[25%] h-[7%] w-[7%] rounded-full bg-[#07111f]">
            <div className="absolute left-[18%] top-[16%] h-[28%] w-[28%] rounded-full bg-white" />
          </div>
          <div className="absolute right-[32%] top-[25%] h-[7%] w-[7%] rounded-full bg-[#07111f]">
            <div className="absolute left-[18%] top-[16%] h-[28%] w-[28%] rounded-full bg-white" />
          </div>
        </>
      )}

      {mood === "sad" && (
        <>
          <div className="absolute left-[33%] top-[32%] h-[8%] w-[4%] rounded-full bg-ice-300/90" />
          <div className="absolute right-[33%] top-[32%] h-[8%] w-[4%] rounded-full bg-ice-300/90" />
        </>
      )}

      <div className="absolute left-[25%] top-[37%] h-[6%] w-[10%] rounded-full bg-pengu-blush/70 blur-[1px]" />
      <div className="absolute right-[25%] top-[37%] h-[6%] w-[10%] rounded-full bg-pengu-blush/70 blur-[1px]" />
      <div className="absolute left-1/2 top-[34%] h-[8%] w-[14%] -translate-x-1/2 rounded-[50%_50%_70%_70%] bg-gradient-to-b from-pengu-gold to-[#f49b37] shadow-sm" />
      <div className="absolute left-1/2 top-[44%] h-[3%] w-[10%] -translate-x-1/2 rounded-b-full border-b-2 border-pengu-dusk/60" />

      <div className="absolute left-[17%] top-[47%] h-[24%] w-[13%] -rotate-[22deg] rounded-full bg-gradient-to-b from-[#1f334d] to-[#07111f]" />
      <motion.div
        className="absolute right-[16%] top-[47%] h-[24%] w-[13%] rounded-full bg-gradient-to-b from-[#1f334d] to-[#07111f]"
        animate={mood === "happy" || mood === "study" ? { rotate: [18, -34, 18] } : { rotate: 12 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute bottom-[5%] left-[26%] h-[9%] w-[20%] -rotate-6 rounded-full bg-gradient-to-r from-pengu-gold to-[#f49b37]" />
      <div className="absolute bottom-[5%] right-[26%] h-[9%] w-[20%] rotate-6 rounded-full bg-gradient-to-r from-[#f49b37] to-pengu-gold" />

      {level >= 3 && (
        <div className="absolute left-[23%] top-[29%] h-[9%] w-[54%] rounded-full border-2 border-ice-300/95 bg-white/10 shadow-[0_0_12px_rgba(125,211,252,0.45)]" />
      )}
      {level >= 5 && (
        <div className="absolute left-[24%] top-[50%] h-[10%] w-[52%] rounded-full bg-gradient-to-r from-ice-300 via-white to-ice-300 shadow-[0_0_12px_rgba(125,211,252,0.55)]" />
      )}
      {mood === "sleepy" && <div className="absolute right-[4%] top-[5%] text-sm font-black text-ice-200 drop-shadow">Zzz</div>}
    </motion.div>
  );
}
