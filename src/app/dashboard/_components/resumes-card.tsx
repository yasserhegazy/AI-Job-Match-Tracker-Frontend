import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import { Badge } from "@/shared/ui/badge";
import { ResumeCard } from "@/features/resumes";
import { FileText, ArrowRight, Upload } from "lucide-react";
import type { Resume } from "@/features/resumes/types";

interface ResumesCardProps {
  resumes: Resume[];
  loading: boolean;
  onSetDefault: (id: string) => void;
  onArchive: (id: string) => void;
}

export function ResumesCard({
  resumes,
  loading,
  onSetDefault,
  onArchive,
}: ResumesCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Resumes</CardTitle>
          <Badge variant="outline">{resumes.length} uploaded</Badge>
        </div>
        <CardDescription>
          Your base resumes for job applications.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {loading && resumes.length === 0 ? (
          <div className="flex justify-center py-6">
            <LoadingSpinner className="h-5 w-5" />
          </div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-3">
              <Upload className="h-6 w-6 text-primary" />
            </div>
            <p className="text-sm font-medium">No resumes yet</p>
            <p className="text-xs text-muted mt-1">
              Upload your first resume to get started.
            </p>
          </div>
        ) : (
          resumes
            .slice(0, 3)
            .map((resume) => (
              <ResumeCard
                key={resume.id}
                resume={resume}
                onSetDefault={onSetDefault}
                onArchive={onArchive}
              />
            ))
        )}
        <Link href="/dashboard/resumes">
          <Button variant="outline" size="sm" className="w-full mt-1 group">
            <FileText className="h-4 w-4 mr-2" />
            {resumes.length === 0 ? "Upload Resume" : "Manage Resumes"}
            <ArrowRight className="h-4 w-4 ml-auto group-hover:translate-x-0.5 transition-transform" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
