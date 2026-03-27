import { Input, Select } from "@/shared/ui";
import type { JobListParams } from "../types";

interface JobFiltersProps {
  filters: JobListParams;
  onChange: (next: JobListParams) => void;
}

export function JobFilters({ filters, onChange }: JobFiltersProps) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Input
        placeholder="Search by role, company, location..."
        value={filters.search ?? ""}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
      />

      <Select
        value={filters.status ?? "all"}
        onChange={(e) =>
          onChange({ ...filters, status: e.target.value as JobListParams["status"] })
        }
      >
        <option value="all">All statuses</option>
        <option value="draft">Draft</option>
        <option value="processing">Processing</option>
        <option value="ready">Ready</option>
        <option value="parsed">Parsed</option>
        <option value="failed">Failed</option>
      </Select>

      <Select
        value={filters.sourceType ?? "all"}
        onChange={(e) =>
          onChange({
            ...filters,
            sourceType: e.target.value as JobListParams["sourceType"],
          })
        }
      >
        <option value="all">All sources</option>
        <option value="text">Text</option>
        <option value="url">URL</option>
      </Select>
    </div>
  );
}
