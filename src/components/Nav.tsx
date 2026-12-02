"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { copy } from "@/content/site";
import { LOCALES, switchLocalePath, type Locale } from "@/i18n";

export function Nav({ lang }: { lang: Locale }) {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));
  const path = usePathname();
  const home = `/${lang}`;
  const links = [
    ["approach", "#enfoque"],
    ["projects", "#proyectos"],
    ["journey", "#trayectoria"],
    ["contact", "#contacto"],
  ] as const;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled
          ? "border-b border-line bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 text-sm">
        <Link
          href={home}
          className="font-display text-base font-semibold tracking-tight"
        >
          paula<span className="text-highlight">.</span>ferreyra
        </Link>
        <div className="flex items-center gap-5 text-muted">
          <div className="hidden gap-5 md:flex">
            {links.map(([key, hash]) => (
              <Link
                key={key}
                href={`${home}${hash}`}
                className="transition hover:text-fg"
              >
                {copy.nav[key][lang]}
              </Link>
            ))}
          </div>
          <div
            className="flex rounded-full border border-line p-0.5 text-xs"
            aria-label="Language"
          >
            {LOCALES.map((l) => (
              <Link
                key={l}
                href={switchLocalePath(path, l)}
                aria-current={l === lang ? "true" : undefined}
                className={`rounded-full px-2.5 py-1 uppercase transition ${
                  l === lang
                    ? "bg-highlight font-medium text-bg"
                    : "hover:text-fg"
                }`}
              >
                {l}
              </Link>
            ))}
          </div>
        </div>
      </nav>
      <motion.div
        className="h-px origin-left bg-highlight"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
