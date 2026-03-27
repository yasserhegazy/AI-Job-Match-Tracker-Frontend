export interface Resume {
  id: string;
  title: string;
  fileName: string;
  fileType: string;
  fileSizeBytes: number;
  isDefault: boolean;
  parsingStatus: string;
  uploadedAt: string;
}

export interface ResumeDetail extends Resume {
  archivedAt: string | null;
  checksum: string;
}

export interface ParseRun {
  id: string;
  baseResumeId: string;
  parserName: string;
  parserVersion: string;
  status: "pending" | "processing" | "completed" | "failed";
  errorMessage: string;
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
}

export interface ParseRunDetail extends ParseRun {
  parsedData: ParsedData | null;
}

export interface ParsedData {
  summary: string;
  skills: ParsedSkill[];
  experiences: ParsedExperience[];
  education: ParsedEducation[];
  projects: ParsedProject[];
}

export interface ParsedSkill {
  name: string;
}

export interface ParsedExperience {
  company_name: string;
  title: string;
  start_date: string;
  end_date: string;
  is_current: boolean;
  description: string;
}

export interface ParsedEducation {
  institution_name: string;
  degree_name: string;
  field_of_study: string;
  start_date: string;
  end_date: string;
}

export interface ParsedProject {
  name: string;
  description: string;
  repo_url: string;
}

export interface ConfirmParsedDataRequest {
  parsedData: ParsedData;
  updateSummary: boolean;
}

export interface ConfirmParsedDataResponse {
  applied: {
    summary: boolean;
    skills: number;
    experiences: number;
    education: number;
    projects: number;
  };
  message: string;
}
