import Link from "next/link";
import { Building2, CalendarDays, MapPin } from "lucide-react";
import { Button, Card, CardContent } from "@/shared/ui";
import { StatusSelector } from "./status-selector";
import type { ApplicationSummary, ApplicationStatus } from "../types";

interface ApplicationCardProps {
  application: ApplicationSummary;
  onStatusChange: (
    applicationId: string,
    status: ApplicationStatus,
  ) => Promise<void> | void;
  statusUpdating?: boolean;
}

export function ApplicationCard({
  application,
  onStatusChange,
  statusUpdating,
}: ApplicationCardProps) {
  return (
    <Card className="p-0">
      <CardContent className="space-y-4 px-4 py-4">
        <div>
          <p className="font-semibold text-foreground">{application.jobTitle}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
            <Building2 className="h-3.5 w-3.5" />
            {application.companyName}
          </p>
          {application.location ? (
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="h-3.5 w-3.5" />
              {application.location}
            </p>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-2">
          <StatusSelector
            value={application.status}
            onChange={(status) => onStatusChange(application.id, status)}
            disabled={statusUpdating}
          />
          <Button asChild size="sm" variant="secondary">
            <Link href={`/dashboard/applications/${application.id}`}>Open</Link>
          </Button>
        </div>

        <p className="flex items-center gap-1.5 text-xs text-muted">
          <CalendarDays className="h-3.5 w-3.5" />
          Updated {new Date(application.updatedAt).toLocaleString()}
        </p>
      </CardContent>
    </Card>
  );
}
