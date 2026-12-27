import { ArrowUpRight, FolderKanban, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import type {
  OrganizationSummary,
  OrganizationWorkspace,
} from "../types/organization-ui.types";
import { MemberAvatars } from "@/components/web/member-avatars";
import { CreateWorkspaceDialog } from "@/domains/workspace/presentation/components/create-workspace-dialog";
import { useDeleteWorkspace } from "@/domains/workspace/presentation/hooks/use-delete-workspace";
import { DeleteConfirmationDialog } from "@/components/web/delete-confirmation-dialog";

type OrganizationOverviewProps = {
  organization: OrganizationSummary;
  onWorkspaceSelect: (workspace: OrganizationWorkspace) => void;
  onWorkspaceCreated: (workspace: OrganizationWorkspace) => void;
  onWorkspaceDeleted: (workspaceId: string) => void;
};

export function OrganizationOverview({
  organization,
  onWorkspaceSelect,
  onWorkspaceCreated,
  onWorkspaceDeleted,
}: OrganizationOverviewProps) {
  const [createWorkspaceOpen, setCreateWorkspaceOpen] = useState(false);
  const [workspaceToDelete, setWorkspaceToDelete] = useState<OrganizationWorkspace | null>(null);
  const deleteWorkspace = useDeleteWorkspace();

  function confirmDeleteWorkspace() {
    if (!workspaceToDelete) return;
    deleteWorkspace.mutate(workspaceToDelete.id, {
      onSuccess: () => {
        onWorkspaceDeleted(workspaceToDelete.id);
        setWorkspaceToDelete(null);
      },
    });
  }

  return (
    <>
      <DeleteConfirmationDialog
        isPending={deleteWorkspace.isPending}
        onConfirm={confirmDeleteWorkspace}
        onOpenChange={(open) => !open && !deleteWorkspace.isPending && setWorkspaceToDelete(null)}
        open={workspaceToDelete !== null}
        resource="workspace"
        resourceName={workspaceToDelete?.name ?? ""}
      />
      <CreateWorkspaceDialog
        organizationId={organization.id}
        onCreated={onWorkspaceCreated}
        onOpenChange={setCreateWorkspaceOpen}
        open={createWorkspaceOpen}
      />
      <div className="mb-9">
        <p className="mb-3 text-xs text-muted-foreground">Your team workspace</p>
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          Organization
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{organization.name}</h1>
        <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
          A thoughtful space for your team to plan, create, and move work forward.
        </p>
      </div>

      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold">Your workspaces</h2>
        <Button onClick={() => setCreateWorkspaceOpen(true)} size="sm" type="button">
          <Plus />
          Create workspace
        </Button>
      </div>
      {organization.workspaces.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {organization.workspaces.map((workspace) => (
            <Card className="relative p-0" key={workspace.id}>
              <Button
                aria-label={`Delete workspace ${workspace.name}`}
                className="absolute right-3 top-3 z-10 text-muted-foreground hover:text-destructive"
                onClick={() => setWorkspaceToDelete(workspace)}
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <Trash2 />
              </Button>
              <Button
                className="group h-auto w-full flex-col items-stretch whitespace-normal p-4 text-left hover:bg-transparent"
                onClick={() => onWorkspaceSelect(workspace)}
                type="button"
                variant="ghost"
              >
                <div className="mb-6 flex w-full items-start justify-between">
                  <span className={`grid size-10 place-items-center rounded-lg `}>
                    <FolderKanban size={18} strokeWidth={1.7} />
                  </span>
                  <ArrowUpRight className="text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <span className="text-sm font-semibold">{workspace.name}</span>
                <CardContent className="mt-4 flex w-full items-center justify-between border-t px-0 pt-3 pb-0">
                  <span className="text-[11px] text-muted-foreground">
                    {workspace.projects.length} {workspace.projects.length === 1 ? "project" : "projects"}
                  </span>
                  <MemberAvatars />
                </CardContent>
              </Button>
            </Card>
          ))}
        </div>
      ) : (
        <Empty className="rounded-xl border bg-card">
          <EmptyHeader>
            <EmptyTitle>No workspaces yet</EmptyTitle>
            <EmptyDescription>Create a workspace to start organizing work.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </>
  );
}
