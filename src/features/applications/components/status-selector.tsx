import { Badge, Select } from "@/shared/ui";
import {
  APPLICATION_STATUS_OPTIONS,
  type ApplicationStatus,
} from "../types";

interface StatusSelectorProps {
  value: ApplicationStatus;
  onChange: (status: ApplicationStatus) => void;
  disabled?: boolean;
  id?: string;
}

function statusVariant(status: string) {
  if (["hired", "offer"].includes(status)) return "success" as const;
  if (["screening", "interviewing", "applied"].includes(status)) {
    return "warning" as const;
  }
  if (["rejected", "withdrawn"].includes(status)) return "danger" as const;
  return "secondary" as const;
}

export function StatusSelector({ value, onChange, disabled, id }: StatusSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <Badge variant={statusVariant(value)}>{value}</Badge>
      <Select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as ApplicationStatus)}
        disabled={disabled}
        className="max-w-[180px]"
      >
        {APPLICATION_STATUS_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </div>
  );
}
