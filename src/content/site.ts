import type { T } from "@/i18n";

/** Personal data and links. Fill the TODOs before publishing. */
export const profile = {
  name: "Paula Ferreyra",
  location: { es: "Mendoza, Argentina", en: "Mendoza, Argentina" } satisfies T,
  email: "paulaferreyra.dev@gmail.com",
  github: "https://github.com/paulaferreyra24",
  linkedin: null as string | null, // TODO: LinkedIn profile URL
  cv: null as string | null, // TODO: URL of the CV PDF
  portfolioRepo: null as string | null, // TODO: once the portfolio is on GitHub
};

export const copy = {
  nav: {
    approach: { es: "Enfoque", en: "Approach" },
    projects: { es: "Proyectos", en: "Projects" },
    journey: { es: "Trayectoria", en: "Journey" },
    contact: { es: "Contacto", en: "Contact" },
  },
  hero: {
    badge: { es: "Disponible para trabajar", en: "Open to work" },
    hello: { es: "Hola, soy Paula.", en: "Hi, I'm Paula." },
    lineA: { es: "Diseño sistemas", en: "I design systems" },
    lineB: { es: "y los construyo", en: "and build them" },
    lineC: { es: "de punta a punta.", en: "end to end." },
    summary: {
      es: "Estudiante avanzada de Ingeniería en Sistemas de Información. Trabajo el ciclo completo de un sistema: entender el problema, modelar los datos, decidir la arquitectura, construirlo y probar que hace lo que tiene que hacer.",
      en: "Advanced Information Systems Engineering student. I work across the whole life of a system: understanding the problem, modelling the data, choosing the architecture, building it and proving it does what it should.",
    },
    ctaProjects: { es: "Ver proyectos", en: "See projects" },
    ctaCv: { es: "Descargar CV", en: "Download CV" },
    cvSoon: { es: "CV próximamente", en: "CV coming soon" },
    role: {
      es: "Ingeniería en Sistemas · Full Stack",
      en: "Systems Engineering · Full Stack",
    },
  },
  stats: {
    title: { es: "En números", en: "By the numbers" },
    items: [
      {
        value: "225",
        label: { es: "tests automatizados", en: "automated tests" },
      },
      {
        value: "9",
        label: {
          es: "decisiones de arquitectura documentadas",
          en: "documented architecture decisions",
        },
      },
      {
        value: "3",
        label: {
          es: "proyectos con CI en cada cambio",
          en: "projects with CI on every change",
        },
      },
      {
        value: "12",
        label: {
          es: "módulos en el sistema de mi proyecto final",
          en: "modules in my final-year system",
        },
      },
    ],
  },
  stack: {
    title: { es: "Tecnologías", en: "Technologies" },
    groups: [
      {
        name: { es: "Frontend", en: "Frontend" },
        items: ["typescript", "react", "nextjs", "tailwind"],
      },
      {
        name: { es: "Backend", en: "Backend" },
        items: ["python", "fastapi", "nodejs", "express"],
      },
      {
        name: { es: "Datos", en: "Data" },
        items: ["postgresql", "redis", "airflow", "sklearn"],
      },
      {
        name: { es: "Calidad y entrega", en: "Quality and delivery" },
        items: ["pytest", "vitest", "docker", "actions"],
      },
    ],
  },
  approach: {
    eyebrow: { es: "Enfoque", en: "Approach" },
    title: { es: "Ingeniería,", en: "Engineering," },
    titleMuted: { es: "no solo código.", en: "not just code." },
    intro: {
      es: "Programar es una de seis etapas. En el proyecto final de la carrera trabajé en todas: desde entender el negocio hasta dejar el sistema listo para que lo use alguien que no lo construyó.",
      en: "Writing code is one of six stages. In my final-year project I worked on all of them: from understanding the business to leaving the system ready for someone who did not build it.",
    },
    steps: [
      {
        phase: { es: "Relevamiento", en: "Discovery" },
        what: {
          es: "Entender el negocio y el problema antes de proponer una solución.",
          en: "Understand the business and the problem before proposing a solution.",
        },
        artifacts: [
          { es: "Historias de usuario", en: "User stories" },
          { es: "Criterios de aceptación", en: "Acceptance criteria" },
        ],
      },
      {
        phase: { es: "Modelado", en: "Modelling" },
        what: {
          es: "Traducir el negocio en entidades, reglas y relaciones.",
          en: "Turn the business into entities, rules and relationships.",
        },
        artifacts: [
          { es: "DER", en: "ER model" },
          { es: "Bounded contexts", en: "Bounded contexts" },
        ],
      },
      {
        phase: { es: "Arquitectura", en: "Architecture" },
        what: {
          es: "Decidir cómo se divide el sistema y cómo se comunican sus partes.",
          en: "Decide how the system splits and how its parts talk.",
        },
        artifacts: [
          { es: "Hexagonal", en: "Hexagonal" },
          { es: "ADRs", en: "ADRs" },
        ],
      },
      {
        phase: { es: "Construcción", en: "Building" },
        what: {
          es: "Implementar con control de versiones, revisión de código y tests.",
          en: "Build with version control, code review and tests.",
        },
        artifacts: [
          { es: "GitFlow", en: "GitFlow" },
          { es: "Pull requests", en: "Pull requests" },
          { es: "CI", en: "CI" },
        ],
      },
      {
        phase: { es: "Verificación", en: "Verification" },
        what: {
          es: "Probar que cada requerimiento se cumple, en el entorno real.",
          en: "Prove every requirement holds, in the real environment.",
        },
        artifacts: [
          { es: "Casos de prueba", en: "Test cases" },
          { es: "Matriz de trazabilidad", en: "Traceability matrix" },
        ],
      },
      {
        phase: { es: "Implementación", en: "Rollout" },
        what: {
          es: "Planificar la puesta en marcha y acompañar a quienes lo usan.",
          en: "Plan the go-live and support the people who use it.",
        },
        artifacts: [
          { es: "Plan de implementación", en: "Rollout plan" },
          { es: "Manual de usuario", en: "User manual" },
        ],
      },
    ],
  },
  projects: {
    eyebrow: { es: "Proyectos", en: "Projects" },
    title: { es: "Qué construí", en: "What I built" },
    titleMuted: { es: "y cómo funciona.", en: "and how it works." },
    caseStudy: { es: "Ver caso de estudio", en: "Read the case study" },
    repo: { es: "Código", en: "Code" },
    live: { es: "Ver en vivo", en: "Live" },
    privateRepo: {
      es: "Repositorio privado (proyecto de cátedra)",
      en: "Private repository (university project)",
    },
  },
  journey: {
    eyebrow: { es: "Trayectoria", en: "Journey" },
    title: { es: "Formación y experiencia", en: "Education and experience" },
    items: [
      {
        when: "2020",
        what: {
          es: "Inicio de Ingeniería en Sistemas de Información en la UTN, Facultad Regional Mendoza.",
          en: "Started Information Systems Engineering at UTN, Mendoza Regional Faculty.",
        },
      },
      {
        when: "2022",
        what: {
          es: "Desarrollo freelance: diseño de la base de datos de una academia de gimnasia. Certificación Full Stack (Egg).",
          en: "Freelance development: database design for a gymnastics academy. Full Stack certification (Egg).",
        },
      },
      {
        when: "2023",
        what: {
          es: "Desarrollo freelance: aplicación web completa para una cafetería, con reservas y gestión de menú. Certificación JavaScript Algorithms (freeCodeCamp).",
          en: "Freelance development: full web application for a café, with bookings and menu management. JavaScript Algorithms certification (freeCodeCamp).",
        },
      },
      {
        when: "2024",
        what: {
          es: "Certificaciones Meta Front-End Developer y Google Cloud Fundamentals (Coursera).",
          en: "Meta Front-End Developer and Google Cloud Fundamentals certifications (Coursera).",
        },
      },
      {
        when: "2026",
        what: {
          es: "Proyecto final CheatSheet: análisis funcional, QA y desarrollo en un equipo con GitFlow e integración continua.",
          en: "CheatSheet final-year project: functional analysis, QA and development in a team using GitFlow and continuous integration.",
        },
      },
      {
        when: "2026",
        what: {
          es: "Desarrollo de Pulso y Black Hole in One, desde la concepción hasta el despliegue, con decisiones de arquitectura documentadas.",
          en: "Built Pulso and Black Hole in One, from concept to deployment, with documented architecture decisions.",
        },
      },
      {
        when: { es: "Hoy", en: "Now" },
        what: {
          es: "Cursado completo; restan dos exámenes finales y las prácticas profesionales.",
          en: "All coursework completed; two final exams and the professional internship remaining.",
        },
      },
    ],
  },
  contact: {
    eyebrow: { es: "Contacto", en: "Contact" },
    title: {
      es: "¿Buscan una desarrolladora que comprenda el sistema completo?",
      en: "Looking for a developer who understands the whole system?",
    },
    body: {
      es: "Busco mi primera posición como desarrolladora. Pueden contactarme por email para conversar sobre oportunidades.",
      en: "I am looking for my first role as a developer. Please reach out by email to discuss opportunities.",
    },
  },
  footer: {
    made: {
      es: "Hecho con Next.js, Tailwind y Motion.",
      en: "Built with Next.js, Tailwind and Motion.",
    },
    source: { es: "Código del sitio", en: "Site source" },
  },
  caseStudy: {
    back: { es: "Todos los proyectos", en: "All projects" },
    problem: { es: "El problema", en: "The problem" },
    built: { es: "Qué hice", en: "What I did" },
    decisions: { es: "Decisiones clave", en: "Key decisions" },
    architecture: { es: "Arquitectura", en: "Architecture" },
    gallery: { es: "Capturas", en: "Screenshots" },
    results: { es: "Resultados", en: "Results" },
    stack: { es: "Tecnologías", en: "Technologies" },
    learned: { es: "Qué aprendí", en: "What I learned" },
    next: { es: "Siguiente proyecto", en: "Next project" },
  },
} as const;
