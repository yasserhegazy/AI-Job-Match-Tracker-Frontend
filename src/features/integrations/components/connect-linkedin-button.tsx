"use client";

import { Button } from "@/shared/ui";
import { Link2, RefreshCw } from "lucide-react";

interface ConnectLinkedInButtonProps {
  isConnected: boolean;
  connecting: boolean;
  syncing: boolean;
  onConnect: () => void;
  onSync: () => void;
}

export function ConnectLinkedInButton({
  isConnected,
  connecting,
  syncing,
  onConnect,
  onSync,
}: ConnectLinkedInButtonProps) {
  if (!isConnected) {
    return (
      <Button onClick={onConnect} loading={connecting}>
        <Link2 className="h-4 w-4" />
        Connect LinkedIn
      </Button>
    );
  }

  return (
    <Button variant="secondary" onClick={onSync} loading={syncing}>
      <RefreshCw className="h-4 w-4" />
      Sync LinkedIn
    </Button>
  );
}
