export type ProjectCategory =
  | "Computer Vision"
  | "Full-Stack"
  | "AI/ML"
  | "MLOps"
  | "Data Science"
  | "IoT"
  | "Backend"
  | "Deep Learning";

export type ProjectStatus = "Completed" | "Ongoing" | "Experimental";

export type ProjectEffect = "fire" | "ice" | "aurora" | "static" | "plasma" | "breeze" | "wave" | "grid" | "growth" | "scan" | "data" | "spark" | "dry";

export interface ProjectTheme {
  accent: string;
  secondary: string;
  deep: string;
  glow: string;
  effect: ProjectEffect;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  tags: string[];
  theme: ProjectTheme;
  githubUrl?: string;
  liveUrl?: string;
  achievement?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;
export type ExperienceDomain = "Artificial Intelligence" | "Machine Learning" | "Full-Stack Development" | "Computer Vision" | "Software Engineering";
