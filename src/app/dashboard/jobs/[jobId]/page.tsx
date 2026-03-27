"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button, Card, CardContent, LoadingSpinner } from "@/shared/ui";
import { useToast } from "@/shared/ui/toast";
import { useJob, useJobParse, jobsService, JobDetail, JobRequirementsList } from "@/features/jobs";
import type { JobRequirement, JobSkill } from "@/features/jobs";

export default function JobDetailPage({
  params,
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = use(params);
  const { job, loading, error, fetchJob } = useJob();
  const { triggerParse, loading: parseLoading, error: parseError } = useJobParse();
  const { toast } = useToast();

  const [requirements, setRequirements] = useState<JobRequirement[]>([]);
  const [skills, setSkills] = useState<JobSkill[]>([]);
  const [metaLoading, setMetaLoading] = useState(false);
  const [metaError, setMetaError] = useState<string | null>(null);

  useEffect(() => {
    fetchJob(jobId);
  }, [fetchJob, jobId]);

  useEffect(() => {
    let cancelled = false;

    async function loadMeta() {
      setMetaLoading(true);
      setMetaError(null);

      try {
        const [requirementsData, skillsData] = await Promise.all([
          jobsService.getRequirements(jobId),
          jobsService.getSkills(jobId),
        ]);

        if (cancelled) return;
        setRequirements(requirementsData);
        setSkills(skillsData);
      } catch (err) {
        if (cancelled) return;
        setMetaError(err instanceof Error ? err.message : "Failed to load requirements");
      } finally {
        if (!cancelled) setMetaLoading(false);
      }
    }

    loadMeta();

    return () => {
      cancelled = true;
    };
  }, [jobId]);

  const handleParse = async () => {
    const result = await triggerParse(jobId);
    if (!result) {
      toast(parseError || "Failed to trigger parse", "error");
      return;
    }

    toast("Job parsing started", "success");
    await fetchJob(jobId);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!job || error) {
    return (
      <div className="space-y-4">
        <Link
          href="/dashboard/jobs"
          className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to jobs
        </Link>

        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-sm text-danger">{error || "Job not found"}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/dashboard/jobs"
          className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to jobs
        </Link>

        <Button onClick={handleParse} loading={parseLoading}>
          Parse requirements
        </Button>
      </div>

      <JobDetail job={job} />
      <JobRequirementsList
        requirements={requirements}
        skills={skills}
        loading={metaLoading}
        error={metaError}
      />
    </div>
  );
}
