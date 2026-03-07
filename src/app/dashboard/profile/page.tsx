"use client";

import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/shared/ui/tabs";
import { Avatar } from "@/shared/ui/avatar";
import { Progress } from "@/shared/ui/progress";
import { Badge, Card, CardContent } from "@/shared/ui";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import {
  ProfileBasicsForm,
  TargetRolesEditor,
  SkillsEditor,
  ExperienceEditor,
  EducationEditor,
  ProjectsEditor,
  useProfile,
  useTargetRoles,
  useSkills,
  useExperiences,
  useEducation,
  useProjects,
} from "@/features/profile";
import { useToast } from "@/shared/ui/toast";

export default function ProfilePage() {
  const { profile, loading: profileLoading, fetchProfile } = useProfile();
  const {
    roles,
    loading: rolesLoading,
    fetchRoles,
    saveRoles,
  } = useTargetRoles();
  const {
    skills,
    searchResults,
    loading: skillsLoading,
    searching,
    fetchSkills,
    saveSkills,
    searchSkills,
    setSearchResults,
  } = useSkills();
  const {
    experiences,
    loading: expLoading,
    fetchExperiences,
    createExperience,
    updateExperience,
    deleteExperience,
  } = useExperiences();
  const {
    education,
    loading: eduLoading,
    fetchEducation,
    createEducation,
    updateEducation,
    deleteEducation,
  } = useEducation();
  const {
    projects,
    loading: projLoading,
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
  } = useProjects();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("basics");

  useEffect(() => {
    fetchProfile();
    fetchRoles();
    fetchSkills();
    fetchExperiences();
    fetchEducation();
    fetchProjects();
  }, [
    fetchProfile,
    fetchRoles,
    fetchSkills,
    fetchExperiences,
    fetchEducation,
    fetchProjects,
  ]);

  if (profileLoading && !profile) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner className="h-8 w-8" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-20">
        <p className="text-muted">Failed to load profile.</p>
      </div>
    );
  }

  const completionPct = profile.completionStatus?.percentage ?? 0;

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="py-6">
          <div className="flex items-center gap-4">
            <Avatar name={profile.fullName} size="lg" />
            <div className="flex-1 min-w-0">
              <h1 className="text-xl font-bold truncate">
                {profile.fullName || "Your Profile"}
              </h1>
              {profile.headline && (
                <p className="text-sm text-muted truncate">
                  {profile.headline}
                </p>
              )}
              {profile.locationText && (
                <p className="text-xs text-muted">{profile.locationText}</p>
              )}
            </div>
            <div className="hidden sm:flex flex-col items-end gap-1">
              <Badge>{completionPct}% complete</Badge>
              <Progress value={completionPct} className="w-32 h-1.5" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabbed Content */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        defaultValue="basics"
      >
        <TabsList className="w-full flex overflow-x-auto">
          <TabsTrigger value="basics">Basics</TabsTrigger>
          <TabsTrigger value="target-roles">Target Roles</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
        </TabsList>

        <TabsContent value="basics">
          <ProfileBasicsForm
            profile={profile}
            onSaved={(updated) => {
              fetchProfile();
            }}
          />
        </TabsContent>

        <TabsContent value="target-roles">
          <TargetRolesEditor
            roles={roles}
            loading={rolesLoading}
            onSave={async (r) => {
              await saveRoles(r);
              toast("Target roles updated", "success");
            }}
          />
        </TabsContent>

        <TabsContent value="skills">
          <SkillsEditor
            skills={skills}
            loading={skillsLoading}
            searching={searching}
            searchResults={searchResults}
            onSearch={searchSkills}
            onSave={async (s) => {
              await saveSkills(s);
              toast("Skills updated", "success");
            }}
            onClearSearch={() => setSearchResults([])}
          />
        </TabsContent>

        <TabsContent value="experience">
          <ExperienceEditor
            experiences={experiences}
            loading={expLoading}
            onCreate={async (data) => {
              await createExperience(data);
              toast("Experience added", "success");
            }}
            onUpdate={async (id, data) => {
              await updateExperience(id, data);
              toast("Experience updated", "success");
            }}
            onDelete={async (id) => {
              await deleteExperience(id);
              toast("Experience removed", "success");
            }}
          />
        </TabsContent>

        <TabsContent value="education">
          <EducationEditor
            education={education}
            loading={eduLoading}
            onCreate={async (data) => {
              await createEducation(data);
              toast("Education added", "success");
            }}
            onUpdate={async (id, data) => {
              await updateEducation(id, data);
              toast("Education updated", "success");
            }}
            onDelete={async (id) => {
              await deleteEducation(id);
              toast("Education removed", "success");
            }}
          />
        </TabsContent>

        <TabsContent value="projects">
          <ProjectsEditor
            projects={projects}
            loading={projLoading}
            onCreate={async (data) => {
              await createProject(data);
              toast("Project added", "success");
            }}
            onUpdate={async (id, data) => {
              await updateProject(id, data);
              toast("Project updated", "success");
            }}
            onDelete={async (id) => {
              await deleteProject(id);
              toast("Project removed", "success");
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
