"use client";

import { useEffect } from "react";
import { FormMessage } from "@/shared/ui/form-message";
import { useToast } from "@/shared/ui/toast";
import {
  ApplicationBoard,
  useApplications,
  useUpdateApplicationStatus,
  type ApplicationStatus,
} from "@/features/applications";

export default function ApplicationsPage() {
  const { toast } = useToast();
  const {
    applications,
    filteredApplications,
    groupedApplications,
    filters,
    viewMode,
    loading,
    error,
    setApplications,
    setFilters,
    setViewMode,
    fetchApplications,
  } = useApplications();

  const {
    updating: updatingStatus,
    error: statusError,
    updateStatus,
  } = useUpdateApplicationStatus();

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const handleStatusChange = async (
    applicationId: string,
    status: ApplicationStatus,
  ) => {
    const updated = await updateStatus(status, applicationId);
    if (!updated) {
      toast("Failed to update status", "error");
      return;
    }

    setApplications((prev) =>
      prev.map((application) =>
        application.id === applicationId ? updated : application,
      ),
    );
    toast("Application status updated", "success");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Applications</h1>
        <p className="mt-1 text-sm text-muted">
          Track your opportunities in board and list views.
        </p>
      </div>

      <ApplicationBoard
        applications={applications}
        filteredApplications={filteredApplications}
        groupedApplications={groupedApplications}
        filters={filters}
        viewMode={viewMode}
        loading={loading}
        error={error}
        statusUpdating={updatingStatus}
        onRefresh={fetchApplications}
        onFiltersChange={(next) =>
          setFilters((prev) => ({
            ...prev,
            ...next,
          }))
        }
        onViewModeChange={setViewMode}
        onStatusChange={handleStatusChange}
      />

      {statusError ? <FormMessage>{statusError}</FormMessage> : null}
    </div>
  );
}
