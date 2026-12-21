"use client";

import { useEffect, useRef } from "react";
import { useSafeReducedMotion } from "@/lib/motion";

/**
 * Hero background: a small distributed system drawn on a canvas. Components are nodes, the
 * links between them are edges, and requests travel along the edges as pulses of light.
 * Hovering lights up the nearby components; a click sends a request from the closest
 * component to the database and back, and shows its response.
 *
 * With "reduce motion" the system is drawn once, still, and clicks do nothing.
 */

const LABELS = [
  "web",
  "api",
  "auth",
  "queue",
  "worker",
  "db",
  "cache",
  "ledger",
  "ws",
  "alerts",
  "scheduler",
  "metrics",
];
const DB = "db";

const VIOLET = "167, 139, 250";
const EMERALD = "52, 211, 153";
const HOVER_RADIUS = 170;
const PULSE_SPEED = 0.28; // px per ms
const AMBIENT_EVERY_MS = 520;

type Node = {
  x: number; // rest position, px
  y: number;
  phase: number; // wobble offset
  label: string | null;
  flash: number; // 0..1, decays after a pulse arrives
};

type Pulse = {
  path: number[]; // node indices to visit, in order
  leg: number; // index in path of the node the pulse is leaving
  t: number; // 0..1 along the current leg
  request: boolean; // sent by a click (brighter, shows a response)
  startedAt: number;
};

type Toast = { x: number; y: number; text: string; born: number };

// Deterministic random so the layout is the same on every visit.
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

function layout(width: number, height: number) {
  const rand = seeded(20261221);
  const mobile = width < 768;
  const count = mobile ? 16 : 30;
  // On wide screens the text sits on the left, so most of the system lives on the right.
  const minX = mobile ? 0.06 : 0.42;
  const minDist = Math.min(width, height) * (mobile ? 0.16 : 0.12);
  const nodes: Node[] = [];
  let tries = 0;
  while (nodes.length < count && tries < 4000) {
    tries++;
    const spill = !mobile && rand() < 0.22; // a few nodes drift behind the text, faintly
    const x =
      (spill ? 0.04 + rand() * 0.38 : minX + rand() * (0.95 - minX)) * width;
    const y = (0.12 + rand() * 0.8) * height;
    if (nodes.some((n) => Math.hypot(n.x - x, n.y - y) < minDist)) continue;
    nodes.push({ x, y, phase: rand() * Math.PI * 2, label: null, flash: 0 });
  }
  // Name the components that sit furthest right (away from the text), then link neighbours.
  const byX = nodes
    .map((n, i) => ({ i, x: n.x }))
    .sort((a, b) => b.x - a.x)
    .slice(0, mobile ? 6 : LABELS.length);
  byX.forEach(({ i }, k) => (nodes[i].label = LABELS[k % LABELS.length]));

  const edges = new Set<string>();
  nodes.forEach((n, i) => {
    nodes
      .map((m, j) => ({ j, d: Math.hypot(m.x - n.x, m.y - n.y) }))
      .filter(({ j }) => j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2 + (rand() < 0.35 ? 1 : 0))
      .forEach(({ j }) => edges.add(i < j ? `${i}-${j}` : `${j}-${i}`));
  });
  const list = [...edges].map(
    (e) => e.split("-").map(Number) as [number, number],
  );
  const neighbours = nodes.map(() => [] as number[]);
  list.forEach(([a, b]) => {
    neighbours[a].push(b);
    neighbours[b].push(a);
  });
  return { nodes, edges: list, neighbours };
}

function shortestPath(
  neighbours: number[][],
  from: number,
  to: number,
): number[] {
  const prev = new Map<number, number>([[from, -1]]);
  const queue = [from];
  while (queue.length) {
    const cur = queue.shift()!;
    if (cur === to) break;
    for (const next of neighbours[cur]) {
      if (!prev.has(next)) {
        prev.set(next, cur);
        queue.push(next);
      }
    }
  }
  if (!prev.has(to)) return [from];
  const path: number[] = [];
  for (let at = to; at !== -1; at = prev.get(at)!) path.unshift(at);
  return path;
}

