import { Badge, Button, Card, CardContent } from "@/shared/ui";
import { Link2, Trash2 } from "lucide-react";
import type { ConnectedAccount } from "../types";

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "Never";
  return new Date(dateStr).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

interface ConnectedAccountsListProps {
  accounts: ConnectedAccount[];
  disconnectingAccountId: string | null;
  onDisconnect: (accountId: string) => void;
}

export function ConnectedAccountsList({
  accounts,
  disconnectingAccountId,
  onDisconnect,
}: ConnectedAccountsListProps) {
  if (accounts.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 text-center">
          <Link2 className="mx-auto h-10 w-10 text-muted mb-3" />
          <p className="font-medium">No connected accounts</p>
          <p className="text-sm text-muted mt-1">
            Connect GitHub or LinkedIn to start enrichment syncs.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {accounts.map((account) => (
        <Card key={account.id}>
          <CardContent className="py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium capitalize">{account.provider}</p>
                  <Badge variant={account.status === "connected" ? "success" : "warning"}>
                    {account.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted truncate">
                  {account.displayName || account.username || "Connected account"}
                </p>
                <p className="text-xs text-muted mt-1">
                  Last sync: {formatDate(account.lastSyncedAt)}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                loading={disconnectingAccountId === account.id}
                onClick={() => onDisconnect(account.id)}
              >
                <Trash2 className="h-4 w-4" />
                Disconnect
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
