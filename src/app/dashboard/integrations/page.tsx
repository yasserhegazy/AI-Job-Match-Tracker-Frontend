"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  CardContent,
  LoadingSpinner,
  Separator,
} from "@/shared/ui";
import { useToast } from "@/shared/ui/toast";
import {
  ConnectGitHubButton,
  ConnectLinkedInButton,
  ConnectedAccountsList,
  EnrichmentReviewModal,
  GitHubRepositoriesList,
  SyncStatusCard,
  useConnectedAccounts,
  useGitHubSync,
  useIntegrationSyncRuns,
  useLinkedInSync,
} from "@/features/integrations";

export default function IntegrationsPage() {
  const { toast } = useToast();
  const {
    accounts,
    loading: accountsLoading,
    error: accountsError,
    disconnectingAccountId,
    fetchAccounts,
    disconnectAccount,
  } = useConnectedAccounts();
  const {
    repositories,
    repositoriesLoading,
    repositoriesError,
    connecting: githubConnecting,
    syncing: githubSyncing,
    updatingRepoId,
    fetchRepositories,
    connectGitHub,
    syncGitHub,
    updateRepository,
  } = useGitHubSync();
  const {
    connecting: linkedinConnecting,
    syncing: linkedinSyncing,
    error: linkedinError,
    connectLinkedIn,
    syncLinkedIn,
  } = useLinkedInSync();
  const {
    syncRuns,
    loading: syncRunsLoading,
    error: syncRunsError,
    fetchSyncRuns,
  } = useIntegrationSyncRuns();

  const [activeSyncAccountId, setActiveSyncAccountId] = useState<string | null>(
    null,
  );
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const githubAccount = useMemo(
    () => accounts.find((account) => account.provider === "github"),
    [accounts],
  );
  const linkedinAccount = useMemo(
    () => accounts.find((account) => account.provider === "linkedin"),
    [accounts],
  );

  const selectedRepositories = useMemo(
    () => repositories.filter((repo) => repo.isSelected),
    [repositories],
  );
  const resolvedActiveSyncAccountId =
    activeSyncAccountId ?? accounts[0]?.id ?? null;

  useEffect(() => {
    fetchAccounts();
  }, [fetchAccounts]);

  useEffect(() => {
    if (githubAccount) {
      fetchRepositories();
    }
  }, [githubAccount, fetchRepositories]);

  useEffect(() => {
    if (resolvedActiveSyncAccountId) {
      fetchSyncRuns(resolvedActiveSyncAccountId);
    }
  }, [resolvedActiveSyncAccountId, fetchSyncRuns]);

  const handleDisconnect = async (accountId: string) => {
    const ok = await disconnectAccount(accountId);
    if (ok) {
      toast("Account disconnected", "success");
      const updated = await fetchAccounts();
      if (updated.length === 0) {
        setActiveSyncAccountId(null);
      } else if (
        !updated.some((account) => account.id === resolvedActiveSyncAccountId)
      ) {
        setActiveSyncAccountId(updated[0].id);
      }
    } else {
      toast("Failed to disconnect account", "error");
    }
  };

  const handleConnectGitHub = async () => {
    const result = await connectGitHub();
    if (result) {
      toast(result.message || "GitHub connection started", "success");
      await fetchAccounts();
    } else {
      toast("Failed to connect GitHub", "error");
    }
  };

  const handleSyncGitHub = async () => {
    const result = await syncGitHub();
    if (result) {
      toast(result.message || "GitHub sync started", "success");
      await fetchAccounts();
      if (githubAccount) {
        setActiveSyncAccountId(githubAccount.id);
        await fetchSyncRuns(githubAccount.id);
      }
      await fetchRepositories();
    } else {
      toast("Failed to start GitHub sync", "error");
    }
  };

  const handleConnectLinkedIn = async () => {
    const result = await connectLinkedIn();
    if (result) {
      toast(result.message || "LinkedIn connection started", "success");
      await fetchAccounts();
    } else {
      toast("Failed to connect LinkedIn", "error");
    }
  };

  const handleSyncLinkedIn = async () => {
    const result = await syncLinkedIn();
    if (result) {
      toast(result.message || "LinkedIn sync started", "success");
      await fetchAccounts();
      if (linkedinAccount) {
        setActiveSyncAccountId(linkedinAccount.id);
        await fetchSyncRuns(linkedinAccount.id);
      }
    } else {
      toast("Failed to start LinkedIn sync", "error");
    }
  };

  const handleToggleRepository = async (repoId: string, isSelected: boolean) => {
    const updated = await updateRepository(repoId, { isSelected });
    if (!updated) {
      toast("Failed to update repository", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Integrations</h1>
        <p className="text-sm text-muted mt-1">
          Connect external accounts, run profile syncs, and choose GitHub sources.
        </p>
      </div>

      <Card>
        <CardContent className="py-4 space-y-4">
          <div className="flex flex-wrap gap-3">
            <ConnectGitHubButton
              isConnected={Boolean(githubAccount)}
              connecting={githubConnecting}
              syncing={githubSyncing}
              onConnect={handleConnectGitHub}
              onSync={handleSyncGitHub}
            />
            <ConnectLinkedInButton
              isConnected={Boolean(linkedinAccount)}
              connecting={linkedinConnecting}
              syncing={linkedinSyncing}
              onConnect={handleConnectLinkedIn}
              onSync={handleSyncLinkedIn}
            />
          </div>
          {(accountsError || linkedinError) && (
            <p className="text-sm text-danger">{accountsError || linkedinError}</p>
          )}
        </CardContent>
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Connected accounts</h2>
        {accountsLoading && accounts.length === 0 ? (
          <Card>
            <CardContent className="py-10 flex items-center justify-center">
              <LoadingSpinner />
            </CardContent>
          </Card>
        ) : (
          <ConnectedAccountsList
            accounts={accounts}
            disconnectingAccountId={disconnectingAccountId}
            onDisconnect={handleDisconnect}
          />
        )}
      </section>

      <Separator />

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">GitHub repositories</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setReviewModalOpen(true)}
            disabled={selectedRepositories.length === 0}
          >
            Review selected ({selectedRepositories.length})
          </Button>
        </div>
        {githubAccount ? (
          <GitHubRepositoriesList
            repositories={repositories}
            loading={repositoriesLoading}
            error={repositoriesError}
            updatingRepoId={updatingRepoId}
            onToggle={handleToggleRepository}
          />
        ) : (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="font-medium">GitHub not connected</p>
              <p className="text-sm text-muted mt-1">
                Connect GitHub to manage repository enrichment sources.
              </p>
            </CardContent>
          </Card>
        )}
      </section>

      <Separator />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Recent sync runs</h2>
        {accounts.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {accounts.map((account) => (
              <Button
                key={account.id}
                size="sm"
                variant={
                  resolvedActiveSyncAccountId === account.id
                    ? "default"
                    : "secondary"
                }
                onClick={() => setActiveSyncAccountId(account.id)}
                className="capitalize"
              >
                {account.provider}
              </Button>
            ))}
          </div>
        )}

        {!resolvedActiveSyncAccountId ? (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="text-sm text-muted">
                Connect an account to view sync history.
              </p>
            </CardContent>
          </Card>
        ) : syncRunsLoading ? (
          <Card>
            <CardContent className="py-10 flex items-center justify-center">
              <LoadingSpinner />
            </CardContent>
          </Card>
        ) : syncRunsError ? (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="text-sm text-danger">{syncRunsError}</p>
            </CardContent>
          </Card>
        ) : syncRuns.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="text-sm text-muted">No sync runs yet.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {syncRuns.map((run) => (
              <SyncStatusCard key={run.id} run={run} />
            ))}
          </div>
        )}
      </section>

      <EnrichmentReviewModal
        open={reviewModalOpen}
        onOpenChange={setReviewModalOpen}
        selectedRepositories={selectedRepositories}
        onConfirm={() => {
          toast(
            `Placeholder action for ${selectedRepositories.length} selected repositories`,
            "info",
          );
          setReviewModalOpen(false);
        }}
      />
    </div>
  );
}
