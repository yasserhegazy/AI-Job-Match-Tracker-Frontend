"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent, Button } from "@/shared/ui";
import { CheckCircle, RotateCcw } from "lucide-react";
import type { ParsedData } from "../types";
import { ParsedSummaryEditor } from "./parsed-summary-editor";
import { ParsedSkillsEditor } from "./parsed-skills-editor";
import { ParsedExperienceEditor } from "./parsed-experience-editor";
import { ParsedEducationEditor } from "./parsed-education-editor";
import { ParsedProjectsEditor } from "./parsed-projects-editor";

interface ParsedDataReviewProps {
  data: ParsedData;
  onUpdate: <K extends keyof ParsedData>(section: K, value: ParsedData[K]) => void;
  onReset: () => void;
  onConfirm: () => void;
  isDirty: boolean;
  isConfirming: boolean;
}

export function ParsedDataReview({
  data,
  onUpdate,
  onReset,
  onConfirm,
  isDirty,
  isConfirming,
}: ParsedDataReviewProps) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="summary">
        <TabsList className="flex-wrap">
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="skills">
            Skills ({data.skills.length})
          </TabsTrigger>
          <TabsTrigger value="experience">
            Experience ({data.experiences.length})
          </TabsTrigger>
          <TabsTrigger value="education">
            Education ({data.education.length})
          </TabsTrigger>
          <TabsTrigger value="projects">
            Projects ({data.projects.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="summary">
          <ParsedSummaryEditor
            value={data.summary}
            onChange={(val) => onUpdate("summary", val)}
          />
        </TabsContent>

        <TabsContent value="skills">
          <ParsedSkillsEditor
            skills={data.skills}
            onChange={(val) => onUpdate("skills", val)}
          />
        </TabsContent>

        <TabsContent value="experience">
          <ParsedExperienceEditor
            experiences={data.experiences}
            onChange={(val) => onUpdate("experiences", val)}
          />
        </TabsContent>

        <TabsContent value="education">
          <ParsedEducationEditor
            education={data.education}
            onChange={(val) => onUpdate("education", val)}
          />
        </TabsContent>

        <TabsContent value="projects">
          <ParsedProjectsEditor
            projects={data.projects}
            onChange={(val) => onUpdate("projects", val)}
          />
        </TabsContent>
      </Tabs>

      {/* Sticky footer */}
      <div className="sticky bottom-0 border-t border-border bg-background py-4 flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          disabled={!isDirty || isConfirming}
        >
          <RotateCcw className="h-4 w-4" />
          Reset Changes
        </Button>
        <Button onClick={onConfirm} loading={isConfirming}>
          <CheckCircle className="h-4 w-4" />
          Confirm &amp; Apply to Profile
        </Button>
      </div>
    </div>
  );
}
