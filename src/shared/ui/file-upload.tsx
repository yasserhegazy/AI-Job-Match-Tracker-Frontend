"use client";

import * as React from "react";
import { cn } from "@/core/utils/cn";
import { Upload, FileText, X } from "lucide-react";

interface FileUploadProps {
  accept?: string;
  maxSize?: number;
  onFileSelect: (file: File) => void;
  disabled?: boolean;
  className?: string;
  error?: string;
}

const ALLOWED_EXTENSIONS: Record<string, string[]> = {
  ".pdf,.docx": [".pdf", ".docx"],
};

function getAcceptedExtensions(accept: string): string[] {
  return (
    ALLOWED_EXTENSIONS[accept] ??
    accept.split(",").map((s) => s.trim().toLowerCase())
  );
}

function FileUpload({
  accept = ".pdf,.docx",
  maxSize = 10 * 1024 * 1024,
  onFileSelect,
  disabled = false,
  className,
  error: externalError,
}: FileUploadProps) {
  const [isDragOver, setIsDragOver] = React.useState(false);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [validationError, setValidationError] = React.useState<string | null>(
    null,
  );
  const inputRef = React.useRef<HTMLInputElement>(null);

  const error = externalError || validationError;

  const handleFile = React.useCallback(
    (file: File) => {
      setValidationError(null);

      // Validate file type
      const ext = "." + file.name.split(".").pop()?.toLowerCase();
      const accepted = getAcceptedExtensions(accept);
      if (!accepted.includes(ext)) {
        setValidationError(
          `Invalid file type. Accepted: ${accepted.join(", ")}`,
        );
        return;
      }

      // Validate file size
      if (file.size > maxSize) {
        setValidationError(
          `File is too large. Maximum size is ${Math.round(maxSize / 1024 / 1024)}MB.`,
        );
        return;
      }

      setSelectedFile(file);
      onFileSelect(file);
    },
    [accept, maxSize, onFileSelect],
  );

  const handleDrop = React.useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const clearFile = React.useCallback(() => {
    setSelectedFile(null);
    setValidationError(null);
    if (inputRef.current) inputRef.current.value = "";
  }, []);

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition-colors cursor-pointer",
          isDragOver
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50 hover:bg-surface/50",
          disabled && "opacity-50 cursor-not-allowed",
          error && "border-red-500",
        )}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={disabled ? undefined : handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          className="hidden"
          disabled={disabled}
        />
        {selectedFile ? (
          <div className="flex items-center gap-3">
            <FileText className="h-8 w-8 text-primary" />
            <div className="text-left">
              <p className="text-sm font-medium text-foreground">
                {selectedFile.name}
              </p>
              <p className="text-xs text-muted">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                clearFile();
              }}
              className="ml-2 rounded-md p-1 text-muted hover:text-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
            <Upload className="h-10 w-10 text-muted mb-3" />
            <p className="text-sm font-medium text-foreground">
              Drop your file here, or click to browse
            </p>
            <p className="text-xs text-muted mt-1">
              PDF or DOCX up to {Math.round(maxSize / 1024 / 1024)}MB
            </p>
          </>
        )}
      </div>
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export { FileUpload, type FileUploadProps };
