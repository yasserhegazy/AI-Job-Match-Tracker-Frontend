"use client";

import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import { useDashboardData } from "./_hooks/use-dashboard-data";
import { WelcomeHero } from "./_components/welcome-hero";
import { StatsRow } from "./_components/stats-row";
import { ProfileCompletionCard } from "./_components/profile-completion-card";
import { ResumesCard } from "./_components/resumes-card";
import { QuickActions } from "./_components/quick-actions";
import { AllSetBanner } from "./_components/all-set-banner";

export default function DashboardPage() {
  const {
    profile,
    profileLoading,
    resumes,
    resumesLoading,
    completionPct,
    checklist,
    completedSteps,
    nextStep,
    setDefault,
    archiveResume,
  } = useDashboardData();

  if (profileLoading && !profile) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner className="h-8 w-8" />
      </div>
    );
  }

  const isComplete = completionPct === 100;

  return (
    <div className="space-y-6">
      <WelcomeHero
        fullName={profile?.fullName || ""}
        headline={profile?.headline || ""}
        completionPct={completionPct}
      />

      <StatsRow
        completedSteps={completedSteps}
        resumeCount={resumes.length}
        nextStep={nextStep}
      />

      <div className="grid gap-6 md:grid-cols-2">
        <ProfileCompletionCard
          completionPct={completionPct}
          checklist={checklist}
        />
        <ResumesCard
          resumes={resumes}
          loading={resumesLoading}
          onSetDefault={setDefault}
          onArchive={archiveResume}
        />
      </div>

      {!isComplete && <QuickActions />}
      {isComplete && resumes.length > 0 && <AllSetBanner />}
    </div>
  );
}
