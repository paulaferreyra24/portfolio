"use client";

import { useSafeReducedMotion } from "@/lib/motion";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import type { MouseEvent, ReactNode } from "react";

export function SpotlightCard({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useSafeReducedMotion();
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const fondo = useMotionTemplate`radial-gradient(360px circle at ${x}px ${y}px, rgb(167 139 250 / 0.12), transparent 70%)`;

  function mover(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  }

  return (
    <motion.div
      onMouseMove={mover}
      onMouseLeave={() => {
        x.set(-400);
        y.set(-400);
      }}
      initial={reduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-[#43356a] ${className}`}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: fondo }}
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}
