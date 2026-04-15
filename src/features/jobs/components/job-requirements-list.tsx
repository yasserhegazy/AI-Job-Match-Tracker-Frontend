import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  LoadingSpinner,
} from "@/shared/ui";
import type { JobRequirement, JobSkill } from "../types";

interface JobRequirementsListProps {
  requirements: JobRequirement[];
  skills: JobSkill[];
  loading?: boolean;
  error?: string | null;
}

export function JobRequirementsList({
  requirements,
  skills,
  loading = false,
  error,
}: JobRequirementsListProps) {
  if (loading) {
    return (
      <Card>
        <CardContent className="py-10 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-muted">
            <LoadingSpinner size="sm" />
            Loading requirements...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="py-10 text-center">
          <p className="text-sm text-danger">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (requirements.length === 0 && skills.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 text-center">
          <p className="text-sm text-muted">No parsed requirements or skills yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Requirements</CardTitle>
        </CardHeader>
        <CardContent>
          {requirements.length === 0 ? (
            <p className="text-sm text-muted">No requirements extracted yet.</p>
          ) : (
            <ul className="space-y-2">
              {requirements.map((requirement, index) => (
                <li
                  key={requirement.id ?? `${requirement.text}-${index}`}
                  className="text-sm text-muted"
                >
                  • {requirement.text}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Skills</CardTitle>
        </CardHeader>
        <CardContent>
          {skills.length === 0 ? (
            <p className="text-sm text-muted">No skills extracted yet.</p>
          ) : (
            <ul className="space-y-2">
              {skills.map((skill, index) => (
                <li key={skill.id ?? `${skill.name}-${index}`} className="text-sm text-muted">
                  • {skill.name}
                  {skill.required ? " (Required)" : ""}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
