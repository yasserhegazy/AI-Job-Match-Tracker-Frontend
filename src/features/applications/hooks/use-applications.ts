"use client";

import { useCallback, useMemo, useState } from "react";
import { applicationsService } from "../api/applications.service";
import type {
  ApplicationSummary,
  ApplicationsFilters,
  ApplicationsViewMode,
} from "../types";

const INITIAL_FILTERS: ApplicationsFilters = {
  search: "",
  status: "all",
};

export function useApplications() {
  const [applications, setApplications] = useState<ApplicationSummary[]>([]);
  const [filters, setFilters] = useState<ApplicationsFilters>(INITIAL_FILTERS);
  const [viewMode, setViewMode] = useState<ApplicationsViewMode>("board");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await applicationsService.list();
      setApplications(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load applications");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const filteredApplications = useMemo(() => {
    const searchValue = filters.search.trim().toLowerCase();

    return applications.filter((application) => {
      const matchesStatus =
        filters.status === "all" || application.status === filters.status;
      const matchesSearch =
        !searchValue ||
        application.companyName.toLowerCase().includes(searchValue) ||
        application.jobTitle.toLowerCase().includes(searchValue) ||
        application.location?.toLowerCase().includes(searchValue);

      return matchesStatus && matchesSearch;
    });
  }, [applications, filters.search, filters.status]);

  const groupedApplications = useMemo(() => {
    return filteredApplications.reduce<Record<string, ApplicationSummary[]>>(
      (groups, application) => {
        const key = application.status || "unknown";
        if (!groups[key]) groups[key] = [];
        groups[key].push(application);
        return groups;
      },
      {},
    );
  }, [filteredApplications]);

  return {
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
  };
}
