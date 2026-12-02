export const perfil = {
  nombre: "Paula Ferreyra",
  rol: "Ingeniería en Sistemas · Desarrollo Full Stack",
  ubicacion: "Mendoza, Argentina",
  email: "paulaferreyra.dev@gmail.com",
  github: "https://github.com/P4ul4f",
  linkedin: "#", // COMPLETAR
  cv: "#", // COMPLETAR: link al PDF del CV
  resumen:
    "Estudiante avanzada de Ingeniería en Sistemas de Información. Trabajo el ciclo completo de un sistema: entender el problema, relevar requerimientos, modelar los datos, definir la arquitectura, construirlo y probar que hace lo que tiene que hacer.",
  estudios:
    "Ingeniería en Sistemas de Información · UTN Mendoza · cursado completo, restan 2 finales y la PPS",
};

export const stack: { grupo: string; items: string[] }[] = [
  { grupo: "Análisis y diseño", items: ["Historias de usuario", "UML", "DER", "DDD"] },
  { grupo: "Arquitectura", items: ["Hexagonal", "APIs REST", "Monolito modular", "Eventos"] },
  { grupo: "Desarrollo", items: ["TypeScript", "React", "Next.js", "Python", "FastAPI", "Node.js"] },
  { grupo: "Datos y calidad", items: ["PostgreSQL", "Redis", "Airflow", "Pytest", "Vitest", "Docker"] },
];

export const ciclo: { fase: string; que: string; artefactos: string[] }[] = [
  {
    fase: "Relevamiento",
    que: "Entender el negocio y el problema antes de proponer una solución.",
    artefactos: ["Historias de usuario", "Criterios de aceptación"],
  },
  {
    fase: "Modelado",
    que: "Traducir el negocio en entidades, reglas y relaciones.",
    artefactos: ["DER", "Bounded contexts", "Reglas de negocio"],
  },
  {
    fase: "Arquitectura",
    que: "Decidir cómo se divide el sistema y cómo se comunican sus partes.",
    artefactos: ["Arquitectura hexagonal", "12 módulos", "Integraciones"],
  },
  {
    fase: "Construcción",
    que: "Implementar con control de versiones, revisión de código y tests.",
    artefactos: ["GitFlow", "Pull requests", "CI"],
  },
  {
    fase: "Verificación",
    que: "Probar que cada requerimiento se cumple, en el entorno real.",
    artefactos: ["Casos de prueba", "Matriz de trazabilidad", "Staging"],
  },
  {
    fase: "Implementación",
    que: "Planificar la puesta en marcha y acompañar a quienes lo usan.",
    artefactos: ["Plan de implementación", "Manual de usuario"],
  },
];

export type Proyecto = {
  id: string;
  nombre: string;
  bajada: string;
  rol: string;
  problema: string;
  hice: string[];
  stack: string[];
  flujo: string[];
  links: { label: string; href: string }[];
};

export const proyectos: Proyecto[] = [
  {
    id: "cheatsheet",
    nombre: "CheatSheet",
    bajada: "Facturación, cobranzas y agenda automatizadas para PyMEs",
    rol: "Análisis funcional, QA y desarrollo · Proyecto final UTN · equipo",
    problema:
      "Las PyMEs argentinas cobran por WhatsApp y concilian a mano. CheatSheet genera links de pago, confirma los cobros solos y factura en ARCA.",
    hice: [
      "Diseñé un modelo de orquestación híbrida: la IA interpreta datos no estructurados y un motor de reglas determinista ejecuta.",
      "Verifiqué los requerimientos del módulo de Cobros con casos de prueba y una matriz de trazabilidad.",
      "Validé en staging el flujo real: cobro, pago, webhook firmado con HMAC e idempotencia ante reenvíos.",
      "Encontré y corregí 4 bugs en frontend y backend, uno de ellos dejaba links de pago viejos activos en MercadoPago.",
      "Escribí partes del plan de implementación (carga inicial y comunicación) y del manual de usuario.",
    ],
    stack: ["FastAPI", "PostgreSQL", "Redis", "Celery", "Next.js", "TypeScript", "Docker"],
    flujo: ["Panel", "API", "MercadoPago", "Webhook", "Cobro"],
    links: [{ label: "Ver la app", href: "https://cheatsheet-panel.onrender.com" }],
  },
  {
    id: "gastotrack",
    nombre: "GastoTrack",
    bajada: "Gestor de gastos personales con presupuesto por categoría",
    rol: "Proyecto personal",
    problema:
      "Saber en qué se va la plata del mes sin planillas: categorías con presupuesto, ingresos y un dashboard que compara meses.",
    hice: [
      "API REST en FastAPI con autenticación JWT.",
      "Dashboard con gráficos por categoría y avance contra presupuesto.",
    ],
    stack: ["React", "Vite", "Tailwind", "FastAPI", "PostgreSQL"],
    flujo: ["React", "FastAPI", "JWT", "PostgreSQL"],
    links: [{ label: "Repositorio", href: "https://github.com/P4ul4f/GastoTrack" }],
  },
  {
    id: "jobtracker",
    nombre: "Job Tracker",
    bajada: "Seguimiento de postulaciones laborales",
    rol: "Proyecto personal",
    problema:
      "Ordenar una búsqueda laboral: en qué etapa está cada postulación, con filtros, búsqueda y estadísticas.",
    hice: [
      "CRUD completo con login (JWT y bcrypt).",
      "API en Express sobre PostgreSQL serverless en Neon.",
    ],
    stack: ["React", "Express", "PostgreSQL", "JWT"],
    flujo: ["React", "Express", "Neon"],
    links: [],
  },
  {
    id: "cs2",
    nombre: "CS2 Skins",
    bajada: "¿Se puede predecir el precio de un skin el día que sale?",
    rol: "Ciencia de datos · UTN · equipo de 7",
    problema:
      "Estimar en qué percentil de precio va a quedar un skin solo con los datos del día de lanzamiento.",
    hice: [
      "Pipeline en Airflow de 7 tareas: descarga, limpieza, unión y validación de datos.",
      "Comparación de 4 familias de modelos con validación temporal.",
    ],
    stack: ["Python", "Airflow", "scikit-learn", "Docker"],
    flujo: ["Steam", "Airflow", "Dataset", "Modelo"],
    links: [{ label: "Repositorio", href: "https://github.com/FranManuel55/CS_Skins_app" }],
  },
];
