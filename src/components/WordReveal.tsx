"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import { useSafeReducedMotion } from "@/lib/motion";

/**
 * Reveals a heading word by word as it scrolls into view. `muted` is a second phrase drawn in
 * the muted colour, continuing the same cascade. The full text stays in the DOM for readers.
 */
export function WordReveal({ text, muted }: { text: string; muted?: string }) {
  const reduce = useSafeReducedMotion();
  const words = [
    ...text.split(" ").map((w) => ({ w, muted: false })),
    ...(muted ? muted.split(" ").map((w) => ({ w, muted: true })) : []),
  ];
  return (
    <motion.span
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: 0.06 } },
      }}
    >
      {words.map(({ w, muted: m }, i) => (
        <Fragment key={i}>
          {/* The space lives outside the clipped box: inside an inline-block it would collapse. */}
          <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className={`inline-block ${m ? "text-muted" : ""}`}
              variants={{
                hidden: { y: "105%", opacity: 0 },
                shown: {
                  y: "0%",
                  opacity: 1,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </motion.span>
  );
}
