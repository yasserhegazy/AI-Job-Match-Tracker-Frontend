"use client";

import { BriefcaseBusiness } from "lucide-react";
import { EmptyState } from "@/shared/feedback/empty-state";
import { Skeleton } from "@/shared/feedback/skeleton";
import {
  Button,
  Card,
  CardContent,
  Input,
  Select,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/ui";
import { FormMessage } from "@/shared/ui/form-message";
import { APPLICATION_STATUS_OPTIONS, type ApplicationStatus } from "../types";
import type {
  ApplicationSummary,
  ApplicationsFilters,
  ApplicationsViewMode,
} from "../types";
import { ApplicationCard } from "./application-card";

interface ApplicationBoardProps {
  applications: ApplicationSummary[];
  filteredApplications: ApplicationSummary[];
  groupedApplications: Record<string, ApplicationSummary[]>;
  filters: ApplicationsFilters;
  viewMode: ApplicationsViewMode;
  loading?: boolean;
  error?: string | null;
  statusUpdating?: boolean;
  onRefresh: () => Promise<unknown> | void;
  onFiltersChange: (next: Partial<ApplicationsFilters>) => void;
  onViewModeChange: (mode: ApplicationsViewMode) => void;
  onStatusChange: (
    applicationId: string,
    status: ApplicationStatus,
  ) => Promise<void> | void;
}

export function ApplicationBoard({
  applications,
  filteredApplications,
  groupedApplications,
  filters,
  viewMode,
  loading,
  error,
  statusUpdating,
  onRefresh,
  onFiltersChange,
  onViewModeChange,
  onStatusChange,
}: ApplicationBoardProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="space-y-3 px-4 py-4">
          <div className="grid gap-3 sm:grid-cols-[1fr_220px]">
            <Input
              value={filters.search}
              onChange={(event) =>
                onFiltersChange({ search: event.target.value })
              }
              placeholder="Filter by company, title, location"
            />
            <Select
              value={filters.status}
              onChange={(event) =>
                onFiltersChange({ status: event.target.value })
              }
            >
              <option value="all">All statuses</option>
              {APPLICATION_STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <Tabs
              defaultValue="board"
              value={viewMode}
              onValueChange={(value) => onViewModeChange(value as ApplicationsViewMode)}
            >
              <TabsList>
                <TabsTrigger value="board">Board</TabsTrigger>
                <TabsTrigger value="list">List</TabsTrigger>
              </TabsList>
            </Tabs>

            <Button size="sm" variant="secondary" onClick={onRefresh}>
              Refresh
            </Button>
          </div>
        </CardContent>
      </Card>

      {loading && applications.length === 0 ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="h-32 w-full" />
          ))}
        </div>
      ) : filteredApplications.length === 0 ? (
        <EmptyState
          icon={BriefcaseBusiness}
          title="No applications found"
          description="Try a different search or filter selection."
        />
      ) : (
        <Tabs defaultValue="board" value={viewMode} className="space-y-4">
          <TabsContent value="board" className="mt-0">
            <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
              {APPLICATION_STATUS_OPTIONS.map((statusOption) => {
                const items = groupedApplications[statusOption.value] || [];
                return (
                  <Card key={statusOption.value}>
                    <CardContent className="space-y-3 px-3 py-3">
                      <p className="text-sm font-semibold text-foreground">
                        {statusOption.label} ({items.length})
                      </p>
                      <div className="space-y-2">
                        {items.length === 0 ? (
                          <p className="text-xs text-muted">No items</p>
                        ) : (
                          items.map((application) => (
                            <ApplicationCard
                              key={application.id}
                              application={application}
                              onStatusChange={onStatusChange}
                              statusUpdating={statusUpdating}
                            />
                          ))
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
          <TabsContent value="list" className="mt-0">
            <div className="space-y-2">
              {filteredApplications.map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  onStatusChange={onStatusChange}
                  statusUpdating={statusUpdating}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      )}

      {error ? <FormMessage>{error}</FormMessage> : null}
    </div>
  );
}