export function SystemsField({ hint }: { hint: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useSafeReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let graph = layout(1, 1);
    let stars: { x: number; y: number; a: number }[] = [];
    let pulses: Pulse[] = [];
    let toasts: Toast[] = [];
    const mouse = { x: -9999, y: -9999, inside: false };
    let raf = 0;
    let last = performance.now();
    let sinceAmbient = 0;
    let visible = true;
    // Canvas fonts cannot read CSS variables, so resolve the mono font family once.
    const mono =
      getComputedStyle(canvas).getPropertyValue("--font-geist-mono").trim() ||
      "ui-monospace";

    const pos = (n: Node, now: number) => ({
      x: n.x + (reduce ? 0 : Math.sin(now / 2400 + n.phase) * 5),
      y: n.y + (reduce ? 0 : Math.cos(now / 2900 + n.phase) * 5),
    });

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      graph = layout(width, height);
      const rand = seeded(7);
      stars = Array.from(
        { length: Math.round((width * height) / 9000) },
        () => ({
          x: rand() * width,
          y: rand() * height,
          a: 0.08 + rand() * 0.25,
        }),
      );
      pulses = [];
      toasts = [];
      if (reduce) draw(performance.now());
    }

    function ambientPulse() {
      const [a, b] =
        graph.edges[Math.floor(Math.random() * graph.edges.length)];
      const path = Math.random() < 0.5 ? [a, b] : [b, a];
      // Most requests hop on through the system for a while.
      while (path.length < 5 && Math.random() < 0.6) {
        const options = graph.neighbours[path[path.length - 1]].filter(
          (n) => n !== path[path.length - 2],
        );
        if (!options.length) break;
        path.push(options[Math.floor(Math.random() * options.length)]);
      }
      pulses.push({
        path,
        leg: 0,
        t: 0,
        request: false,
        startedAt: performance.now(),
      });
    }

    function sendRequest(x: number, y: number) {
      const now = performance.now();
      let from = 0;
      let best = Infinity;
      graph.nodes.forEach((n, i) => {
        const p = pos(n, now);
        const d = Math.hypot(p.x - x, p.y - y);
        if (d < best) {
          best = d;
          from = i;
        }
      });
      const db = graph.nodes.findIndex((n) => n.label === DB);
      const there = shortestPath(graph.neighbours, from, db < 0 ? from : db);
      const path =
        there.length > 1 ? [...there, ...there.slice(0, -1).reverse()] : [from];
      graph.nodes[from].flash = 1;
      pulses.push({ path, leg: 0, t: 0, request: true, startedAt: now });
    }

    function draw(now: number) {
      ctx!.clearRect(0, 0, width, height);

      for (const s of stars) {
        ctx!.fillStyle = `rgba(241, 237, 248, ${s.a})`;
        ctx!.fillRect(s.x, s.y, 1, 1);
      }

      const pts = graph.nodes.map((n) => pos(n, now));
      const near = (i: number) =>
        mouse.inside
          ? Math.max(
              0,
              1 -
                Math.hypot(pts[i].x - mouse.x, pts[i].y - mouse.y) /
                  HOVER_RADIUS,
            )
          : 0;

      // Links between components.
      ctx!.lineWidth = 1;
      for (const [a, b] of graph.edges) {
        const glow = Math.max(near(a), near(b));
        ctx!.strokeStyle = `rgba(${VIOLET}, ${0.1 + glow * 0.35})`;
        ctx!.beginPath();
        ctx!.moveTo(pts[a].x, pts[a].y);
        ctx!.lineTo(pts[b].x, pts[b].y);
        ctx!.stroke();
      }

      // The cursor connects to whatever is close, like a client opening connections.
      if (mouse.inside) {
        pts.forEach((p, i) => {
          const g = near(i);
          if (g <= 0) return;
          ctx!.strokeStyle = `rgba(${EMERALD}, ${g * 0.35})`;
          ctx!.setLineDash([3, 4]);
          ctx!.beginPath();
          ctx!.moveTo(mouse.x, mouse.y);
          ctx!.lineTo(p.x, p.y);
          ctx!.stroke();
          ctx!.setLineDash([]);
        });
      }

      // Pulses, with a short trail.
      for (const p of pulses) {
        const a = pts[p.path[p.leg]];
        const b = pts[p.path[p.leg + 1]];
        if (!a || !b) continue;
        const colour = p.request ? EMERALD : VIOLET;
        for (let k = 0; k < 6; k++) {
          const t = p.t - k * 0.035;
          if (t < 0) break;
          const x = a.x + (b.x - a.x) * t;
          const y = a.y + (b.y - a.y) * t;
          ctx!.fillStyle = `rgba(${colour}, ${(p.request ? 0.95 : 0.7) * (1 - k / 6)})`;
          ctx!.beginPath();
          ctx!.arc(x, y, (p.request ? 2.6 : 1.8) * (1 - k / 8), 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      // Components.
      graph.nodes.forEach((n, i) => {
        const p = pts[i];
        const g = Math.max(near(i), n.flash);
        const r = n.label ? 3.2 : 2;
        if (g > 0) {
          const halo = ctx!.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            18 + g * 10,
          );
          halo.addColorStop(0, `rgba(${EMERALD}, ${0.35 * g})`);
          halo.addColorStop(1, `rgba(${EMERALD}, 0)`);
          ctx!.fillStyle = halo;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, 28, 0, Math.PI * 2);
          ctx!.fill();
        }
        ctx!.fillStyle =
          g > 0.05
            ? `rgba(${EMERALD}, ${0.6 + g * 0.4})`
            : `rgba(${VIOLET}, 0.75)`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx!.fill();
        if (n.label) {
          ctx!.font = `10px ${mono}, ui-monospace, monospace`;
          ctx!.fillStyle = `rgba(241, 237, 248, ${0.32 + g * 0.6})`;
          ctx!.fillText(n.label, p.x + 7, p.y - 7);
        }
      });

      // Responses to clicked requests.
      for (const t of toasts) {
        const age = (now - t.born) / 1600;
        ctx!.font = `11px ${mono}, ui-monospace, monospace`;
        ctx!.fillStyle = `rgba(${EMERALD}, ${Math.max(0, 1 - age)})`;
        ctx!.fillText(t.text, t.x + 10, t.y + 18 - age * 14);
      }
    }

    function step(now: number) {
      const dt = Math.min(now - last, 50);
      last = now;
      sinceAmbient += dt;
      if (sinceAmbient > AMBIENT_EVERY_MS && graph.edges.length) {
        sinceAmbient = 0;
        ambientPulse();
      }

      const pts = graph.nodes.map((n) => pos(n, now));
      for (const p of pulses) {
        const a = pts[p.path[p.leg]];
        const b = pts[p.path[p.leg + 1]];
        if (!a || !b) {
          p.leg = p.path.length; // a single-node request: nothing to travel
          continue;
        }
        const length = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
        p.t += (dt * PULSE_SPEED * (p.request ? 2.6 : 1)) / length;
        if (p.t >= 1) {
          p.t = 0;
          p.leg++;
          graph.nodes[p.path[p.leg]].flash = p.request ? 1 : 0.55;
        }
      }
      for (const p of pulses) {
        if (p.request && p.leg >= p.path.length - 1) {
          const origin = pts[p.path[0]];
          const ms = Math.round((now - p.startedAt) / 20);
          toasts.push({
            x: origin.x,
            y: origin.y,
            text: `200 OK · ${ms} ms`,
            born: now,
          });
        }
      }
      pulses = pulses.filter((p) => p.leg < p.path.length - 1);
      toasts = toasts.filter((t) => now - t.born < 1600);
      graph.nodes.forEach((n) => (n.flash = Math.max(0, n.flash - dt / 700)));

      draw(now);
      raf = visible ? requestAnimationFrame(step) : 0;
    }

    function local(e: PointerEvent) {
      const r = canvas!.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      Object.assign(mouse, local(e), { inside: true });
    };
    const onLeave = () => (mouse.inside = false);
    const onDown = (e: PointerEvent) => {
      // Clicks on links and buttons in the hero are theirs, not the system's.
      if ((e.target as HTMLElement).closest("a, button")) return;
      const { x, y } = local(e);
      sendRequest(x, y);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (reduce) return () => ro.disconnect();

    const host = canvas.parentElement!;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);
    // Only animate while the hero is on screen and the tab is visible.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    });
    io.observe(canvas);
    const onVisibility = () => {
      visible = !document.hidden;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, [reduce]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 size-full"
      />
      {!reduce && (
        <p
          aria-hidden
          className="pointer-events-none absolute top-24 right-5 hidden font-mono text-[11px] tracking-[0.2em] text-muted/70 uppercase md:block"
        >
          {hint}
        </p>
      )}
    </>
  );
}
