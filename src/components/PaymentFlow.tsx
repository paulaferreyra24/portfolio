"use client";

import { useSafeReducedMotion } from "@/lib/motion";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n";

const NODOS: { x: number; titulo: string; sub: Record<Locale, string> }[] = [
  { x: 80, titulo: "Panel", sub: { es: "Next.js", en: "Next.js" } },
  { x: 240, titulo: "API", sub: { es: "FastAPI", en: "FastAPI" } },
  { x: 400, titulo: "MercadoPago", sub: { es: "checkout", en: "checkout" } },
  { x: 560, titulo: "Webhook", sub: { es: "firma HMAC", en: "HMAC signed" } },
  { x: 720, titulo: "Cobro", sub: { es: "aprobado", en: "approved" } },
];

const PASOS: Record<Locale, string[]> = {
  es: [
    "La PyME crea un cobro desde el panel y el sistema genera un link de pago.",
    "La API guarda el cobro como PENDIENTE y crea la preferencia en MercadoPago.",
    "El cliente paga el link desde su celular, en el checkout de MercadoPago.",
    "MercadoPago avisa por webhook. Se valida la firma HMAC y, si reenvía la notificación, se ignora: el pago se confirma una sola vez.",
    "El cobro pasa a APROBADO solo, sin que nadie concilie a mano, y queda registrado en el log de auditoría.",
  ],
  en: [
    "The business creates a charge in the dashboard and the system generates a payment link.",
    "The API stores the charge as PENDING and creates the MercadoPago preference.",
    "The customer pays the link from their phone, in MercadoPago's checkout.",
    "MercadoPago notifies by webhook. The HMAC signature is checked and resent notifications are ignored: the payment is confirmed once.",
    "The charge becomes APPROVED on its own, with no manual reconciliation, and is recorded in the audit log.",
  ],
};

const UI: Record<
  Locale,
  {
    live: string;
    paused: string;
    hover: string;
    resent: string;
    steps: string;
    aria: string;
  }
> = {
  es: {
    live: "flujo de un cobro · en vivo",
    paused: "pausado",
    hover: "se pausa al pasar el cursor",
    resent: "{ui.resent}",
    steps: "Pasos del flujo",
    aria: "Flujo de un cobro en CheatSheet: Panel, API, MercadoPago, Webhook y Cobro aprobado",
  },
  en: {
    live: "a payment's journey · live",
    paused: "paused",
    hover: "pauses on hover",
    resent: "resent → ignored",
    steps: "Flow steps",
    aria: "A payment in CheatSheet: dashboard, API, MercadoPago, webhook and approved charge",
  },
};

const Y = 92;
const W = 124;
const H = 58;

