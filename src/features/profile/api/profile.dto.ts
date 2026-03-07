export interface UpdateProfileRequest {
  fullName?: string;
  headline?: string;
  summary?: string;
  locationText?: string;
  countryCode?: string;
  yearsOfExperience?: number | null;
  workModePreference?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
}

export interface SetTargetRolesRequest {
  roles: { roleName: string; priority?: number }[];
}

export interface SetSkillsRequest {
  skills: {
    skillId?: string;
    skillName?: string;
    proficiencyLevel?: string;
  }[];
}

export interface CreateExperienceRequest {
  companyName: string;
  title: string;
  employmentType?: string;
  locationText?: string;
  startDate?: string;
  endDate?: string | null;
  isCurrent?: boolean;
  description?: string;
}

export type UpdateExperienceRequest = Partial<CreateExperienceRequest>;

export interface CreateEducationRequest {
  institutionName: string;
  degreeName?: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string | null;
  gradeText?: string;
  description?: string;
}

export type UpdateEducationRequest = Partial<CreateEducationRequest>;

export interface CreateProjectRequest {
  name: string;
  description?: string;
  repoUrl?: string;
  demoUrl?: string;
  startDate?: string;
  endDate?: string | null;
}

export type UpdateProjectRequest = Partial<CreateProjectRequest>;
