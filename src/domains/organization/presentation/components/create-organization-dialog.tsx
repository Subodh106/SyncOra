"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";
import { useCreateOrganization } from "../hooks/use-create-organization";
import type { CreatedOrganization } from "../features/organization.api";

type CreateOrganizationDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: (organization: CreatedOrganization) => void;
};

export function CreateOrganizationDialog({
  open,
  onOpenChange,
  onCreated,
}: CreateOrganizationDialogProps) {
  const [name, setName] = useState("");
  const createOrganization = useCreateOrganization();
  const [error,setError] = useState("");
  
  function handleOpenChange(nextOpen: boolean) {
    onOpenChange(nextOpen);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const response = await createOrganization.mutateAsync(name);
      onCreated(response.data);
      setName("");
      handleOpenChange(false);
    } catch (error:any) {
      setError(
            error?.response?.data?.message ?? "Something went wrong. Please try again."
        );
    }
  }

  return (
    <Dialog onOpenChange={handleOpenChange} open={open}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create an organization</DialogTitle>
          <DialogDescription>
            Give your team a shared home for its workspaces and projects.
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="organization-name">Organization name</Label>
            <Input
              autoFocus
              id="organization-name"
              maxLength={80}
              onChange={(event) => {
                setName(event.target.value);
                if (createOrganization.error) createOrganization.reset();
              }}
              placeholder="e.g. Acme Studio"
              required
              value={name}
            />
          </div>
          {error && (
            <p aria-live="polite" className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
          <DialogFooter>
            <Button
              disabled={createOrganization.isPending}
              onClick={() => handleOpenChange(false)}
              type="button"
              variant="outline"
            >
              Cancel
            </Button>
            <Button
              disabled={!name.trim() || createOrganization.isPending}
              type="submit"
            >
              {createOrganization.isPending ? "Creating…" : "Create organization"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
