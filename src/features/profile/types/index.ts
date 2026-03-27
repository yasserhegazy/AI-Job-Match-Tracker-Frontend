export interface Profile {
  id: string;
  fullName: string;
  headline: string;
  summary: string;
  locationText: string;
  countryCode: string;
  yearsOfExperience: number | null;
  workModePreference: string;
  linkedinUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  completionStatus: ProfileCompletionStatus;
}

export interface ProfileCompletionStatus {
  hasBasics: boolean;
  hasTargetRoles: boolean;
  hasSkills: boolean;
  hasExperience: boolean;
  hasEducation: boolean;
  hasProjects: boolean;
  hasResume: boolean;
  percentage: number;
}

export interface TargetRole {
  id: string;
  roleName: string;
  priority: number;
}

export interface ProfileSkill {
  id: string;
  skillId: string;
  skillName: string;
  skillSlug: string;
  skillCategory: string;
  proficiencyLevel: string;
  isPrimary: boolean;
}

export interface SkillSearchResult {
  id: string;
  slug: string;
  displayName: string;
  category: string;
}

export interface Experience {
  id: string;
  companyName: string;
  title: string;
  employmentType: string;
  locationText: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string;
}

export interface Education {
  id: string;
  institutionName: string;
  degreeName: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string | null;
  gradeText: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  repoUrl: string;
  demoUrl: string;
  startDate: string;
  endDate: string | null;
}
