import { Building2, MapPin, Briefcase } from "lucide-react";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/shared/ui";
import type { Job } from "../types";
import { JobStatusBadge } from "./job-status-badge";

function formatDate(dateValue: string) {
  if (!dateValue) return "Unknown";
  return new Date(dateValue).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

interface JobDetailProps {
  job: Job;
}

export function JobDetail({ job }: JobDetailProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <CardTitle className="text-xl">{job.title || "Untitled role"}</CardTitle>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
              {job.companyName && (
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-4 w-4" />
                  {job.companyName}
                </span>
              )}
              {job.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Briefcase className="h-4 w-4" />
                {job.sourceType === "url" ? "URL source" : "Text source"}
              </span>
            </div>
          </div>
          <JobStatusBadge status={job.status} />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2 text-xs text-muted">
          {job.workModel && <Badge variant="secondary">{job.workModel}</Badge>}
          {job.experienceLevel && <Badge variant="secondary">{job.experienceLevel}</Badge>}
          <Badge variant="outline">Updated {formatDate(job.updatedAt)}</Badge>
        </div>

        {job.description && (
          <div className="space-y-1">
            <h3 className="text-sm font-semibold">Description</h3>
            <p className="text-sm text-muted whitespace-pre-wrap">{job.description}</p>
          </div>
        )}

        {job.sourceType === "url" && job.sourceUrl && (
          <div className="space-y-1">
            <h3 className="text-sm font-semibold">Source URL</h3>
            <a
              href={job.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="break-all text-sm text-primary hover:underline"
            >
              {job.sourceUrl}
            </a>
          </div>
        )}

        {job.sourceType === "text" && job.rawText && (
          <div className="space-y-1">
            <h3 className="text-sm font-semibold">Raw Posting</h3>
            <p className="max-h-72 overflow-auto rounded-md border border-border p-3 text-sm text-muted whitespace-pre-wrap">
              {job.rawText}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
