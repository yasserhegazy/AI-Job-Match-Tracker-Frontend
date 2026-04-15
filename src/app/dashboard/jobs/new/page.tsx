"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Clock3 } from "lucide-react";
import { Card, CardContent } from "@/shared/ui";
import { CreateJobForm } from "@/features/jobs";
import type { JobCreateResult } from "@/features/jobs";

export default function NewJobPage() {
  const [createdResult, setCreatedResult] = useState<JobCreateResult | null>(null);

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/jobs"
        className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to jobs
      </Link>

      <div>
        <h1 className="text-2xl font-bold">Create Job</h1>
        <p className="mt-1 text-sm text-muted">
          Add a job from pasted text or a public URL.
        </p>
      </div>

      <CreateJobForm onCreated={setCreatedResult} />

      {createdResult?.isProcessing && (
        <Card>
          <CardContent className="flex items-center gap-2 py-4 text-sm text-muted">
            <Clock3 className="h-4 w-4 text-warning" />
            Job is being processed. Check back in a moment.
          </CardContent>
        </Card>
      )}

      {createdResult && !createdResult.isProcessing && (
        <Card>
          <CardContent className="py-4 text-sm">
            Job created successfully.
            <Link
              href={`/dashboard/jobs/${createdResult.job.id}`}
              className="ml-1 text-primary hover:underline"
            >
              View details
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