export function PaymentFlow({ lang }: { lang: Locale }) {
  const ui = UI[lang];
  const pasos = PASOS[lang];
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "-80px" });
  const [paso, setPaso] = useState(0);
  const [pausa, setPausa] = useState(false);

  useEffect(() => {
    if (!visible || pausa || reduce) return;
    const t = setTimeout(
      () => setPaso((p) => (p + 1) % pasos.length),
      paso === 4 ? 3200 : 2400,
    );
    return () => clearTimeout(t);
  }, [paso, visible, pausa, reduce, pasos.length]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      className="rounded-xl border border-line bg-bg/60 p-4 md:p-6"
    >
      <div className="mb-3 flex items-center justify-between font-mono text-xs text-muted">
        <span>{ui.live}</span>
        <span className="hidden md:inline">{pausa ? ui.paused : ui.hover}</span>
      </div>

      <ol className="relative space-y-2 md:hidden">
        <span
          aria-hidden
          className="absolute top-5 bottom-5 left-[19px] w-px bg-line"
        />
        {NODOS.map((n, i) => (
          <li key={n.titulo}>
            <button
              onClick={() => setPaso(i)}
              className={`relative flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                i === paso
                  ? "border-accent bg-accent-dim"
                  : i < paso
                    ? "border-accent/40 bg-panel"
                    : "border-line bg-panel"
              }`}
            >
              <span
                className={`size-2.5 shrink-0 rounded-full ${i <= paso ? "bg-accent" : "bg-line"}`}
              />
              <span
                className={`text-sm font-medium ${i <= paso ? "text-fg" : "text-muted"}`}
              >
                {n.titulo}
              </span>
              <span className="ml-auto font-mono text-xs text-muted">
                {n.sub[lang]}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <svg
        viewBox="0 0 800 180"
        className="hidden w-full md:block"
        role="img"
        aria-label={ui.aria}
      >
        <line x1={80} y1={Y} x2={720} y2={Y} stroke="#2e2347" strokeWidth={2} />
        <motion.line
          x1={80}
          y1={Y}
          y2={Y}
          stroke="#a78bfa"
          strokeWidth={2}
          animate={{ x2: NODOS[paso].x }}
          transition={{ duration: reduce ? 0 : 0.9, ease: "easeInOut" }}
        />

        {NODOS.map((n, i) => {
          const activo = i <= paso;
          const actual = i === paso;
          return (
            <g
              key={n.titulo}
              onClick={() => setPaso(i)}
              className="cursor-pointer"
            >
              <motion.rect
                x={n.x - W / 2}
                y={Y - H / 2}
                width={W}
                height={H}
                rx={10}
                animate={{
                  fill: actual ? "#2a1a4d" : "#181026",
                  stroke: activo ? "#a78bfa" : "#2f2645",
                }}
                transition={{ duration: 0.4 }}
                strokeWidth={1.5}
              />
              <text
                x={n.x}
                y={Y - 3}
                textAnchor="middle"
                fontSize={15}
                fontWeight={600}
                fill={activo ? "#eeeaf6" : "#9d94b3"}
              >
                {n.titulo}
              </text>
              <text
                x={n.x}
                y={Y + 16}
                textAnchor="middle"
                fontSize={11.5}
                fill="#9d94b3"
                fontFamily="var(--font-geist-mono)"
              >
                {n.sub[lang]}
              </text>
            </g>
          );
        })}

        <motion.circle
          r={7}
          cy={Y - H / 2 - 14}
          fill="#a78bfa"
          animate={{ cx: NODOS[paso].x }}
          transition={{ duration: reduce ? 0 : 0.9, ease: "easeInOut" }}
        />

        <AnimatePresence>
          {paso === 3 && (
            <motion.g
              key="reenvio"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: reduce ? 0 : 0.9 }}
            >
              <rect
                x={560 - 70}
                y={Y + H / 2 + 14}
                width={140}
                height={26}
                rx={13}
                fill="#2a1d0f"
                stroke="#a16207"
              />
              <text
                x={560}
                y={Y + H / 2 + 31}
                textAnchor="middle"
                fontSize={11.5}
                fill="#fbbf24"
                fontFamily="var(--font-geist-mono)"
              >
                {ui.resent}
              </text>
            </motion.g>
          )}
          {paso === 4 && (
            <motion.g
              key="ok"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              style={{ originX: "720px", originY: `${Y + H / 2 + 27}px` }}
            >
              <rect
                x={720 - 52}
                y={Y + H / 2 + 14}
                width={104}
                height={26}
                rx={13}
                fill="#2a1a4d"
                stroke="#a78bfa"
              />
              <text
                x={720}
                y={Y + H / 2 + 31}
                textAnchor="middle"
                fontSize={11.5}
                fill="#a78bfa"
                fontFamily="var(--font-geist-mono)"
              >
                ✓ $15.000
              </text>
            </motion.g>
          )}
        </AnimatePresence>
      </svg>

      <div className="mt-3 flex gap-1.5" role="tablist" aria-label={ui.steps}>
        {pasos.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === paso}
            aria-label={`Paso ${i + 1}`}
            onClick={() => setPaso(i)}
            className={`h-1.5 flex-1 rounded-full transition-colors ${i <= paso ? "bg-accent" : "bg-line"}`}
          />
        ))}
      </div>

      <div className="relative mt-4 min-h-[48px] text-sm">
        <AnimatePresence mode="wait">
          <motion.p
            key={paso}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="text-pretty"
          >
            <span className="mr-2 font-mono text-accent">0{paso + 1}</span>
            {pasos[paso]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
