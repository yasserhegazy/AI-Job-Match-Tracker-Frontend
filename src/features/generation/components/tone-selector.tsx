import { Select } from "@/shared/ui/select";
import type { CoverLetterTone } from "../types";

const toneOptions: { label: string; value: CoverLetterTone }[] = [
  { label: "Formal", value: "formal" },
  { label: "Professional", value: "professional" },
  { label: "Confident", value: "confident" },
  { label: "Conversational", value: "conversational" },
  { label: "Enthusiastic", value: "enthusiastic" },
];

interface ToneSelectorProps {
  value?: string;
  onChange: (tone: CoverLetterTone) => void;
  disabled?: boolean;
  id?: string;
}

export function ToneSelector({ value, onChange, disabled, id }: ToneSelectorProps) {
  return (
    <Select
      id={id}
      value={value || "professional"}
      onChange={(e) => onChange(e.target.value as CoverLetterTone)}
      disabled={disabled}
    >
      {toneOptions.map((tone) => (
        <option key={tone.value} value={tone.value}>
          {tone.label}
        </option>
      ))}
    </Select>
  );
}
