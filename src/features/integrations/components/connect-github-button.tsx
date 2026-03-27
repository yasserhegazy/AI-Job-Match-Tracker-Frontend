"use client";

import { Button } from "@/shared/ui";
import { Github, RefreshCw } from "lucide-react";

interface ConnectGitHubButtonProps {
  isConnected: boolean;
  connecting: boolean;
  syncing: boolean;
  onConnect: () => void;
  onSync: () => void;
}

export function ConnectGitHubButton({
  isConnected,
  connecting,
  syncing,
  onConnect,
  onSync,
}: ConnectGitHubButtonProps) {
  if (!isConnected) {
    return (
      <Button onClick={onConnect} loading={connecting}>
        <Github className="h-4 w-4" />
        Connect GitHub
      </Button>
    );
  }

  return (
    <Button variant="secondary" onClick={onSync} loading={syncing}>
      <RefreshCw className="h-4 w-4" />
      Sync GitHub
    </Button>
  );
}
