"use client";

import { Label, Textarea } from "@/shared/ui";

interface ParsedSummaryEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function ParsedSummaryEditor({
  value,
  onChange,
}: ParsedSummaryEditorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label htmlFor="parsed-summary">Professional Summary</Label>
        <span className="text-xs text-muted">{value.length} characters</span>
      </div>
      <Textarea
        id="parsed-summary"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
        placeholder="No summary extracted..."
        className="resize-y"
      />
      <p className="text-xs text-muted">
        Review and edit the extracted summary before applying to your profile.
      </p>
    </div>
  );
}
