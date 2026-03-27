"use client";

import { Button } from "@/shared/ui";
import { Progress } from "@/shared/ui/progress";
import { ArrowRight, ArrowLeft, Check, SkipForward } from "lucide-react";
import type { OnboardingStep } from "../types";

interface StepNavigationProps {
  steps: readonly OnboardingStep[];
  currentStep: number;
  progress: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  loading: boolean;
  onBack: () => void;
  onNext: () => void;
  onSkip: () => void;
}

export function StepNavigation({
  steps,
  currentStep,
  progress,
  isFirstStep,
  isLastStep,
  loading,
  onBack,
  onNext,
  onSkip,
}: StepNavigationProps) {
  return (
    <>
      {/* Progress header */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted">
          {steps.map((s, i) => (
            <span
              key={s}
              className={i <= currentStep ? "text-primary font-medium" : ""}
            >
              {s}
            </span>
          ))}
        </div>
        <Progress value={progress} />
      </div>

      {/* Navigation buttons (rendered below step content via flex order) */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack} disabled={isFirstStep}>
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </Button>
        <div className="flex gap-2">
          {!isLastStep && (
            <Button variant="ghost" onClick={onSkip}>
              Skip
              <SkipForward className="h-4 w-4 ml-1" />
            </Button>
          )}
          <Button onClick={onNext} disabled={loading}>
            {isLastStep ? (
              <>
                Finish
                <Check className="h-4 w-4 ml-1" />
              </>
            ) : (
              <>
                Next
                <ArrowRight className="h-4 w-4 ml-1" />
              </>
            )}
          </Button>
        </div>
      </div>
    </>
  );
}
