"use client";

import { useCallback, useState } from "react";
import { applicationsService } from "../api/applications.service";
import type {
  Application,
  ApplicationEvent,
  ApplicationHistoryItem,
} from "../types";

export function useApplication() {
  const [application, setApplication] = useState<Application | null>(null);
  const [events, setEvents] = useState<ApplicationEvent[]>([]);
  const [history, setHistory] = useState<ApplicationHistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchApplication = useCallback(async (applicationId: string) => {
    setLoading(true);
    setError(null);

    try {
      const [applicationData, eventData, historyData] = await Promise.all([
        applicationsService.getById(applicationId),
        applicationsService.listEvents(applicationId),
        applicationsService.listHistory(applicationId),
      ]);

      setApplication(applicationData);
      setEvents(eventData);
      setHistory(historyData);

      return {
        application: applicationData,
        events: eventData,
        history: historyData,
      };
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load application");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    application,
    events,
    history,
    loading,
    error,
    setApplication,
    fetchApplication,
  };
}
