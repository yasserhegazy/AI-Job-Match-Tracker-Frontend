"use client";

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui";
import type { GitHubRepository } from "../types";

interface EnrichmentReviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedRepositories: GitHubRepository[];
  onConfirm: () => void;
  loading?: boolean;
}

export function EnrichmentReviewModal({
  open,
  onOpenChange,
  selectedRepositories,
  onConfirm,
  loading = false,
}: EnrichmentReviewModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>Review enrichment sources</DialogTitle>
          <DialogDescription>
            Placeholder modal for confirming selected repositories before a future
            enrichment run.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 max-h-56 overflow-auto">
          {selectedRepositories.length === 0 ? (
            <p className="text-sm text-muted">No repositories selected.</p>
          ) : (
            selectedRepositories.map((repo) => (
              <div
                key={repo.id}
                className="rounded-md border border-border p-2 text-sm"
              >
                {repo.fullName}
              </div>
            ))
          )}
        </div>

        <DialogFooter>
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            loading={loading}
            disabled={selectedRepositories.length === 0}
          >
            Continue
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
