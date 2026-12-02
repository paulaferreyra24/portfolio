"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useSafeReducedMotion } from "@/lib/motion";

/**
 * A number that counts from 0 to `value` the first time it scrolls into view.
 * The final value is always in the HTML (server render, screen readers, no-JS); with
 * "reduce motion" it simply stays there.
 */
export function CountUp({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const target = Number(value);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useSafeReducedMotion();
  const [shown, setShown] = useState<string | null>(null); // null = render the final value

  useEffect(() => {
    if (!inView || reduce || !Number.isFinite(target) || target === 0) return;
    const controls = animate(0, target, {
      duration: Math.min(1.6, 0.6 + target / 400),
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(String(Math.round(v))),
      onComplete: () => setShown(null),
    });
    return () => controls.stop();
  }, [inView, reduce, target]);

  return (
    <span
      ref={ref}
      className={`tabular-nums ${className ?? ""}`}
      aria-label={value}
    >
      <span aria-hidden>{shown ?? value}</span>
    </span>
  );
}
