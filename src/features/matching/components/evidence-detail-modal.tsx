import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui";
import type { AnalysisEvidenceItem } from "../types";

interface EvidenceDetailModalProps {
  open: boolean;
  evidence: AnalysisEvidenceItem | null;
  onOpenChange: (open: boolean) => void;
}

export function EvidenceDetailModal({
  open,
  evidence,
  onOpenChange,
}: EvidenceDetailModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl" onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>Evidence Details</DialogTitle>
          <DialogDescription>
            Inspect the source and context used for this match signal.
          </DialogDescription>
        </DialogHeader>

        {!evidence ? (
          <p className="text-sm text-muted">No evidence selected.</p>
        ) : (
          <div className="space-y-4 text-sm">
            <div className="flex gap-2 flex-wrap">
              <Badge variant="outline">{evidence.evidenceSource}</Badge>
              <Badge variant="secondary">{evidence.sourceEntityType}</Badge>
              {evidence.isInferred && <Badge variant="warning">Inferred</Badge>}
            </div>

            <div className="rounded-md border border-border p-4 bg-surface">
              <p className="whitespace-pre-wrap leading-6 text-foreground">
                {evidence.excerptText || evidence.detail || "No text excerpt available."}
              </p>
            </div>

            <div className="grid gap-2 text-xs text-muted sm:grid-cols-2">
              <p>Source entity: {evidence.sourceEntityId || "n/a"}</p>
              <p>Job requirement: {evidence.jobRequirementId || "n/a"}</p>
              <p>Component: {evidence.componentName || "n/a"}</p>
              <p>
                Confidence:{" "}
                {typeof evidence.confidenceScore === "number"
                  ? `${Math.round(evidence.confidenceScore)}%`
                  : "n/a"}
              </p>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
