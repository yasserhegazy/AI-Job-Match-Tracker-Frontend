export interface BasicsFormData {
  fullName: string;
  headline: string;
  locationText: string;
  workModePreference: string;
}

export interface OnboardingState {
  step: number;
  basicsForm: BasicsFormData;
  localRoles: string[];
  localSkills: { skillName: string }[];
  errors: Record<string, string>;
}

export const ONBOARDING_STEPS = [
  "Basics",
  "Target Roles",
  "Skills",
  "Resume",
] as const;

export type OnboardingStep = (typeof ONBOARDING_STEPS)[number];
