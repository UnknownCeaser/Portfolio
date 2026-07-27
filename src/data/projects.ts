export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "github" | "email";
};

export type PortfolioProject = {
  title: string;
  eyebrow: string;
  status: string;
  description: string;
  tags: string[];
  highlights: string[];
  links?: ProjectLink[];
  tone: "gold" | "green" | "blue";
};

export const featuredProjects: PortfolioProject[] = [
  {
    title: "ASA",
    eyebrow: "Flagship product",
    status: "Near launch",
    description:
      "An IDE-first design generation engine that turns product intent into distinctive, reviewable interface systems.",
    tags: ["TypeScript", "Express", "Postgres", "Preact", "BullMQ"],
    highlights: [
      "Agentic authoring and calibrated visual evaluation",
      "Multi-tenant generation jobs, queues, and object storage",
      "Embedded canvas and governed design-system runtime",
    ],
    links: [
      {
        label: "View source",
        href: "https://github.com/UnknownCeaser/ASA-UI-UX",
        kind: "github",
      },
    ],
    tone: "gold",
  },
  {
    title: "ComplyFlow",
    eyebrow: "Full-stack platform",
    status: "Active development",
    description:
      "A compliance observability platform that turns application telemetry into an inspectable graph of data access, policy, and risk.",
    tags: ["TypeScript", "OTLP", "Graph modeling", "React", "Vitest"],
    highlights: [
      "OTLP ingestion and semantic span transformation",
      "Topology management and policy-aware graph construction",
      "Operator dashboard for violations and system state",
    ],
    links: [
      {
        label: "View source",
        href: "https://github.com/UnknownCeaser/Complyflow",
        kind: "github",
      },
    ],
    tone: "green",
  },
];

export const clientProjects: PortfolioProject[] = [
  {
    title: "Ayoé Event House",
    eyebrow: "Client work",
    status: "Shipped",
    description:
      "A production website for an Edmonton event-planning studio, built to communicate an elevated service experience and turn interest into enquiries.",
    tags: ["Product design", "Frontend", "Responsive UI", "Deployment"],
    highlights: [
      "Live production delivery",
      "Mobile-first presentation",
      "Brand-led enquiry journey",
    ],
    links: [
      {
        label: "Visit live site",
        href: "https://ayoeevents.com/",
        kind: "live",
      },
    ],
    tone: "blue",
  },
  {
    title: "AKILI",
    eyebrow: "Client product",
    status: "Pre-launch",
    description:
      "A client product currently moving through its final implementation and deployment work.",
    tags: ["Full-stack delivery", "Product engineering", "Deployment"],
    highlights: [
      "Client-led product requirements",
      "End-to-end implementation",
      "Case study available after launch approval",
    ],
    tone: "gold",
  },
  {
    title: "HomeAPP",
    eyebrow: "Product case study",
    status: "Rebuilding",
    description:
      "A multi-role property platform spanning tenant, landlord, agent, payments, maintenance, messaging, and AI-assisted workflows.",
    tags: ["React", "Node.js", "Prisma", "Postgres", "gRPC"],
    highlights: [
      "Shared Zod contracts across frontend and backend",
      "Role-specific product surfaces and workflows",
      "AI service with controlled read and mutation paths",
    ],
    tone: "green",
  },
];

export const labProjects: PortfolioProject[] = [
  {
    title: "Regulated Retrieval Cascade",
    eyebrow: "Benchmarked experiment",
    status: "Experimental",
    description:
      "A deterministic, refusal-bearing retrieval cascade for prose where provenance and a structural “I don’t know” matter.",
    tags: ["Python", "Retrieval", "BGE", "Benchmarks"],
    highlights: [
      "Evaluated across SQuAD 2.0, HotpotQA, and CUAD",
      "Per-edge provenance for chain-answered queries",
      "Designed for regulated and audit-sensitive settings",
    ],
    tone: "blue",
  },
  {
    title: "GraphReact Rust",
    eyebrow: "Systems research",
    status: "Private R&D",
    description:
      "An experimental Rust runtime for hierarchical, event-driven agent systems with supervision, permissions, telemetry, and message-based execution.",
    tags: ["Rust", "Actors", "Supervision", "Agent systems"],
    highlights: [
      "Hierarchical ownership and supervision",
      "Permissioned message delivery",
      "Runtime telemetry and failure attribution",
    ],
    tone: "gold",
  },
  {
    title: "Foundry",
    eyebrow: "Agentic engineering",
    status: "Active R&D",
    description:
      "An experimental software-engineering organization where architecture compiles into a dependency graph and independently tested workers build it bottom-up.",
    tags: ["Rust", "TypeScript", "Sandboxes", "Recursive IR"],
    highlights: [
      "Deterministic architecture-to-DAG compilation",
      "Doer/tester dyads with executable oracles",
      "Supervision-driven subtree re-architecture",
    ],
    links: [
      {
        label: "View source",
        href: "https://github.com/UnknownCeaser/Foundry",
        kind: "github",
      },
    ],
    tone: "green",
  },
];
