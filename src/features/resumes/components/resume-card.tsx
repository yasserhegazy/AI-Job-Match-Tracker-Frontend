"use client";

import Link from "next/link";
import { Badge, Button, Card, CardContent } from "@/shared/ui";
import { FileText, Star, Trash2, ExternalLink, Eye } from "lucide-react";
import type { Resume, ParseRun } from "../types";
import { ParseStatusBadge } from "./parse-status-badge";
import { ParseActionButton } from "./parse-action-button";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface ResumeCardProps {
  resume: Resume;
  onSetDefault: (id: string) => void;
  onArchive: (id: string) => void;
  onParse?: (id: string) => void;
  parseLoading?: boolean;
}

export function ResumeCard({
  resume,
  onSetDefault,
  onArchive,
  onParse,
  parseLoading = false,
}: ResumeCardProps) {
  const parsingStatus = resume.parsingStatus as ParseRun["status"] | undefined;

  return (
    <Card className="group hover:border-primary/30 transition-colors">
      <CardContent className="py-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-medium text-sm truncate">{resume.title}</p>
              {resume.isDefault && (
                <Badge className="shrink-0 text-xs">Default</Badge>
              )}
              {parsingStatus && (
                <ParseStatusBadge
                  status={parsingStatus}
                  className="shrink-0"
                />
              )}
            </div>
            <p className="text-xs text-muted truncate">{resume.fileName}</p>
            <div className="flex items-center gap-3 text-xs text-muted">
              <span>{resume.fileType.toUpperCase()}</span>
              <span>{formatFileSize(resume.fileSizeBytes)}</span>
              <span>{formatDate(resume.uploadedAt)}</span>
              {parsingStatus === "completed" && (
                <Link
                  href={`/dashboard/resumes/${resume.id}/review`}
                  className="text-primary hover:underline inline-flex items-center gap-1"
                >
                  <Eye className="h-3 w-3" />
                  Review
                </Link>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {onParse &&
              parsingStatus !== "completed" &&
              parsingStatus !== "processing" && (
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <ParseActionButton
                    parsingStatus={parsingStatus ?? ""}
                    onParse={() => onParse(resume.id)}
                    loading={parseLoading}
                  />
                </div>
              )}
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="sm"
                asChild
                title="View details"
                className="h-8 w-8 p-0"
              >
                <Link href={`/dashboard/resumes/${resume.id}`}>
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </Button>
              {!resume.isDefault && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSetDefault(resume.id)}
                  title="Set as default"
                  className="h-8 w-8 p-0"
                >
                  <Star className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onArchive(resume.id)}
                title="Archive"
                className="h-8 w-8 p-0 text-muted hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
