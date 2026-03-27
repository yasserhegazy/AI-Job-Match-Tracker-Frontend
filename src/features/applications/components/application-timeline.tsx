import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui";
import { EmptyState } from "@/shared/feedback/empty-state";
import { Skeleton } from "@/shared/feedback/skeleton";
import { FormMessage } from "@/shared/ui/form-message";
import { Activity } from "lucide-react";
import { ApplicationEventItem } from "./application-event-item";
import type {
  ApplicationEvent,
  ApplicationHistoryItem,
  ApplicationTimelineItem,
} from "../types";

interface ApplicationTimelineProps {
  events: ApplicationEvent[];
  history: ApplicationHistoryItem[];
  loading?: boolean;
  error?: string | null;
}

function toTimelineItems(
  events: ApplicationEvent[],
  history: ApplicationHistoryItem[],
): ApplicationTimelineItem[] {
  const eventItems: ApplicationTimelineItem[] = events.map((item) => ({
    id: item.id,
    source: "event",
    title: item.title,
    description: item.description || undefined,
    occurredAt: item.occurredAt,
    metadata: item.metadata || undefined,
  }));

  const historyItems: ApplicationTimelineItem[] = history.map((item) => ({
    id: item.id,
    source: "history",
    title: `Updated ${item.field}`,
    description: `From \"${item.fromValue ?? "-"}\" to \"${item.toValue ?? "-"}\"`,
    occurredAt: item.changedAt,
  }));

  return [...eventItems, ...historyItems].sort(
    (a, b) =>
      new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime(),
  );
}

export function ApplicationTimeline({
  events,
  history,
  loading,
  error,
}: ApplicationTimelineProps) {
  const items = toTimelineItems(events, history);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, idx) => (
              <Skeleton key={idx} className="h-20 w-full" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={Activity}
            title="No timeline activity yet"
            description="Events and status changes will appear here."
            className="py-6"
          />
        ) : (
          <div className="space-y-2">
            {items.map((item) => (
              <ApplicationEventItem key={`${item.source}-${item.id}`} item={item} />
            ))}
          </div>
        )}

        {error ? <FormMessage className="mt-3">{error}</FormMessage> : null}
      </CardContent>
    </Card>
  );
}
