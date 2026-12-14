export type ResumeExperience = {
  slug: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
};

export type ResumeOssProject = {
  name: string;
  description: string;
  url?: string;
};

export type ResumeEducation = {
  school: string;
  degree: string;
};

export type AiInterestStatus =
  | "Learning"
  | "Building"
  | "Experimenting"
  | "Exploring";

export type AiInterestTopic = {
  id: string;
  title: string;
  description: string;
  status: AiInterestStatus;
};

export type ResumeNavItem = {
  id: string;
  label: string;
};

export type FeaturedProject = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  experienceAnchor: string;
  icon: "layers" | "chart" | "shield";
};

export type AboutBadge = {
  label: string;
  icon: "network" | "layers" | "zap" | "boxes" | "globe" | "shield";
};

export const resume = {
  name: "Reza Soltani",
  title:
    "Senior Software Engineer | Node.js, Go & Distributed Systems",
  contact: {
    email: "itsrezasoltani@gmail.com",
    linkedin: "https://linkedin.com/in/reza-soltani",
    github: "https://github.com/itsrezasoltani",
  },
  hero: {
    label: "Senior Software Engineer",
    headlineParts: [
      { text: "I design and build ", accent: false },
      { text: "scalable systems", accent: true },
      { text: " powered by ", accent: false },
      { text: "AI", accent: true },
      { text: ".", accent: false },
    ],
    description:
      "Building reliable financial backends, event-driven microservices, and AI-ready platforms in Node.js and Go.",
    techTags: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "Golang",
      "PostgreSQL",
      "Redis",
      "Kafka",
      "Docker",
      "Kubernetes",
    ],
    aiTechTags: [
      "LLM APIs",
      "LangChain",
      "OpenAI API",
      "Vector DBs",
    ],
  },
  about: {
    title: "I build backend systems that scale.",
    description:
      "Highly skilled Senior Software Engineer, specializing in backend development and system architecture. Expertise in designing scalable, maintainable, and high-performance solutions using DDD, Hexagonal Architecture, and Microservices.",
    educationNote:
      "Master's Degree in Intelligent Simulator Design — University of Tabriz",
    badges: [
      { label: "Distributed Systems", icon: "network" },
      { label: "Hexagonal Architecture", icon: "layers" },
      { label: "Event-Driven Design", icon: "zap" },
      { label: "DDD & CQRS", icon: "boxes" },
      { label: "Remote", icon: "globe" },
      { label: "Production Reliability", icon: "shield" },
    ] satisfies AboutBadge[],
  },
  featuredProjects: [
    {
      id: "saas-platform",
      title: "Wallet Ledger & Payments Platform",
      description:
        "Built the financials core for an insurance marketplace—ledger-style wallet movements, multi-IPG checkout, and a reliable refund pipeline with idempotent settlement.",
      technologies: ["NestJS", "PostgreSQL", "Kafka", "BullMQ", "Redis", "Golang"],
      experienceAnchor: "daal",
      icon: "layers",
    },
    {
      id: "oms-trading",
      title: "Trading Platform (OMS)",
      description:
        "Built core features for an OMS trading platform and admin dashboard with clean domain boundaries, containerized deployments, and real-time data flows.",
      technologies: ["Node.js", "Kubernetes", "PostgreSQL"],
      experienceAnchor: "xaniis",
      icon: "chart",
    },
    {
      id: "identity-service",
      title: "Identity Service",
      description:
        "Integrated LDAP, OIDC, and Keycloak for scalable authentication across multiple ownCloud instances with SCIM REST API endpoints.",
      technologies: ["Keycloak", "OIDC", "TypeScript"],
      experienceAnchor: "ponder-source",
      icon: "shield",
    },
  ] satisfies FeaturedProject[],
  aiSection: {
    label: "AI & Intelligent Systems",
    title: "Expanding into AI — from a backend engineer's perspective",
    description:
      "My core expertise is backend and distributed systems. I am actively learning and building with modern AI tooling — applying the same engineering discipline I use for microservices to LLM applications, retrieval pipelines, and intelligent APIs.",
    topics: [
      {
        id: "llm-apps",
        title: "LLM Applications",
        description:
          "Designing production-minded apps that integrate large language models with reliable APIs, guardrails, and observability.",
        status: "Building",
      },
      {
        id: "agents",
        title: "AI Agents",
        description:
          "Exploring agent workflows, tool use, and orchestration patterns for automating complex backend tasks.",
        status: "Experimenting",
      },
      {
        id: "rag",
        title: "RAG",
        description:
          "Retrieval-augmented generation pipelines that connect domain knowledge to LLMs with clean data boundaries.",
        status: "Learning",
      },
      {
        id: "mcp",
        title: "MCP (Model Context Protocol)",
        description:
          "Investigating how MCP enables structured tool and context sharing between AI models and backend services.",
        status: "Exploring",
      },
      {
        id: "vector-db",
        title: "Vector Databases",
        description:
          "Embedding storage, similarity search, and indexing strategies for semantic retrieval at scale.",
        status: "Learning",
      },
      {
        id: "semantic-search",
        title: "Semantic Search",
        description:
          "Building search experiences powered by embeddings rather than keyword matching alone.",
        status: "Building",
      },
      {
        id: "ai-apis",
        title: "AI APIs",
        description:
          "Integrating OpenAI and other model providers into backend services with retries, caching, and cost control.",
        status: "Building",
      },
      {
        id: "prompt-eng",
        title: "Prompt Engineering",
        description:
          "Crafting reliable prompts, system instructions, and structured outputs for consistent model behavior.",
        status: "Learning",
      },
      {
        id: "ai-eval",
        title: "AI Evaluation",
        description:
          "Measuring output quality, latency, and regression risk as AI features evolve in production.",
        status: "Exploring",
      },
      {
        id: "ai-infra",
        title: "AI Infrastructure",
        description:
          "Connecting AI workloads to the same infra I already work with — containers, queues, caches, and CI/CD.",
        status: "Building",
      },
    ] satisfies AiInterestTopic[],
  },
  summary:
    "**Senior Software Engineer** focused on **financial systems**, **event-driven microservices**, and **platform reliability**. Designs money-path services with **DDD**, **Hexagonal Architecture**, **CQRS**, and Clean Architecture—wallets, checkout, payments, refunds, and notifications. Ships production backends in **Node.js**, **NestJS**, and **Go**, with **PostgreSQL**, **Kafka**, **BullMQ**, **Redis**, and **GitLab CI/CD**. Proven at hardening idempotent settlement, multi-IPG integrations, and NestJS E2E harnesses with Vitest and Testcontainers. Mentors engineers, improves architecture boundaries, and keeps distributed systems observable and deployable.",
  skills: {
    backend: [
      "Node.js",
      "NestJS",
      "Golang",
      "chi",
      "Express.js",
      "REST APIs",
      "WebSockets",
    ],
    frontend: ["React.js", "Next.js", "Tanstack", "Tailwind CSS"],
    databases: ["PostgreSQL", "sqlc", "goose", "pgx", "MongoDB", "Redis"],
    architecture: [
      "Microservices",
      "Distributed Systems",
      "DDD",
      "Hexagonal",
      "Clean Architecture",
      "CQRS",
      "Event-Driven",
    ],
    messaging: ["Kafka", "BullMQ", "RabbitMQ"],
    devops: [
      "Docker",
      "Kubernetes",
      "Nginx",
      "Caddy",
      "GitLab CI/CD",
      "Github Actions",
    ],
    performance: ["Caching", "Load Balancing", "Reverse Proxy", "Profiling"],
    testing: [
      "Unit Testing",
      "E2E Testing",
      "Vitest",
      "Testcontainers",
      "API Security",
      "OAuth",
      "Keycloak",
    ],
    programming: ["JavaScript", "TypeScript", "Golang", "Bash", "Linux", "Git"],
  },
  experience: [
    {
      slug: "daal",
      company: "Daal",
      role: "Senior Software Engineer",
      period: "Feb 2024 – Present",
      location: "Remote",
      summary:
        "Financials and notifications—wallets, checkout, payments, refunds, SMS.",
      highlights: [
        "**DDD** / **Hexagonal** / **CQRS** across financials, gateway, and multi-tenant sellers.",
        "**Wallets**: ledger-style journal + **idempotency**—no double-posts under retries.",
        "**Refund engine** (outbox, backoff retries)—failed/stuck refunds down nearly **100%**.",
        "Checkout/invoices + shared **IPG** adapters—**~60%** faster gateway onboarding.",
        "**Go** notifications rewrite after Nest SMS load issues.",
        "**Vitest**/Testcontainers E2E for money paths.",
      ],
      technologies: [
        "Node.js",
        "NestJS",
        "Golang",
        "sqlc",
        "DDD",
        "Hexagonal",
        "CQRS",
        "PostgreSQL",
        "Kafka",
        "BullMQ",
        "Docker",
        "Vitest",
        "Testcontainers",
      ],
    },
    {
      slug: "ponder-source",
      company: "Stichting Ponder Source",
      role: "Software Engineer",
      period: "Jan 2023 – Feb 2024",
      location: "Remote",
      summary: "Identity integrations and Solid Pod data modules.",
      highlights: [
        "**Solid Data Modules**—JS/TS libraries for Solid Pod RDF read/write.",
        "**Keycloak** / **OIDC** / **LDAP** auth across multiple ownCloud instances.",
        "**SCIM REST API** endpoints with **100%** unit test coverage.",
        "**Turborepo** monorepo—build times down **~40%**.",
        "Automated **TLS** / reverse proxy setups—deploy time down **~80%**.",
      ],
      technologies: ["Node.js", "TypeScript", "Nginx", "Docker", "Keycloak"],
    },
    {
      slug: "xaniis",
      company: "Xaniis",
      role: "Software Engineer",
      period: "Feb 2021 – Feb 2023",
      location: "Remote",
      summary: "OMS trading platform, Hexagonal Architecture, K8s deployments.",
      highlights: [
        "**Hexagonal Architecture**—clean domain boundaries, more testable services.",
        "**Docker** / **Kubernetes**—standardized deploys, less release friction.",
        "**OMS** + **Admin Dashboard**—core trading and ops features.",
        "**React** / **Next.js** / **TanStack Query**—reusable UI and state patterns.",
        "Mentorship via reviews and architecture guidance.",
      ],
      technologies: [
        "Node.js",
        "Kubernetes",
        "Docker",
        "Nginx",
        "PostgreSQL",
        "RabbitMQ",
        "Redis",
      ],
    },
    {
      slug: "tarnamagostar",
      company: "Tarnamagostar",
      role: "Backend Developer",
      period: "Jun 2020 – Jan 2021",
      location: "Remote",
      summary: "NestJS microservices, RabbitMQ, Redis, GitLab CI/CD.",
      highlights: [
        "**NestJS** microservices for high-concurrency workloads.",
        "**RabbitMQ** messaging—inter-service latency down **~30%**.",
        "**GitLab CI/CD**—automated build, test, deploy.",
        "**Redis** caching—responsiveness up **~50%**.",
        "**Winston** / **ELK**—logging and monitoring.",
      ],
      technologies: [
        "Node.js",
        "NestJS",
        "RabbitMQ",
        "Docker",
        "CI/CD",
        "TypeScript",
        "ELK Stack",
      ],
    },
    {
      slug: "citek",
      company: "CITEK",
      role: "Backend Developer",
      period: "Jan 2019 – May 2020",
      location: "Remote",
      summary: "REST APIs, RBAC, MongoDB, Docker.",
      highlights: [
        "**REST APIs** (Node.js / Express)—5+ applications.",
        "**MongoDB** indexing—backend performance up **~40%**.",
        "**RBAC** for secure user management.",
        "**Docker**—consistent environments across deploys.",
      ],
      technologies: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Docker",
        "Nginx",
        "Redis",
        "OAuth",
      ],
    },
    {
      slug: "freelance",
      company: "Freelance",
      role: "Software Developer",
      period: "Jan 2017 – Dec 2018",
      location: "Remote",
      summary: "E-commerce backends, WordPress, full-stack client work.",
      highlights: [
        "**E-commerce** backends—APIs, payments, order flows.",
        "**WordPress** plugins—performance and security hardening.",
        "**Node.js** / **PHP** modules—early layered architecture patterns.",
        "Client dashboards, admin panels, and automation tools.",
      ],
      technologies: [
        "Node.js",
        "PHP",
        "WordPress",
        "MySQL",
        "JavaScript",
        "Git",
        "Linux",
      ],
    },
  ] satisfies ResumeExperience[],
  oss: [
    {
      name: "Nestified",
      description:
        "A collection of high-quality **NestJS** utilities, modules, and tooling — crafted to make building backend applications faster, cleaner, and more maintainable.",
      url: "https://github.com/itsrezasoltani",
    },
    {
      name: "Solid Data Modules",
      description:
        "Developed modular JavaScript code for reading and writing specific data types in Solid Pods, ensuring interoperability with diverse data formats.",
      url: "https://github.com/itsrezasoltani",
    },
  ] satisfies ResumeOssProject[],
  education: [
    {
      school: "University of Tabriz",
      degree: "Master's Degree in Intelligent Simulator Design",
    },
  ] satisfies ResumeEducation[],
  navigation: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    // { id: "projects", label: "Projects" },
    { id: "ai", label: "AI" },
    { id: "oss", label: "OSS" },
    { id: "contact", label: "Contact" },
  ] satisfies ResumeNavItem[],
};
