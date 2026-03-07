"use client";

import { useState } from "react";
import {
  Button,
  Input,
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/ui";
import { FormMessage } from "@/shared/ui/form-message";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import { X, Plus } from "lucide-react";
import type { TargetRole } from "../types";

interface TargetRolesEditorProps {
  roles: TargetRole[];
  loading: boolean;
  onSave: (
    roles: { roleName: string; priority?: number }[],
  ) => Promise<unknown>;
}

export function TargetRolesEditor({
  roles,
  loading,
  onSave,
}: TargetRolesEditorProps) {
  const rolesKey = roles.map((r) => r.roleName).join(",");
  const [prevRolesKey, setPrevRolesKey] = useState(rolesKey);
  const [localRoles, setLocalRoles] = useState<string[]>(
    roles.map((r) => r.roleName),
  );
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);

  // Sync from props during render when roles change
  if (rolesKey !== prevRolesKey) {
    setPrevRolesKey(rolesKey);
    setLocalRoles(roles.map((r) => r.roleName));
    setDirty(false);
  }

  const addRole = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    if (localRoles.length >= 5) {
      setError("Maximum 5 target roles allowed.");
      return;
    }
    if (localRoles.includes(trimmed)) {
      setError("Role already added.");
      return;
    }
    setLocalRoles((prev) => [...prev, trimmed]);
    setInputValue("");
    setError(null);
    setDirty(true);
  };

  const removeRole = (index: number) => {
    setLocalRoles((prev) => prev.filter((_, i) => i !== index));
    setDirty(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addRole();
    }
  };

  const handleSave = async () => {
    const rolesData = localRoles.map((name, i) => ({
      roleName: name,
      priority: i + 1,
    }));
    await onSave(rolesData);
    setDirty(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Target Roles</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted">
          Add up to 5 roles you&apos;re targeting. These help us match you with
          relevant opportunities.
        </p>

        <div className="flex flex-wrap gap-2">
          {localRoles.map((role, i) => (
            <Badge key={i} className="flex items-center gap-1 px-3 py-1.5">
              {role}
              <button
                type="button"
                onClick={() => removeRole(i)}
                className="ml-1 rounded-full hover:bg-foreground/10 p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>

        {localRoles.length < 5 && (
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setError(null);
              }}
              onKeyDown={handleKeyDown}
              placeholder="e.g., Backend Engineer"
              className="flex-1"
            />
            <Button type="button" variant="outline" size="sm" onClick={addRole}>
              <Plus className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
        )}

        {error && <FormMessage>{error}</FormMessage>}

        {dirty && (
          <div className="flex justify-end">
            <Button
              type="button"
              onClick={handleSave}
              disabled={loading}
              size="sm"
            >
              {loading ? <LoadingSpinner className="mr-2 h-4 w-4" /> : null}
              Save Roles
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
