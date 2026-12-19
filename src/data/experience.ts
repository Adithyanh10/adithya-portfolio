import type { ExperienceDomain } from "@/types";

export interface ExperienceEntry {
  domain: ExperienceDomain;
  title: string;
  summary: string;
  accent: string;
}

export const experience: ExperienceEntry[] = [
  { domain: "Full-Stack Development", title: "Full-Stack Application Development", summary: "Built and contributed to application projects that connect user-facing features with backend services.", accent: "#ff5470" },
  { domain: "Machine Learning", title: "AI/ML Model Development", summary: "Worked on machine learning projects including crop recommendation, classification, and prediction.", accent: "#43eaff" },
  { domain: "Computer Vision", title: "Computer Vision and Object Detection", summary: "Explored computer vision through face detection, wildlife monitoring, and image recognition projects.", accent: "#ba79ff" },
  { domain: "Artificial Intelligence", title: "MLOps and Model Deployment", summary: "Worked with model workflow and deployment tooling through AI and MLOps project work.", accent: "#ffbd4a" },
  { domain: "Software Engineering", title: "Network Monitoring and Anomaly Detection", summary: "Explored network monitoring and anomaly detection through the Autonomous Network AI project.", accent: "#60ffb5" },
  { domain: "Software Engineering", title: "IoT-Based Monitoring Projects", summary: "Developed project work around noise pattern and pollution monitoring using an IoT focus.", accent: "#5e9cff" },
  { domain: "Software Engineering", title: "Team-Based Project Development", summary: "Collaborated on project work across software, AI, and monitoring problem areas.", accent: "#ff68dc" },
];
