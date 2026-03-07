"use client";

import { useOnboarding } from "../hooks/use-onboarding";
import { BasicsStep } from "./basics-step";
import { TargetRolesStep } from "./target-roles-step";
import { SkillsStep } from "./skills-step";
import { ResumeStep } from "./resume-step";
import { StepNavigation } from "./step-navigation";

export function OnboardingWizard() {
  const {
    step,
    steps,
    progress,
    isFirstStep,
    isLastStep,
    goBack,
    skip,
    handleNext,
    loading,
    uploading,
    basicsForm,
    updateBasicsField,
    errors,
    localRoles,
    roleInput,
    setRoleInput,
    addRole,
    removeRole,
    localSkills,
    searchQuery,
    showDropdown,
    searchResults,
    addSkill,
    removeSkill,
    handleSkillSearch,
    handleFileSelect,
  } = useOnboarding();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-8">
      <div className="w-full max-w-xl space-y-6">
        <StepNavigation
          steps={steps}
          currentStep={step}
          progress={progress}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          loading={loading}
          onBack={goBack}
          onNext={handleNext}
          onSkip={skip}
        />

        {step === 0 && (
          <BasicsStep
            form={basicsForm}
            errors={errors}
            onFieldChange={updateBasicsField}
          />
        )}

        {step === 1 && (
          <TargetRolesStep
            roles={localRoles}
            inputValue={roleInput}
            errors={errors}
            onInputChange={setRoleInput}
            onAdd={addRole}
            onRemove={removeRole}
          />
        )}

        {step === 2 && (
          <SkillsStep
            skills={localSkills}
            searchQuery={searchQuery}
            showDropdown={showDropdown}
            searchResults={searchResults}
            onSearchChange={handleSkillSearch}
            onAddSkill={addSkill}
            onRemoveSkill={removeSkill}
          />
        )}

        {step === 3 && (
          <ResumeStep uploading={uploading} onFileSelect={handleFileSelect} />
        )}
      </div>
    </div>
  );
}
