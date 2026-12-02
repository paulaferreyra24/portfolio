"use client";

import { useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * `useReducedMotion` that is safe to use during hydration.
 *
 * The server cannot know the visitor's motion preference, so it renders the animated version.
 * If the client honoured "reduce motion" on its first render, the HTML would not match and
 * React would report a hydration error. This returns false until hydration has finished, then
 * the real preference.
 */
export function useSafeReducedMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const hydrated = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  return hydrated && Boolean(prefersReduced);
}
