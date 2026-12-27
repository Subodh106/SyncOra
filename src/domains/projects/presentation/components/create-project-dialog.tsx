"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { OrganizationProject } from "@/domains/organization/presentation/types/organization-ui.types";
import { useCreateProject } from "../hooks/use-create-project";

export function CreateProjectDialog({
  open,
  onOpenChange,
  workspaceId,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  workspaceId: string;
  onCreated: (project: OrganizationProject) => void;
}) {
  const [name, setName] = useState("");
  const createProject = useCreateProject();
  const [error, setError] = useState("");

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {

      const response = await createProject.mutateAsync({ workspaceId, name: name.trim() });
      onCreated(response.data);
      setName("");
      onOpenChange(false);
    } catch (error: any) {
      setError(error?.response?.data?.message ?? "Something went wrong. Please try again.")
    }
  }

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a project</DialogTitle>
          <DialogDescription>Start a focused place for tasks and discussions.</DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={handleCreate}
        >
          <div className="space-y-2">
            <Label htmlFor="project-name">Project name</Label>
            <Input
              autoFocus
              id="project-name"
              maxLength={80}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Mobile app"
              required
              value={name}
            />
          </div>
          <DialogFooter>
            <Button onClick={() => onOpenChange(false)} type="button" variant="outline">Cancel</Button>
            <Button disabled={!name.trim() || createProject.isPending} type="submit">
              {createProject.isPending ? "Creating…" : "Create project"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
