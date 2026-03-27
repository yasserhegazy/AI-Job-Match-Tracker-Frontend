"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button,
  Separator,
} from "@/shared/ui";
import { CheckCircle } from "lucide-react";
import type { ParsedData } from "../types";

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: ParsedData;
  onConfirm: (updateSummary: boolean) => void;
  isConfirming: boolean;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  data,
  onConfirm,
  isConfirming,
}: ConfirmDialogProps) {
  const [updateSummary, setUpdateSummary] = useState(true);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>Confirm &amp; Apply Parsed Data</DialogTitle>
          <DialogDescription>
            The following data will be applied to your profile. Review the
            summary below before confirming.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-2">
          <h4 className="text-sm font-medium text-foreground">
            Items to apply
          </h4>
          <div className="rounded-lg border border-border bg-surface p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Skills</span>
              <span className="font-medium text-foreground">
                {data.skills.length}
              </span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted">Experience entries</span>
              <span className="font-medium text-foreground">
                {data.experiences.length}
              </span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted">Education entries</span>
              <span className="font-medium text-foreground">
                {data.education.length}
              </span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted">Projects</span>
              <span className="font-medium text-foreground">
                {data.projects.length}
              </span>
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={updateSummary}
              onChange={(e) => setUpdateSummary(e.target.checked)}
              className="rounded border-border"
            />
            <span className="text-sm text-foreground">
              Update profile summary
            </span>
          </label>
        </div>

        <DialogFooter>
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            disabled={isConfirming}
          >
            Cancel
          </Button>
          <Button
            onClick={() => onConfirm(updateSummary)}
            loading={isConfirming}
          >
            <CheckCircle className="h-4 w-4" />
            Apply
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
