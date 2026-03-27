"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Input,
  Badge,
  Button,
} from "@/shared/ui";
import { FormMessage } from "@/shared/ui/form-message";
import { X, Plus } from "lucide-react";

interface TargetRolesStepProps {
  roles: string[];
  inputValue: string;
  errors: Record<string, string>;
  onInputChange: (value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}

export function TargetRolesStep({
  roles,
  inputValue,
  errors,
  onInputChange,
  onAdd,
  onRemove,
}: TargetRolesStepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>What roles are you targeting?</CardTitle>
        <CardDescription>
          Add up to 5 roles you&apos;re interested in. These help us match you
          with relevant opportunities.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {roles.map((role, i) => (
            <Badge key={i} className="flex items-center gap-1 px-3 py-1.5">
              {role}
              <button
                type="button"
                onClick={() => onRemove(i)}
                className="ml-1 rounded-full hover:bg-foreground/10 p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>

        {roles.length < 5 && (
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  onAdd();
                }
              }}
              placeholder="e.g., Backend Engineer"
              className="flex-1"
            />
            <Button type="button" variant="outline" size="sm" onClick={onAdd}>
              <Plus className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
        )}

        {errors.role && <FormMessage>{errors.role}</FormMessage>}

        {roles.length === 0 && (
          <p className="text-sm text-muted text-center py-4">
            No roles added yet. Add roles like &quot;Backend Engineer&quot;,
            &quot;Full-Stack Developer&quot;, etc.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
