import type { T } from "@/i18n";
import type { TechKey } from "@/components/TechIcon";

export interface Shot {
  src: string;
  alt: T;
  url: string; // shown in the browser frame's address bar
}

export interface Project {
  slug: string;
  name: string;
  /** Each project has its own colour; it tints its card, chips and case study. */
  color: string;
  year: string;
  tagline: T;
  role: T;
  summary: T;
  problem: T;
  built: T[];
  decisions: { title: T; body: T }[];
  /** Columns of the architecture diagram, left to right. */
  architecture: { label: T; items: (string | T)[] }[];
  results: { value: string; label: T }[];
  learned: T;
  stack: TechKey[];
  shots: Shot[];
  repo: string | null;
  live: string | null;
  /** CheatSheet's cover is its animated payment flow instead of a screenshot. */
  coverIsFlow?: boolean;
}

export const projects: Project[] = [
  {
    slug: "cheatsheet",
    name: "CheatSheet",
    color: "#a78bfa",
    year: "2026",
    tagline: {
      es: "Facturación, cobranzas y agenda automatizadas para PyMEs",
      en: "Automated invoicing, payments and scheduling for small businesses",
    },
    role: {
      es: "Análisis funcional, QA y desarrollo · Proyecto final UTN · equipo",
      en: "Functional analysis, QA and development · UTN final project · team",
    },
    summary: {
      es: "Plataforma para PyMEs argentinas que genera links de pago, confirma los cobros sola con MercadoPago y factura en ARCA.",
      en: "A platform for Argentine small businesses that creates payment links, confirms payments on its own through MercadoPago and issues invoices with ARCA.",
    },
    problem: {
      es: "Las PyMEs cobran por WhatsApp y concilian los pagos manualmente: un pago confirmado tarde, duplicado o mal facturado implica pérdidas económicas y riesgos fiscales. El sistema debía automatizar el proceso sin perder trazabilidad.",
      en: "Small businesses collect payments over WhatsApp and reconcile by hand: a late, duplicated or wrongly invoiced payment costs money and creates tax trouble. The system had to automate it without losing traceability.",
    },
    built: [
      {
        es: "Diseñé un modelo de orquestación híbrida: la IA interpreta datos no estructurados y un motor de reglas determinista ejecuta.",
        en: "I designed a hybrid orchestration model: AI interprets unstructured data and a deterministic rules engine executes.",
      },
      {
        es: "Verifiqué el módulo de Cobros con casos de prueba y una matriz de trazabilidad requerimiento por requerimiento.",
        en: "I verified the Payments module with test cases and a requirement-by-requirement traceability matrix.",
      },
      {
        es: "Validé en staging el flujo real con MercadoPago: cobro, pago, webhook firmado con HMAC e idempotencia ante reenvíos.",
        en: "I validated the real MercadoPago flow on staging: charge, payment, HMAC-signed webhook and idempotency on retries.",
      },
      {
        es: "Encontré y corregí 4 bugs en frontend y backend; uno dejaba activos links de pago viejos al regenerarlos.",
        en: "I found and fixed 4 bugs across frontend and backend; one left old payment links active after regenerating them.",
      },
      {
        es: "Escribí partes del plan de implementación y del manual de usuario.",
        en: "I wrote parts of the rollout plan and the user manual.",
      },
    ],
    decisions: [
      {
        title: {
          es: "Monolito modular hexagonal",
          en: "Hexagonal modular monolith",
        },
        body: {
          es: "12 módulos con reglas de dependencia verificadas por herramientas: un error de diseño falla en CI, no en producción.",
          en: "12 modules with dependency rules checked by tools: a design mistake fails in CI, not in production.",
        },
      },
      {
        title: {
          es: "La IA propone, las reglas deciden",
          en: "AI proposes, rules decide",
        },
        body: {
          es: "Las operaciones con impacto económico o fiscal las ejecuta código determinista y auditable; la IA solo interpreta texto.",
          en: "Anything that touches money or taxes runs through deterministic, auditable code; AI only interprets text.",
        },
      },
      {
        title: { es: "Idempotencia en webhooks", en: "Idempotent webhooks" },
        body: {
          es: "MercadoPago reenvía notificaciones: el pago se confirma una sola vez aunque llegue tres veces.",
          en: "MercadoPago resends notifications: a payment is confirmed once even if it arrives three times.",
        },
      },
    ],
    architecture: [
      {
        label: { es: "Canales", en: "Channels" },
        items: [{ es: "Panel web", en: "Web dashboard" }, "WhatsApp"],
      },
      {
        label: { es: "Aplicación", en: "Application" },
        items: [
          "FastAPI",
          { es: "Motor de reglas", en: "Rules engine" },
          { es: "Agente IA", en: "AI agent" },
        ],
      },
      {
        label: { es: "Datos y colas", en: "Data and queues" },
        items: ["PostgreSQL", "Redis", "Celery"],
      },
      {
        label: { es: "Integraciones", en: "Integrations" },
        items: ["MercadoPago", "ARCA"],
      },
    ],
    results: [
      {
        value: "4",
        label: {
          es: "bugs encontrados y corregidos con PR",
          en: "bugs found and fixed through PRs",
        },
      },
      {
        value: "10",
        label: {
          es: "requerimientos trazados a sus pruebas",
          en: "requirements traced to their tests",
        },
      },
      {
        value: "1",
        label: {
          es: "flujo de pago real validado en staging",
          en: "real payment flow validated on staging",
        },
      },
    ],
    learned: {
      es: "Que probar también es diseñar: escribir el caso de prueba antes de modificar el código me permitió detectar que los links de pago anteriores seguían activos, un error que ningún test unitario mostraba.",
      en: "That testing is also design: writing the test case before changing the code is how I found that previous payment links stayed active, an error no unit test revealed.",
    },
    stack: [
      "python",
      "fastapi",
      "postgresql",
      "redis",
      "celery",
      "nextjs",
      "typescript",
      "docker",
      "mercadopago",
    ],
    shots: [],
    repo: null,
    live: "https://cheatsheet-panel.onrender.com",
    coverIsFlow: true,
  },
  {
    slug: "pulso",
    name: "Pulso",
    color: "#f472b6", // pink: a heartbeat, and distinct from the emerald highlight
    year: "2026",
    tagline: {
      es: "Monitoreo de disponibilidad con números honestos y páginas de estado públicas",
      en: "Uptime monitoring with honest numbers and public status pages",
    },
    role: {
      es: "Proyecto personal · de la idea al despliegue",
      en: "Personal project · from idea to deploy",
    },
    summary: {
      es: "Verifica URLs cada minuto, abre un incidente solo cuando un servicio realmente no está disponible, notifica por email o Telegram y publica una página de estado.",
      en: "Checks URLs every minute, opens an incident only when a service is really down, alerts by email or Telegram and publishes a status page.",
    },
    problem: {
      es: "Los equipos pequeños suelen enterarse de que su sitio no está disponible cuando lo reporta un usuario. Los monitores gratuitos generan falsas alarmas o redondean el uptime hacia arriba.",
      en: "Small teams often learn their site is down when a user reports it. Free monitors raise false alarms or round uptime up.",
    },
    built: [
      {
        es: "Un dominio puro con la máquina de estados de incidentes: N fallas seguidas abren, M éxitos cierran, una falla aislada nunca alerta.",
        en: "A pure domain with the incident state machine: N failures in a row open, M successes close, a single failure never alerts.",
      },
      {
        es: "Un worker que toma las verificaciones de PostgreSQL con SKIP LOCKED, sin colas adicionales; varios workers nunca procesan el mismo monitor dos veces.",
        en: "A worker that claims checks from PostgreSQL with SKIP LOCKED, no extra queue; several workers never check the same thing twice.",
      },
      {
        es: "Alertas por outbox transaccional con reintentos: una alerta nunca se pierde ni se repite.",
        en: "Alerts through a transactional outbox with retries: an alert is never lost or repeated.",
      },
      {
        es: "Cuentas con Argon2id y sesiones guardadas solo como hash; los workspaces están aislados.",
        en: "Accounts with Argon2id and sessions stored only as hashes; workspaces are isolated.",
      },
      {
        es: "Panel en Next.js con gráficos de latencia propios en SVG y una página de estado pública sin URLs internas.",
        en: "A Next.js dashboard with hand-made SVG latency charts and a public status page that never exposes internal URLs.",
      },
    ],
    decisions: [
      {
        title: { es: "PostgreSQL como cola", en: "PostgreSQL as the queue" },
        body: {
          es: "FOR UPDATE SKIP LOCKED en lugar de Redis + Celery: un servicio menos que pagar y mantener.",
          en: "FOR UPDATE SKIP LOCKED instead of Redis + Celery: one less service to pay for and run.",
        },
      },
      {
        title: { es: "Uptime desde incidentes", en: "Uptime from incidents" },
        body: {
          es: "Se calcula sobre intervalos de caída, excluye pausas y se trunca: 99,999% nunca se muestra como 100%.",
          en: "Computed from downtime intervals, excluding pauses, and truncated: 99.999% is never shown as 100%.",
        },
      },
      {
        title: { es: "Outbox para alertas", en: "Outbox for alerts" },
        body: {
          es: "La alerta se guarda en la misma transacción que el incidente y se entrega aparte, con backoff.",
          en: "The alert is saved in the incident's own transaction and delivered separately, with backoff.",
        },
      },
    ],
    architecture: [
      {
        label: { es: "Clientes", en: "Clients" },
        items: [
          { es: "Panel Next.js", en: "Next.js dashboard" },
          { es: "Página pública", en: "Public page" },
        ],
      },
      {
        label: { es: "API", en: "API" },
        items: ["FastAPI", { es: "Sesiones", en: "Sessions" }, "Badge SVG"],
      },
      {
        label: { es: "Dominio", en: "Domain" },
        items: [
          { es: "Incidentes", en: "Incidents" },
          "Uptime",
          { es: "Latencia", en: "Latency" },
        ],
      },
      {
        label: { es: "Worker", en: "Worker" },
        items: [
          { es: "Chequeos HTTP", en: "HTTP checks" },
          "Outbox",
          { es: "Purga", en: "Purge" },
        ],
      },
      { label: { es: "Datos", en: "Data" }, items: ["PostgreSQL"] },
    ],
    results: [
      {
        value: "164",
        label: {
          es: "tests, con integración contra PostgreSQL real",
          en: "tests, with integration against real PostgreSQL",
        },
      },
      {
        value: "6",
        label: {
          es: "decisiones documentadas en ADRs",
          en: "decisions documented as ADRs",
        },
      },
      {
        value: "0",
        label: {
          es: "dependencias del dominio con frameworks, verificado en CI",
          en: "domain dependencies on frameworks, checked in CI",
        },
      },
    ],
    learned: {
      es: "Que ejecutar el sistema revela lo que los tests no: el uptime contaba como disponible el tiempo previo a la primera verificación. Lo detecté al probar el sistema completo, lo reproduje en un test y lo corregí.",
      en: "That running the system reveals what tests miss: uptime counted the time before the first check as available. I spotted it while running the full system, reproduced it in a test and fixed it.",
    },
    stack: [
      "python",
      "fastapi",
      "postgresql",
      "nextjs",
      "typescript",
      "tailwind",
      "docker",
      "pytest",
      "vitest",
      "actions",
    ],
    shots: [
      {
        src: "/projects/pulso-dashboard.png",
        url: "pulso.app",
        alt: {
          es: "Panel de Pulso con la lista de monitores",
          en: "Pulso dashboard listing monitors",
        },
      },
      {
        src: "/projects/pulso-detail.png",
        url: "pulso.app/monitors",
        alt: {
          es: "Detalle de un monitor con gráfico de latencia y barras de 90 días",
          en: "Monitor detail with latency chart and 90-day bars",
        },
      },
      {
        src: "/projects/pulso-status.png",
        url: "pulso.app/s/paula-demo",
        alt: { es: "Página de estado pública", en: "Public status page" },
      },
    ],
    repo: "https://github.com/paulaferreyra24/pulso",
    live: null,
  },
  {
    slug: "black-hole-in-one",
    name: "Black Hole in One",
    color: "#fbbf24",
    year: "2026",
    tagline: {
      es: "Golf en el espacio: la gravedad es la cancha y el hoyo es un agujero negro",
      en: "Golf in space: gravity is the course and the hole is a black hole",
    },
    role: {
      es: "Proyecto personal · juego en el navegador",
      en: "Personal project · browser game",
    },
    summary: {
      es: "Un juego de física en el que se apunta como con una honda, los planetas curvan la trayectoria y la pelota cae en espiral en un agujero negro.",
      en: "A physics game where you aim like a slingshot, planets bend the shot and the ball spirals into a black hole.",
    },
    problem: {
      es: "El objetivo era un proyecto comprensible en segundos y respaldado por ingeniería sólida: física propia, determinista y probada.",
      en: "The goal was a project anyone understands in seconds, backed by solid engineering: hand-written, deterministic, tested physics.",
    },
    built: [
      {
        es: "Motor de física propio: gravedad de varios cuerpos, colisiones con rebote y fricción, paso fijo de 120 Hz.",
        en: "My own physics engine: n-body gravity, collisions with bounce and friction, fixed 120 Hz step.",
      },
      {
        es: "Simulación determinista: el mismo tiro termina igual en cualquier dispositivo, y la vista previa usa exactamente la misma física.",
        en: "Deterministic simulation: the same shot ends the same on any device, and the preview uses the exact same physics.",
      },
      {
        es: "Un solver que busca tiros y prueba en CI que cada nivel se puede ganar dentro del par.",
        en: "A solver that searches shots and proves in CI that every level can be won within par.",
      },
      {
        es: "Capas con reglas de importación verificadas por ESLint: la física nunca toca el navegador.",
        en: "Layers with import rules enforced by ESLint: the physics never touches the browser.",
      },
    ],
    decisions: [
      {
        title: { es: "Sin motor de juegos", en: "No game engine" },
        body: {
          es: "Canvas 2D y física escrita a mano: el núcleo del proyecto queda visible y testeado.",
          en: "Canvas 2D and hand-written physics: the core of the project stays visible and tested.",
        },
      },
      {
        title: { es: "Euler semi-implícito", en: "Semi-implicit Euler" },
        body: {
          es: "Un integrador simpléctico mantiene estables las órbitas, mientras que Euler explícito las vuelve inestables.",
          en: "A symplectic integrator keeps orbits stable, whereas explicit Euler makes them unstable.",
        },
      },
      {
        title: {
          es: "Niveles probados por un solver",
          en: "Levels proven by a solver",
        },
        body: {
          es: "Si un cambio en la física vuelve imposible un nivel, falla el build.",
          en: "If a physics change makes a level impossible, the build fails.",
        },
      },
    ],
    architecture: [
      {
        label: { es: "Interfaz", en: "UI" },
        items: [
          { es: "Entrada", en: "Input" },
          { es: "Pantallas", en: "Screens" },
          { es: "Progreso", en: "Progress" },
        ],
      },
      {
        label: { es: "Render", en: "Render" },
        items: ["Canvas 2D", { es: "Cámara", en: "Camera" }],
      },
      {
        label: { es: "Juego", en: "Game" },
        items: [
          { es: "Niveles", en: "Levels" },
          { es: "Tiros", en: "Shots" },
          { es: "Puntaje", en: "Scoring" },
          "Solver",
        ],
      },
      {
        label: { es: "Motor", en: "Engine" },
        items: [
          { es: "Gravedad", en: "Gravity" },
          { es: "Colisiones", en: "Collisions" },
          { es: "Paso fijo", en: "Fixed step" },
        ],
      },
    ],
    results: [
      {
        value: "61",
        label: {
          es: "tests, incluida la órbita estable",
          en: "tests, including a stable orbit",
        },
      },
      {
        value: "10",
        label: {
          es: "niveles con solución verificada en CI",
          en: "levels with a solution verified in CI",
        },
      },
      {
        value: "0",
        label: {
          es: "dependencias en tiempo de ejecución",
          en: "runtime dependencies",
        },
      },
    ],
    learned: {
      es: "Que el determinismo es una decisión de diseño: con paso fijo, la vista previa, el solver y los tests son la misma física.",
      en: "That determinism is a design decision: with a fixed step, the preview, the solver and the tests are the same physics.",
    },
    stack: ["typescript", "vite", "vitest", "actions"],
    shots: [
      {
        src: "/projects/blackhole-aim.png",
        url: "black-hole-in-one",
        alt: {
          es: "Apuntando: la línea punteada muestra la trayectoria",
          en: "Aiming: the dotted line shows the trajectory",
        },
      },
      {
        src: "/projects/blackhole-flight.png",
        url: "black-hole-in-one",
        alt: {
          es: "La pelota en vuelo con su estela",
          en: "The ball in flight with its trail",
        },
      },
      {
        src: "/projects/blackhole-menu.png",
        url: "black-hole-in-one",
        alt: {
          es: "Selección de niveles con estrellas",
          en: "Level select with stars",
        },
      },
    ],
    repo: "https://github.com/paulaferreyra24/black-hole-in-one",
    live: null,
  },
  {
    slug: "cs2-skins",
    name: "CS2 Skins",
    color: "#38bdf8",
    year: "2026",
    tagline: {
      es: "¿Se puede predecir el precio de un skin el día de su lanzamiento?",
      en: "Can you predict a skin's price on release day?",
    },
    role: {
      es: "Ciencia de datos · UTN · equipo de 7",
      en: "Data science · UTN · team of 7",
    },
    summary: {
      es: "Pipeline de datos y modelos para estimar en qué percentil de precio va a quedar un skin con los datos del día de lanzamiento.",
      en: "A data pipeline and models to estimate which price percentile a skin will land in, using launch-day data only.",
    },
    problem: {
      es: "Los precios del mercado de Steam dependen de factores que se conocen el día del lanzamiento. La pregunta era si alcanzan para anticiparlo.",
      en: "Steam market prices depend on factors known on launch day. The question was whether they are enough to anticipate it.",
    },
    built: [
      {
        es: "Pipeline en Airflow de 7 tareas: descarga, limpieza por capas, unión y validación, con reporte de calidad.",
        en: "A 7-task Airflow pipeline: download, layered cleaning, joins and validation, with a quality report.",
      },
      {
        es: "Análisis exploratorio con hipótesis y comparación de 4 familias de modelos con validación temporal.",
        en: "Exploratory analysis with hypotheses and a comparison of 4 model families with time-based validation.",
      },
    ],
    decisions: [
      {
        title: { es: "Validación temporal", en: "Time-based validation" },
        body: {
          es: "Separar por colección y fecha evita que el modelo “vea el futuro”.",
          en: "Splitting by collection and date keeps the model from “seeing the future”.",
        },
      },
    ],
    architecture: [
      {
        label: { es: "Fuentes", en: "Sources" },
        items: [{ es: "Catálogo", en: "Catalog" }, "Steam"],
      },
      {
        label: { es: "Pipeline", en: "Pipeline" },
        items: ["Airflow", { es: "Validación", en: "Validation" }],
      },
      {
        label: { es: "Análisis", en: "Analysis" },
        items: ["EDA", { es: "Modelos", en: "Models" }],
      },
    ],
    results: [
      {
        value: "7",
        label: { es: "tareas en el pipeline", en: "pipeline tasks" },
      },
      {
        value: "4",
        label: {
          es: "familias de modelos comparadas",
          en: "model families compared",
        },
      },
    ],
    learned: {
      es: "Que en datos el diseño de la validación importa tanto como el modelo.",
      en: "That in data work, how you validate matters as much as the model.",
    },
    stack: ["python", "airflow", "sklearn", "docker"],
    shots: [
      {
        src: "/projects/cs2-app.png",
        url: "franmanuel55.github.io/CS_Skins_app",
        alt: {
          es: "Aplicación del proyecto: precios de skins del AK-47 de más barato a más caro",
          en: "The project's app: AK-47 skin prices from cheapest to most expensive",
        },
      },
    ],
    repo: "https://github.com/FranManuel55/CS_Skins_app",
    live: "https://franmanuel55.github.io/CS_Skins_app/",
  },
];

export const projectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);
