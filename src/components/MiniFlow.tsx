"use client";

import { motion, useReducedMotion } from "motion/react";
import { Fragment } from "react";

export function MiniFlow({ nodos }: { nodos: string[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="flex flex-wrap items-center gap-y-2 font-mono text-xs">
      {nodos.map((n, i) => (
        <Fragment key={n}>
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="rounded-md border border-line bg-bg px-2.5 py-1 text-fg"
          >
            {n}
          </motion.span>
          {i < nodos.length - 1 && (
            <span className="relative mx-1 h-px w-6 overflow-hidden bg-line">
              {!reduce && (
                <motion.span
                  className="absolute inset-y-0 w-2 bg-accent"
                  animate={{ x: [-8, 24] }}
                  transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.25, ease: "linear" }}
                />
              )}
            </span>
          )}
        </Fragment>
      ))}
    </div>
  );
}
