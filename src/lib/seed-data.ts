import type {
  BlogPost,
  ContactProfile,
  ExperienceItem,
  Project,
  Service,
  Skill,
  StatItem,
  Testimonial,
} from "@/types/portfolio";

export const heroStats: StatItem[] = [
  { label: "Systems Delivered", value: 45, suffix: "+" },
  { label: "API Uptime", value: 99.99, suffix: "%" },
  { label: "Latency Improvement", value: 73, suffix: "%" },
  { label: "Countries Served", value: 14 },
];

export const projects: Project[] = [
  {
    id: "p1",
    title: "NASL AI",
    slug: "nasl-ai",
    url: "https://www.naslai.uz",
    description:
      "Advanced AI platform built with scalable backend architecture, real-time inference orchestration, and enterprise API governance.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Redis", "Docker", "Prisma"],
    metrics: ["42% lower inference latency", "99.97% uptime", "3.2M monthly requests"],
    screenshots: ["/projects/nasl-1.jpg", "/projects/nasl-2.jpg"],
    featured: true,
    category: "ai",
    createdAt: "2026-02-15",
  },
  {
    id: "p2",
    title: "Orbit Gateway",
    slug: "orbit-gateway",
    description:
      "High-throughput API gateway with adaptive rate limiting, analytics pipeline, and fault-tolerant routing.",
    stack: ["Go", "Redis", "PostgreSQL", "Prometheus", "Kubernetes"],
    metrics: ["1.8B req/month", "p95 42ms", "Zero-downtime deployments"],
    screenshots: ["/projects/orbit-1.jpg"],
    featured: true,
    category: "backend",
    createdAt: "2025-10-12",
  },
];

export const skills: Skill[] = [
  { id: "s1", name: "Node.js", level: 96, category: "backend" },
  { id: "s2", name: "TypeScript", level: 94, category: "backend" },
  { id: "s3", name: "PostgreSQL", level: 95, category: "database" },
  { id: "s4", name: "Prisma ORM", level: 92, category: "database" },
  { id: "s5", name: "Redis", level: 90, category: "database" },
  { id: "s6", name: "Docker", level: 91, category: "devops" },
  { id: "s7", name: "System Design", level: 97, category: "architecture" },
];

export const services: Service[] = [
  {
    id: "sv1",
    title: "Backend Development",
    description: "Production-grade backend platforms with resilient architecture.",
    bullets: ["Domain-driven design", "Scalable APIs", "Reliability engineering"],
    icon: "Server",
    glow: "from-cyan-500/35 to-blue-500/20",
  },
  {
    id: "sv2",
    title: "API Development",
    description: "High-performance REST/GraphQL APIs with robust security and caching.",
    bullets: ["OpenAPI first", "Auth hardening", "Edge optimization"],
    icon: "Webhook",
    glow: "from-violet-500/35 to-fuchsia-500/20",
  },
  {
    id: "sv3",
    title: "Microservices Architecture",
    description: "Event-driven distributed systems designed for scale and resilience.",
    bullets: ["Async workflows", "Service contracts", "Message durability"],
    icon: "Network",
    glow: "from-emerald-500/35 to-teal-500/20",
  },
  {
    id: "sv4",
    title: "System Architecture",
    description: "Future-proof architecture balancing speed and technical excellence.",
    bullets: ["Infrastructure planning", "Performance budgets", "Risk modeling"],
    icon: "Boxes",
    glow: "from-orange-500/35 to-amber-500/20",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "e1",
    company: "AI Infrastructure Lab",
    role: "Lead Backend Engineer",
    period: "2024 — Present",
    summary: "Architected event-driven backend systems handling multi-region workloads.",
    highlights: [
      "Designed distributed data pipeline serving 3M+ monthly events",
      "Reduced deployment failures by 85%",
      "Mentored backend team on reliability practices",
    ],
    certifications: ["AWS Solutions Architect", "CKA"],
  },
  {
    id: "e2",
    company: "FinCore Systems",
    role: "Senior Software Engineer",
    period: "2022 — 2024",
    summary: "Built secure fintech APIs and anti-fraud event systems.",
    highlights: [
      "Launched payment orchestration service with p95 under 55ms",
      "Introduced zero-trust service communication",
      "Improved database query performance by 60%",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Aziza Karimova",
    role: "CTO",
    company: "NeuroGrid",
    quote:
      "Nurulloh combines deep backend expertise with elite architectural vision. He upgraded our platform to world-class reliability.",
  },
  {
    id: "t2",
    name: "Rustam Ibragimov",
    role: "Founder",
    company: "ScaleForge",
    quote: "From API contracts to data modeling, Nurulloh delivered with precision and speed.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    title: "Designing Event-Driven Backends That Scale",
    slug: "event-driven-backends-that-scale",
    excerpt: "A practical guide to building resilient event-driven architectures.",
    content:
      "## Why event-driven?\n\nEvent-driven systems decouple critical flows and improve elasticity...\n\n## Core patterns\n\n- Outbox pattern\n- Idempotent consumers\n- Dead-letter queues",
    tags: ["architecture", "backend", "microservices"],
    categories: ["System Design"],
    featured: true,
    publishedAt: "2026-04-10",
    readingMinutes: 7,
  },
  {
    id: "b2",
    title: "PostgreSQL Performance Playbook",
    slug: "postgresql-performance-playbook",
    excerpt: "Indexing, query planning, and tuning strategies for production workloads.",
    content: "## Performance foundations\n\nStart with real workload profiles and latency budgets...",
    tags: ["postgresql", "database", "optimization"],
    categories: ["Databases"],
    featured: false,
    publishedAt: "2026-03-02",
    readingMinutes: 6,
  },
];

export const contactProfile: ContactProfile = {
  email: "nurulloh@engineer.dev",
  telegram: "https://t.me/nurulloh",
  linkedin: "https://linkedin.com/in/nurulloh",
  github: "https://github.com/nurullohmakhmudaliyev",
  availability: "available",
};

export const terminalHelp = [
  "help - Show all commands",
  "about - Professional profile",
  "skills - Core technical skills",
  "projects - Featured project list",
  "experience - Career timeline",
  "blog - Latest articles",
  "contact - Contact channels",
  "github - Open GitHub profile",
  "linkedin - Open LinkedIn profile",
  "resume - Download resume",
];
