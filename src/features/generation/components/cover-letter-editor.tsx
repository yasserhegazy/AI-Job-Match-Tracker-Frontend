"use client";

import { useEffect, useState } from "react";
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@/shared/ui";
import { Textarea } from "@/shared/ui/textarea";
import { ToneSelector } from "./tone-selector";
import type {
  CoverLetterDetail,
  CoverLetterTone,
  UpdateCoverLetterRequest,
} from "../types";

interface CoverLetterEditorProps {
  coverLetter: CoverLetterDetail;
  onUpdate: (data: UpdateCoverLetterRequest) => Promise<unknown>;
}

export function CoverLetterEditor({
  coverLetter,
  onUpdate,
}: CoverLetterEditorProps) {
  const [title, setTitle] = useState(coverLetter.title);
  const [tone, setTone] = useState(coverLetter.tone || "professional");
  const [content, setContent] = useState(coverLetter.contentText);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">(
    "idle",
  );

  useEffect(() => {
    setTitle(coverLetter.title);
    setTone(coverLetter.tone || "professional");
    setContent(coverLetter.contentText);
  }, [coverLetter.id, coverLetter.title, coverLetter.tone, coverLetter.contentText]);

  useEffect(() => {
    if (
      title === coverLetter.title &&
      tone === coverLetter.tone &&
      content === coverLetter.contentText
    ) {
      return;
    }

    const timeout = setTimeout(async () => {
      setSaveState("saving");
      const updated = await onUpdate({
        title: title.trim() || coverLetter.title,
        tone: tone as CoverLetterTone,
        contentText: content,
      });
      setSaveState(updated ? "saved" : "error");
    }, 900);

    return () => clearTimeout(timeout);
  }, [title, tone, content, coverLetter, onUpdate]);

  return (
    <Card>
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-base">Cover Letter Editor</CardTitle>
          <Badge
            variant={
              saveState === "saving"
                ? "warning"
                : saveState === "saved"
                  ? "success"
                  : saveState === "error"
                    ? "danger"
                    : "secondary"
            }
          >
            {saveState === "saving"
              ? "Autosaving..."
              : saveState === "saved"
                ? "Saved"
                : saveState === "error"
                  ? "Save failed"
                  : "Idle"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="cover-letter-title">Title</Label>
          <Input
            id="cover-letter-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="cover-letter-tone">Tone</Label>
          <ToneSelector
            id="cover-letter-tone"
            value={tone}
            onChange={(nextTone) => setTone(nextTone)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="cover-letter-content">Content</Label>
          <Textarea
            id="cover-letter-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={14}
          />
        </div>
      </CardContent>
    </Card>
  );
}
