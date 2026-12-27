"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { OrganizationWorkspace } from "@/domains/organization/presentation/types/organization-ui.types";
import { useCreateWorkspace } from "../hooks/use-create-workspace";

export function CreateWorkspaceDialog({
  open,
  onOpenChange,
  organizationId,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organizationId: string;
  onCreated: (workspace: OrganizationWorkspace) => void;
}) {
  const [name, setName] = useState("");
  const [erro,setError] = useState("");
  const createWorkspace = useCreateWorkspace();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const response = await createWorkspace.mutateAsync({organizationId,name});
      onCreated(response.data);
      setName("");
    } catch (error:any) {
      setError(
            error?.response?.data?.message ?? "Something went wrong. Please try again."
        );
    }
  }

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a workspace</DialogTitle>
          <DialogDescription>Add a new area for projects and team work.</DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="workspace-name">Workspace name</Label>
            <Input
              autoFocus
              id="workspace-name"
              maxLength={80}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Engineering"
              required
              value={name}
            />
          </div>
          <DialogFooter>
            <Button onClick={() => onOpenChange(false)} type="button" variant="outline">Cancel</Button>
            <Button disabled={!name.trim() || createWorkspace.isPending} type="submit">
              {createWorkspace.isPending ? "Creating…" : "Create workspace"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
