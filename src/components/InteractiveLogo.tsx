"use client";

import { motion } from "framer-motion";
import { Snowflake } from "lucide-react";
import { useState } from "react";

export function InteractiveLogo() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      aria-label="MyPengu home"
      className="group relative inline-flex items-center gap-3 rounded-full px-2 py-1"
      href="#home"
      onHoverEnd={() => setHovered(false)}
      onHoverStart={() => setHovered(true)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      animate={{
        textShadow: hovered ? "0 0 20px rgba(56, 189, 248, 0.85)" : "0 0 0 rgba(56, 189, 248, 0)"
      }}
    >
      <motion.span
        className="absolute -right-8 top-1/2 z-0 text-3xl"
        initial={false}
        animate={{
          x: hovered ? 0 : -16,
          y: hovered ? "-58%" : "-50%",
          opacity: hovered ? 1 : 0,
          rotate: hovered ? [0, -8, 8, 0] : 0
        }}
        transition={{ duration: hovered ? 0.75 : 0.2, repeat: hovered ? Infinity : 0, repeatDelay: 1.1 }}
      >
        <span className="relative inline-block">
          🐧
          <motion.span
            aria-hidden
            className="absolute left-[11px] top-[8px] h-1 w-1 rounded-full bg-pengu-navy"
            animate={{ scaleY: hovered ? [1, 0.08, 1] : 1 }}
            transition={{ duration: 0.2, repeat: hovered ? Infinity : 0, repeatDelay: 2 }}
          />
        </span>
      </motion.span>
      <motion.span
        className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ice-500 shadow-cozy"
        animate={{ boxShadow: hovered ? "0 0 28px rgba(56, 189, 248, 0.62)" : "0 12px 30px rgba(16,32,51,0.12)" }}
      >
        <Snowflake size={22} />
      </motion.span>
      <span className="relative z-10 text-2xl font-black tracking-normal text-pengu-navy sm:text-3xl">MyPengu</span>
    </motion.a>
  );
}
