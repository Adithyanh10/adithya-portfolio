import type { Project, ProjectCategory } from "@/types";

type CategoryFilterProps = {
  projects: Project[];
  activeCategory: ProjectCategory | "All";
  onCategoryChange: (category: ProjectCategory | "All") => void;
};

export function CategoryFilter({ projects, activeCategory, onCategoryChange }: CategoryFilterProps) {
  const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category)))] as Array<ProjectCategory | "All">;
  return <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">{categories.map((category) => <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => onCategoryChange(category)} className={`rounded-full border px-4 py-2 text-sm transition ${activeCategory === category ? "border-electric bg-electric/15 text-white" : "border-white/10 text-neutral-400 hover:border-white/30 hover:text-white"}`}>{category}</button>)}</div>;
}
