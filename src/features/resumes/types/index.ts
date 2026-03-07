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
