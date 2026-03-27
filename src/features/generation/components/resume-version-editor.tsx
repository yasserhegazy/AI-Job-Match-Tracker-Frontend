"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
import type {
  ResumeVersionDetail,
  ResumeVersionSection,
  UpdateResumeVersionRequest,
  UpdateResumeVersionSectionRequest,
} from "../types";

interface ResumeVersionEditorProps {
  version: ResumeVersionDetail;
  sections: ResumeVersionSection[];
  onUpdateVersion: (data: UpdateResumeVersionRequest) => Promise<unknown>;
  onUpdateSection: (
    sectionId: string,
    data: UpdateResumeVersionSectionRequest,
  ) => Promise<unknown>;
}

export function ResumeVersionEditor({
  version,
  sections,
  onUpdateVersion,
  onUpdateSection,
}: ResumeVersionEditorProps) {
  const [draftTitle, setDraftTitle] = useState(version.title);
  const [draftSections, setDraftSections] = useState<ResumeVersionSection[]>(sections);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">(
    "idle",
  );
  const lastSavedTitleRef = useRef(version.title);
  const lastSavedSectionsRef = useRef<ResumeVersionSection[]>(sections);

  useEffect(() => {
    if (draftTitle === lastSavedTitleRef.current) return;

    const timeout = setTimeout(async () => {
      setSaveState("saving");
      const nextTitle = draftTitle.trim() || lastSavedTitleRef.current;
      const updated = await onUpdateVersion({ title: nextTitle });
      if (updated) {
        lastSavedTitleRef.current = nextTitle;
        setSaveState("saved");
      } else {
        setSaveState("error");
      }
    }, 700);

    return () => clearTimeout(timeout);
  }, [draftTitle, onUpdateVersion]);

  useEffect(() => {
    if (JSON.stringify(draftSections) === JSON.stringify(lastSavedSectionsRef.current)) {
      return;
    }

    const timeout = setTimeout(async () => {
      const changedSections = draftSections.filter((section) => {
        const original = lastSavedSectionsRef.current.find(
          (item) => item.id === section.id,
        );
        if (!original) return false;
        return (
          section.title !== original.title ||
          section.contentText !== original.contentText ||
          section.sortOrder !== original.sortOrder
        );
      });

      if (!changedSections.length) return;

      setSaveState("saving");
      const results = await Promise.all(
        changedSections.map((section) =>
          onUpdateSection(section.id, {
            title: section.title,
            contentText: section.contentText,
            sortOrder: section.sortOrder,
          }),
        ),
      );

      if (results.every(Boolean)) {
        lastSavedSectionsRef.current = draftSections;
        setSaveState("saved");
      } else {
        setSaveState("error");
      }
    }, 900);

    return () => clearTimeout(timeout);
  }, [draftSections, onUpdateSection]);

  const sortedSections = useMemo(
    () => [...draftSections].sort((a, b) => a.sortOrder - b.sortOrder),
    [draftSections],
  );

  return (
    <Card>
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-base">Resume Version Editor</CardTitle>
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
        <div className="space-y-2">
          <Label htmlFor="resume-version-title">Version title</Label>
          <Input
            id="resume-version-title"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {sortedSections.map((section) => (
          <div key={section.id} className="rounded-lg border border-border p-4 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-muted">{section.sectionType}</p>
              <Badge variant="outline">#{section.sortOrder}</Badge>
            </div>
            <Input
              value={section.title ?? ""}
              onChange={(e) => {
                const nextTitle = e.target.value;
                setDraftSections((prev) =>
                  prev.map((item) =>
                    item.id === section.id ? { ...item, title: nextTitle } : item,
                  ),
                );
              }}
              placeholder="Section title"
            />
            <Textarea
              value={section.contentText ?? ""}
              onChange={(e) => {
                const nextContent = e.target.value;
                setDraftSections((prev) =>
                  prev.map((item) =>
                    item.id === section.id
                      ? { ...item, contentText: nextContent }
                      : item,
                  ),
                );
              }}
              rows={6}
              placeholder="Section content"
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
