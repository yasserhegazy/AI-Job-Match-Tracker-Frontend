"use client";

import { Select } from "@/shared/ui";
import type { ExportFormat } from "../types";

const defaultFormats: ExportFormat[] = ["pdf", "docx", "txt", "json"];

interface ExportFormatSelectorProps {
  id?: string;
  value: ExportFormat;
  disabled?: boolean;
  formats?: ExportFormat[];
  onChange: (format: ExportFormat) => void;
}

export function ExportFormatSelector({
  id,
  value,
  disabled,
  formats = defaultFormats,
  onChange,
}: ExportFormatSelectorProps) {
  return (
    <Select
      id={id}
      value={value}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value as ExportFormat)}
    >
      {formats.map((format) => (
        <option key={format} value={format}>
          {format.toUpperCase()}
        </option>
      ))}
    </Select>
  );
}
