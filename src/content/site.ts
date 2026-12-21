import type { T } from "@/i18n";

/** Personal data and links. */
export const profile = {
  name: "Paula Ferreyra",
  location: { es: "Mendoza, Argentina", en: "Mendoza, Argentina" } satisfies T,
  email: "paulaferreyra.dev@gmail.com",
  github: "https://github.com/paulaferreyra24",
  linkedin:
    "https://www.linkedin.com/in/paula-antonella-ferreyra-879983236/" as
      string | null,
  // Built from cv/cv.es.html and cv/cv.en.html; null shows "CV coming soon".
  cv: {
    es: "/cv/Paula-Ferreyra-CV.pdf",
    en: "/cv/Paula-Ferreyra-CV-en.pdf",
  } as { es: string; en: string } | null,
  portfolioRepo: "https://github.com/paulaferreyra24/portfolio" as
    string | null,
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
    lead: { es: "Desarrollo software con", en: "Building software with" },
    outcome: { es: "criterio de ingeniería.", en: "engineering rigor." },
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
    hint: {
      es: "Pasá el mouse · hacé clic para enviar un pedido",
      en: "Hover to connect · click to send a request",
    },
  },
  stack: {
    title: { es: "Tecnologías", en: "Technologies" },
    heading: {
      es: "Elegí un proyecto y mirá con qué lo construí.",
      en: "Pick a project and see what it's built with.",
    },
    all: { es: "Todas", en: "All" },
    technologies: { es: "tecnologías", en: "technologies" },
    hint: {
      es: "Tocá o pasá el mouse por una tecnología para ver en qué proyectos la usé.",
      en: "Tap or hover a technology to see which projects use it.",
    },
    notInProjects: { es: "Cursos", en: "Courses" },
    groups: [
      {
        name: { es: "Frontend", en: "Frontend" },
        items: ["typescript", "react", "nextjs", "angular", "tailwind", "vite"],
      },
      {
        name: { es: "Backend", en: "Backend" },
        items: [
          "python",
          "fastapi",
          "java",
          "springboot",
          "nodejs",
          "fastify",
          "express",
          "celery",
          "zod",
          "mercadopago",
        ],
      },
      {
        name: { es: "Datos", en: "Data" },
        items: ["postgresql", "redis", "flyway", "airflow", "sklearn"],
      },
      {
        name: { es: "Calidad y entrega", en: "Quality and delivery" },
        items: ["pytest", "vitest", "junit5", "docker", "actions"],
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
    liveWakes: {
      es: "Plan gratuito: si nadie lo usó hace un rato, tarda hasta un minuto en arrancar.",
      en: "Free plan: if nobody used it for a while, it takes up to a minute to start.",
    },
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
          es: "Certificación JavaScript Algorithms (freeCodeCamp).",
          en: "JavaScript Algorithms certification (freeCodeCamp).",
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
        when: "2025",
        what: {
          es: "Desarrollo freelance: aplicación web completa para una cafetería, con reservas, tarjetas de regalo y un panel para administrarlas.",
          en: "Freelance development: full web application for a café, with bookings, gift cards and a dashboard to manage them.",
        },
      },
      {
        when: "2026",
        what: {
          es: "Proyecto final CheatSheet: QA, Scrum Master y análisis funcional en un equipo de 6, con GitFlow e integración continua.",
          en: "CheatSheet final-year project: QA, Scrum Master and functional analysis in a team of 6, using GitFlow and continuous integration.",
        },
      },
      {
        when: "2026",
        what: {
          es: "Desarrollo de Pulso, Abacus, Trama y Black Hole in One, desde la concepción hasta el despliegue, con decisiones de arquitectura documentadas.",
          en: "Built Pulso, Abacus, Trama and Black Hole in One, from concept to deployment, with documented architecture decisions.",
        },
      },
      {
        when: { es: "Hoy", en: "Now" },
        what: {
          es: "Cursado completo; restan dos exámenes finales y las prácticas profesionales. Egreso estimado: mayo de 2027.",
          en: "All coursework completed; two final exams and the professional internship remaining. Expected graduation: May 2027.",
        },
      },
    ],
  },
  contact: {
    eyebrow: { es: "Contacto", en: "Contact" },
    title: {
      es: "¿Buscan a alguien que entienda el sistema completo?",
      en: "Looking for someone who understands the whole system?",
    },
    body: {
      es: "Busco mi primer trabajo en tecnología: desarrollo de software, QA y testing, análisis funcional o bases de datos. Pueden contactarme por email; tengo disponibilidad inmediata y estoy en Mendoza, abierta a trabajar en modalidad presencial, híbrida o remota.",
      en: "I am looking for my first job in tech: software development, QA and testing, functional analysis or databases. You can reach me by email; I'm available to start right away and based in Mendoza, open to on-site, hybrid or remote work.",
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
