import { Clock3, History, Sparkles } from "lucide-react";
import { Badge, Card, CardContent } from "@/shared/ui";
import type { ApplicationTimelineItem } from "../types";

interface ApplicationEventItemProps {
  item: ApplicationTimelineItem;
}

export function ApplicationEventItem({ item }: ApplicationEventItemProps) {
  const isHistory = item.source === "history";

  return (
    <Card className="p-0">
      <CardContent className="px-4 py-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
              {isHistory ? (
                <History className="h-4 w-4 text-muted" />
              ) : (
                <Sparkles className="h-4 w-4 text-primary" />
              )}
              {item.title}
            </p>
            {item.description ? (
              <p className="text-sm text-muted">{item.description}</p>
            ) : null}
          </div>
          <div className="flex flex-col items-end gap-1">
            <Badge variant={isHistory ? "secondary" : "default"}>
              {isHistory ? "History" : "Event"}
            </Badge>
            <p className="flex items-center gap-1 text-xs text-muted">
              <Clock3 className="h-3.5 w-3.5" />
              {new Date(item.occurredAt).toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
