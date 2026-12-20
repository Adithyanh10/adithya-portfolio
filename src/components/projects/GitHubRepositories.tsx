import { Card } from "@/components/ui/Card";

export interface GitHubRepository {
  name: string;
  url: string;
}

export function GitHubRepositories({ repositories }: { repositories: GitHubRepository[] }) {
  if (repositories.length === 0) return <Card className="border-dashed text-sm text-neutral-400">Public repositories can be listed here once repository data is configured.</Card>;
  return <div className="grid gap-4 sm:grid-cols-2">{repositories.map((repository) => <Card key={repository.url}><a href={repository.url} target="_blank" rel="noreferrer" className="font-medium text-neutral-200 transition-colors hover:text-electric">{repository.name}</a></Card>)}</div>;
}
