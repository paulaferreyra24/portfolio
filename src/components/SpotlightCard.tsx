"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import type { MouseEvent, ReactNode } from "react";
import { useSafeReducedMotion } from "@/lib/motion";

const MAX_TILT_DEG = 5;
const spring = { stiffness: 220, damping: 22, mass: 0.6 };

/**
 * Card with a light that follows the cursor and, optionally, a subtle 3D tilt towards it.
 * Both only react to a mouse (no effect on touch) and the tilt is off with "reduce motion".
 */
export function SpotlightCard({
  children,
  className = "",
  delay = 0,
  tilt = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  tilt?: boolean;
}) {
  const reduce = useSafeReducedMotion();
  const lightX = useMotionValue(-400);
  const lightY = useMotionValue(-400);
  const light = useMotionTemplate`radial-gradient(360px circle at ${lightX}px ${lightY}px, rgb(167 139 250 / 0.12), transparent 70%)`;
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  function move(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    lightX.set(e.clientX - r.left);
    lightY.set(e.clientY - r.top);
    if (tilt && !reduce) {
      // -0.5 … 0.5 across the card; the card leans towards the cursor.
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      rotateY.set(px * 2 * MAX_TILT_DEG);
      rotateX.set(-py * 2 * MAX_TILT_DEG);
    }
  }

  function leave() {
    lightX.set(-400);
    lightY.set(-400);
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      onMouseMove={move}
      onMouseLeave={leave}
      initial={reduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      style={
        tilt ? { rotateX, rotateY, transformPerspective: 1100 } : undefined
      }
      className={`group relative overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-[#3b3159] ${className}`}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: light }}
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}
