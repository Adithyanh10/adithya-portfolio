export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  { name: "Programming", skills: ["Python", "Java", "JavaScript", "TypeScript"] },
  { name: "Frontend", skills: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"] },
  { name: "Backend", skills: ["FastAPI", "Spring Boot", "REST APIs"] },
  { name: "AI & ML", skills: ["Scikit-learn", "TensorFlow", "PyTorch", "Keras", "YOLOv8", "OpenCV"] },
  { name: "Database", skills: ["PostgreSQL", "Supabase"] },
  { name: "Tools & Infrastructure", skills: ["Git", "GitHub", "Prometheus", "Grafana", "DVC", "GitHub Actions", "Vercel", "Render"] },
];
