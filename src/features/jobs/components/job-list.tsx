import { Briefcase } from "lucide-react";
import { Card, CardContent, LoadingSpinner } from "@/shared/ui";
import { EmptyState } from "@/shared/feedback/empty-state";
import type { Job } from "../types";
import { JobCard } from "./job-card";

interface JobListProps {
  jobs: Job[];
  loading?: boolean;
  error?: string | null;
}

export function JobList({ jobs, loading = false, error }: JobListProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-14">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="py-10 text-center">
          <p className="text-sm text-danger">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (jobs.length === 0) {
    return (
      <Card>
        <CardContent>
          <EmptyState
            icon={Briefcase}
            title="No jobs found"
            description="Try adjusting your filters or create your first job posting."
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
