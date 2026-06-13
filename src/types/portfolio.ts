export type AvailabilityStatus = "available" | "limited" | "unavailable";

export interface Project {
  id: string;
  title: string;
  slug: string;
  url?: string;
  description: string;
  stack: string[];
  metrics: string[];
  screenshots: string[];
  videoPreview?: string;
  featured: boolean;
  category: "ai" | "backend" | "architecture" | "platform";
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  tags: string[];
  categories: string[];
  featured: boolean;
  publishedAt: string;
  readingMinutes: number;
}

export interface Skill {
  id: string;
  name: string;
  level: number;
  category: "backend" | "database" | "cloud" | "architecture" | "devops";
  icon?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  icon: string;
  glow: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  certifications?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
}

export interface ContactProfile {
  email: string;
  telegram: string;
  linkedin: string;
  github: string;
  availability: AvailabilityStatus;
}
