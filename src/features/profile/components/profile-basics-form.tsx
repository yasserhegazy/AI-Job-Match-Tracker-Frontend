"use client";

import { useState } from "react";
import { useProfile } from "../hooks/use-profile";
import { useToast } from "@/shared/ui/toast";
import {
  Button,
  Input,
  Label,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/ui";
import { Textarea } from "@/shared/ui/textarea";
import { Select } from "@/shared/ui/select";
import { FormMessage } from "@/shared/ui/form-message";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import { profileBasicsSchema, type ProfileBasicsFormData } from "../schemas";
import type { Profile } from "../types";

const workModeOptions = [
  { label: "No preference", value: "" },
  { label: "Remote", value: "remote" },
  { label: "Hybrid", value: "hybrid" },
  { label: "On-site", value: "onsite" },
];

interface ProfileBasicsFormProps {
  profile: Profile;
  onSaved?: (profile: Profile) => void;
}

export function ProfileBasicsForm({
  profile,
  onSaved,
}: ProfileBasicsFormProps) {
  const { updateProfile, loading } = useProfile();
  const { toast } = useToast();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const initialForm: ProfileBasicsFormData = {
    fullName: profile.fullName || "",
    headline: profile.headline || "",
    summary: profile.summary || "",
    locationText: profile.locationText || "",
    countryCode: profile.countryCode || "",
    yearsOfExperience: profile.yearsOfExperience,
    workModePreference: profile.workModePreference || "",
    linkedinUrl: profile.linkedinUrl || "",
    githubUrl: profile.githubUrl || "",
    portfolioUrl: profile.portfolioUrl || "",
  };
  const [form, setForm] = useState<ProfileBasicsFormData>(initialForm);

  const handleChange = (
    field: keyof ProfileBasicsFormData,
    value: string | number | null,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = profileBasicsSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0]);
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    const updated = await updateProfile(result.data);
    if (updated) {
      toast("Profile updated successfully", "success");
      onSaved?.(updated);
    } else {
      toast("Failed to update profile", "error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Personal Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                value={form.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                placeholder="John Doe"
              />
              {errors.fullName && <FormMessage>{errors.fullName}</FormMessage>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="headline">Headline</Label>
              <Input
                id="headline"
                value={form.headline}
                onChange={(e) => handleChange("headline", e.target.value)}
                placeholder="Senior Backend Engineer"
              />
              {errors.headline && <FormMessage>{errors.headline}</FormMessage>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="summary">Summary</Label>
            <Textarea
              id="summary"
              value={form.summary}
              onChange={(e) => handleChange("summary", e.target.value)}
              placeholder="Brief professional summary..."
              rows={4}
            />
            {errors.summary && <FormMessage>{errors.summary}</FormMessage>}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="locationText">Location</Label>
              <Input
                id="locationText"
                value={form.locationText}
                onChange={(e) => handleChange("locationText", e.target.value)}
                placeholder="San Francisco, CA"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="yearsOfExperience">Years of Experience</Label>
              <Input
                id="yearsOfExperience"
                type="number"
                min={0}
                max={50}
                value={form.yearsOfExperience ?? ""}
                onChange={(e) =>
                  handleChange(
                    "yearsOfExperience",
                    e.target.value ? Number(e.target.value) : null,
                  )
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="workModePreference">Work Mode</Label>
              <Select
                id="workModePreference"
                value={form.workModePreference}
                onChange={(e) =>
                  handleChange("workModePreference", e.target.value)
                }
              >
                {workModeOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Links</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="linkedinUrl">LinkedIn</Label>
              <Input
                id="linkedinUrl"
                value={form.linkedinUrl}
                onChange={(e) => handleChange("linkedinUrl", e.target.value)}
                placeholder="https://linkedin.com/in/..."
              />
              {errors.linkedinUrl && (
                <FormMessage>{errors.linkedinUrl}</FormMessage>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="githubUrl">GitHub</Label>
              <Input
                id="githubUrl"
                value={form.githubUrl}
                onChange={(e) => handleChange("githubUrl", e.target.value)}
                placeholder="https://github.com/..."
              />
              {errors.githubUrl && (
                <FormMessage>{errors.githubUrl}</FormMessage>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="portfolioUrl">Portfolio</Label>
              <Input
                id="portfolioUrl"
                value={form.portfolioUrl}
                onChange={(e) => handleChange("portfolioUrl", e.target.value)}
                placeholder="https://..."
              />
              {errors.portfolioUrl && (
                <FormMessage>{errors.portfolioUrl}</FormMessage>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" disabled={loading}>
          {loading ? <LoadingSpinner className="mr-2 h-4 w-4" /> : null}
          Save Changes
        </Button>
      </div>
    </form>
  );
}
