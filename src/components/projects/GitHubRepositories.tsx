import { Card } from "@/components/ui/Card";

export interface GitHubRepository {
  name: string;
  description: string;
  url: string;
  stars?: number;
}

export function GitHubRepositories({ repositories }: { repositories: GitHubRepository[] }) {
  if (repositories.length === 0) return <Card className="border-dashed text-sm text-neutral-400">Public repositories can be listed here once repository data is configured.</Card>;
  return <div className="grid gap-4 sm:grid-cols-2">{repositories.map((repository) => <Card key={repository.url}><a href={repository.url} target="_blank" rel="noreferrer" className="font-medium hover:text-electric">{repository.name}</a><p className="mt-2 text-sm text-neutral-400">{repository.description}</p>{repository.stars !== undefined && <p className="mt-3 text-xs text-neutral-400">{repository.stars} stars</p>}</Card>)}</div>;
}
