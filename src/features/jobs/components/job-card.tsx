import Link from "next/link";
import { Briefcase, Building2, MapPin, LinkIcon } from "lucide-react";
import { Button, Card, CardContent } from "@/shared/ui";
import type { Job } from "../types";
import { JobStatusBadge } from "./job-status-badge";

function formatDate(dateValue: string) {
  if (!dateValue) return "Unknown";
  return new Date(dateValue).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <Card className="p-0">
      <CardContent className="px-4 py-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <Briefcase className="h-5 w-5 text-primary" />
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-sm font-semibold text-foreground">
                {job.title || "Untitled role"}
              </h3>
              <JobStatusBadge status={job.status} />
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              {job.companyName && (
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5" />
                  {job.companyName}
                </span>
              )}
              {job.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {job.location}
                </span>
              )}
              {job.sourceType === "url" && job.sourceUrl && (
                <a
                  href={job.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  <LinkIcon className="h-3.5 w-3.5" />
                  Source
                </a>
              )}
              <span>Created {formatDate(job.createdAt)}</span>
            </div>

            {job.description && (
              <p className="line-clamp-2 text-sm text-muted">{job.description}</p>
            )}
          </div>

          <Button asChild size="sm" variant="secondary" className="shrink-0">
            <Link href={`/dashboard/jobs/${job.id}`}>View</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
