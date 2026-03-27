"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/shared/ui";
import { useJobs, JobFilters, JobList } from "@/features/jobs";
import type { JobListParams } from "@/features/jobs";

export default function JobsPage() {
  const { jobs, loading, error, fetchJobs } = useJobs();
  const [filters, setFilters] = useState<JobListParams>({
    search: "",
    status: "all",
    sourceType: "all",
  });

  useEffect(() => {
    fetchJobs(filters);
  }, [fetchJobs, filters]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Jobs</h1>
          <p className="mt-1 text-sm text-muted">
            Track target jobs and parse requirements for matching and tailoring.
          </p>
        </div>

        <Button asChild>
          <Link href="/dashboard/jobs/new">New job</Link>
        </Button>
      </div>

      <JobFilters filters={filters} onChange={setFilters} />
      <JobList jobs={jobs} loading={loading} error={error} />
    </div>
  );
}
