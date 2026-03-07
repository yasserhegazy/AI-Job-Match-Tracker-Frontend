"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/shared/ui/card";
import { Button, Input, Label } from "@/shared/ui";
import { Select } from "@/shared/ui/select";
import { FileUpload } from "@/shared/ui/file-upload";
import { Progress } from "@/shared/ui/progress";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import { FormMessage } from "@/shared/ui/form-message";
import { useToast } from "@/shared/ui/toast";
import { useProfile } from "@/features/profile/hooks/use-profile";
import { useSkills } from "@/features/profile/hooks/use-skills";
import { useResumes } from "@/features/resumes/hooks/use-resumes";
import { ArrowRight, ArrowLeft, Check, SkipForward } from "lucide-react";

const STEPS = ["Basics", "Skills", "Resume"];

export default function ProfileSetupPage() {
  const router = useRouter();
  const {
    profile,
    fetchProfile,
    updateProfile,
    loading: profileLoading,
  } = useProfile();
  const {
    skills,
    searchResults,
    fetchSkills,
    saveSkills,
    searchSkills,
    setSearchResults,
  } = useSkills();
  const { uploadResume, uploading } = useResumes();
  const { toast } = useToast();

  const [step, setStep] = useState(0);
  const [basicsForm, setBasicsForm] = useState({
    fullName: "",
    headline: "",
    locationText: "",
    workModePreference: "",
  });
  const [localSkills, setLocalSkills] = useState<{ skillName: string }[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [didSyncProfile, setDidSyncProfile] = useState(false);
  const [didSyncSkills, setDidSyncSkills] = useState(false);

  useEffect(() => {
    fetchProfile();
    fetchSkills();
  }, [fetchProfile, fetchSkills]);

  // Sync profile data during render (React 19 pattern)
  if (profile && !didSyncProfile) {
    setDidSyncProfile(true);
    setBasicsForm({
      fullName: profile.fullName || "",
      headline: profile.headline || "",
      locationText: profile.locationText || "",
      workModePreference: profile.workModePreference || "",
    });
  }

  // Sync skills during render
  if (skills.length > 0 && !didSyncSkills) {
    setDidSyncSkills(true);
    setLocalSkills(skills.map((s) => ({ skillName: s.skillName })));
  }

  const handleNext = async () => {
    if (step === 0) {
      if (!basicsForm.fullName.trim()) {
        setErrors({ fullName: "Full name is required." });
        return;
      }
      setErrors({});
      await updateProfile(basicsForm);
      toast("Profile basics saved", "success");
    }
    if (step === 1) {
      if (localSkills.length > 0) {
        await saveSkills(localSkills.map((s) => ({ skillName: s.skillName })));
        toast("Skills saved", "success");
      }
    }
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      router.push("/dashboard");
    }
  };

  const handleFileSelect = async (file: File) => {
    const result = await uploadResume(file, file.name.replace(/\.[^.]+$/, ""));
    if (result) {
      toast("Resume uploaded!", "success");
    }
  };

  const addSkill = (name: string) => {
    if (
      localSkills.some((s) => s.skillName.toLowerCase() === name.toLowerCase())
    )
      return;
    setLocalSkills((prev) => [...prev, { skillName: name }]);
    setSearchQuery("");
    setShowDropdown(false);
    setSearchResults([]);
  };

  const removeSkill = (index: number) => {
    setLocalSkills((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-8">
      <div className="w-full max-w-xl space-y-6">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted">
            {STEPS.map((s, i) => (
              <span
                key={s}
                className={i <= step ? "text-primary font-medium" : ""}
              >
                {s}
              </span>
            ))}
          </div>
          <Progress value={((step + 1) / STEPS.length) * 100} />
        </div>

        {/* Step 0: Basics */}
        {step === 0 && (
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
                  value={basicsForm.fullName}
                  onChange={(e) => {
                    setBasicsForm((f) => ({ ...f, fullName: e.target.value }));
                    setErrors({});
                  }}
                  placeholder="John Doe"
                />
                {errors.fullName && (
                  <FormMessage>{errors.fullName}</FormMessage>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="headline">Professional Headline</Label>
                <Input
                  id="headline"
                  value={basicsForm.headline}
                  onChange={(e) =>
                    setBasicsForm((f) => ({ ...f, headline: e.target.value }))
                  }
                  placeholder="Senior Backend Engineer"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={basicsForm.locationText}
                    onChange={(e) =>
                      setBasicsForm((f) => ({
                        ...f,
                        locationText: e.target.value,
                      }))
                    }
                    placeholder="San Francisco, CA"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="workMode">Work Mode</Label>
                  <Select
                    id="workMode"
                    value={basicsForm.workModePreference}
                    onChange={(e) =>
                      setBasicsForm((f) => ({
                        ...f,
                        workModePreference: e.target.value,
                      }))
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
        )}

        {/* Step 1: Skills */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Add your skills</CardTitle>
              <CardDescription>
                Search and add your top technical skills.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Input
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value.length >= 2) {
                      searchSkills(e.target.value);
                      setShowDropdown(true);
                    } else {
                      setShowDropdown(false);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && searchQuery.trim()) {
                      e.preventDefault();
                      addSkill(searchQuery.trim());
                    }
                  }}
                  placeholder="Search skills..."
                />
                {showDropdown &&
                  (searchResults.length > 0 || searchQuery.length >= 2) && (
                    <div className="absolute z-10 mt-1 w-full rounded-lg border border-border bg-background shadow-lg max-h-40 overflow-y-auto">
                      {searchResults.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => addSkill(s.displayName)}
                          className="w-full px-3 py-2 text-left text-sm hover:bg-surface"
                        >
                          {s.displayName}
                        </button>
                      ))}
                      {searchResults.length === 0 && searchQuery.trim() && (
                        <button
                          type="button"
                          onClick={() => addSkill(searchQuery.trim())}
                          className="w-full px-3 py-2 text-left text-sm text-primary hover:bg-surface"
                        >
                          + Add &quot;{searchQuery.trim()}&quot;
                        </button>
                      )}
                    </div>
                  )}
              </div>
              <div className="flex flex-wrap gap-2">
                {localSkills.map((s, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
                  >
                    {s.skillName}
                    <button
                      type="button"
                      onClick={() => removeSkill(i)}
                      className="hover:text-red-500"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              {localSkills.length === 0 && (
                <p className="text-sm text-muted text-center py-4">
                  Start typing to search and add skills.
                </p>
              )}
            </CardContent>
          </Card>
        )}

        {/* Step 2: Resume */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Upload your resume</CardTitle>
              <CardDescription>
                Upload a base resume in PDF or DOCX format. You can skip this
                and upload later.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FileUpload
                accept=".pdf,.docx"
                maxSize={10 * 1024 * 1024}
                onFileSelect={handleFileSelect}
                disabled={uploading}
              />
              {uploading && (
                <div className="flex items-center gap-2 mt-3 text-sm text-muted">
                  <LoadingSpinner className="h-4 w-4" />
                  Uploading...
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => setStep(step - 1)}
            disabled={step === 0}
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
          <div className="flex gap-2">
            {step < STEPS.length - 1 && (
              <Button variant="ghost" onClick={() => setStep(step + 1)}>
                Skip
                <SkipForward className="h-4 w-4 ml-1" />
              </Button>
            )}
            <Button onClick={handleNext} disabled={profileLoading}>
              {step === STEPS.length - 1 ? (
                <>
                  Finish
                  <Check className="h-4 w-4 ml-1" />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="h-4 w-4 ml-1" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
