"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

export function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled ? "border-b border-line bg-bg/75 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 text-sm">
        <a href="#inicio" className="font-mono">
          paula<span className="text-accent">.dev</span>
        </a>
        <div className="flex gap-6 text-muted">
          <a href="#enfoque" className="transition hover:text-fg">Enfoque</a>
          <a href="#proyectos" className="transition hover:text-fg">Proyectos</a>
          <a href="#contacto" className="transition hover:text-fg">Contacto</a>
        </div>
      </nav>
      <motion.div
        className="h-px origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
