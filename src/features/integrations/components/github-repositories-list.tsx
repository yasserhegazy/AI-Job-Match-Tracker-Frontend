import { Badge, Card, CardContent, LoadingSpinner } from "@/shared/ui";
import { FolderGit2, Star } from "lucide-react";
import type { GitHubRepository } from "../types";

interface GitHubRepositoriesListProps {
  repositories: GitHubRepository[];
  loading: boolean;
  error: string | null;
  updatingRepoId: string | null;
  onToggle: (repoId: string, isSelected: boolean) => void;
}

export function GitHubRepositoriesList({
  repositories,
  loading,
  error,
  updatingRepoId,
  onToggle,
}: GitHubRepositoriesListProps) {
  if (loading) {
    return (
      <Card>
        <CardContent className="py-10 flex items-center justify-center">
          <LoadingSpinner />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <p className="text-sm text-danger">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (repositories.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 text-center">
          <FolderGit2 className="mx-auto h-10 w-10 text-muted mb-3" />
          <p className="font-medium">No repositories found</p>
          <p className="text-sm text-muted mt-1">
            Sync GitHub to pull your repositories.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-2">
      {repositories.map((repo) => (
        <Card key={repo.id}>
          <CardContent className="py-3">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={repo.isSelected}
                disabled={updatingRepoId === repo.id}
                onChange={(e) => onToggle(repo.id, e.target.checked)}
                className="mt-1 rounded border-border"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-medium truncate">{repo.fullName}</p>
                  {repo.private && <Badge variant="outline">Private</Badge>}
                  {repo.fork && <Badge variant="secondary">Fork</Badge>}
                </div>
                {repo.description && (
                  <p className="text-xs text-muted mt-1 line-clamp-2">
                    {repo.description}
                  </p>
                )}
                <div className="text-xs text-muted mt-2 flex items-center gap-3">
                  {repo.language && <span>{repo.language}</span>}
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5" />
                    {repo.stargazersCount}
                  </span>
                </div>
              </div>
            </label>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
