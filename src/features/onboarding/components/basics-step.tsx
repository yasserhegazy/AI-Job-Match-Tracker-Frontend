"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Input,
  Label,
} from "@/shared/ui";
import { Select } from "@/shared/ui/select";
import { FormMessage } from "@/shared/ui/form-message";
import type { BasicsFormData } from "../types";

interface BasicsStepProps {
  form: BasicsFormData;
  errors: Record<string, string>;
  onFieldChange: (field: keyof BasicsFormData, value: string) => void;
}

export function BasicsStep({ form, errors, onFieldChange }: BasicsStepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Let&apos;s set up your profile</CardTitle>
        <CardDescription>
          Tell us a bit about yourself to get started.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name *</Label>
          <Input
            id="fullName"
            value={form.fullName}
            onChange={(e) => onFieldChange("fullName", e.target.value)}
            placeholder="John Doe"
          />
          {errors.fullName && <FormMessage>{errors.fullName}</FormMessage>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="headline">Professional Headline</Label>
          <Input
            id="headline"
            value={form.headline}
            onChange={(e) => onFieldChange("headline", e.target.value)}
            placeholder="Senior Backend Engineer"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={form.locationText}
              onChange={(e) => onFieldChange("locationText", e.target.value)}
              placeholder="San Francisco, CA"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="workMode">Work Mode</Label>
            <Select
              id="workMode"
              value={form.workModePreference}
              onChange={(e) =>
                onFieldChange("workModePreference", e.target.value)
              }
            >
              <option value="">No preference</option>
              <option value="remote">Remote</option>
              <option value="hybrid">Hybrid</option>
              <option value="onsite">On-site</option>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
