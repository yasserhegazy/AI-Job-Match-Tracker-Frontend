"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/shared/ui";
import { FileUpload } from "@/shared/ui/file-upload";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";

interface ResumeStepProps {
  uploading: boolean;
  onFileSelect: (file: File) => void;
}

export function ResumeStep({ uploading, onFileSelect }: ResumeStepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload your resume</CardTitle>
        <CardDescription>
          Upload a base resume in PDF or DOCX format. You can skip this and
          upload later.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FileUpload
          accept=".pdf,.docx"
          maxSize={10 * 1024 * 1024}
          onFileSelect={onFileSelect}
          disabled={uploading}
        />
        {uploading && (
          <div className="flex items-center gap-2 mt-3 text-sm text-muted">
            <LoadingSpinner className="h-4 w-4" />
            Uploading...
          </div>
        )}
      </CardContent>
    </Card>
  );
}
