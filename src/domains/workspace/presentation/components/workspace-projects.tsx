import { ArrowUpRight, FolderKanban, ListTodo, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import type { OrganizationProject, OrganizationSummary, OrganizationWorkspace } from "@/domains/organization/presentation/types/organization-ui.types";
import { MemberAvatars } from "@/components/web/member-avatars";
import { CreateProjectDialog } from "@/domains/projects/presentation/components/create-project-dialog";
import { useDeleteProject } from "@/domains/projects/presentation/hooks/use-delete-project";
import { useDeleteWorkspace } from "@/domains/workspace/presentation/hooks/use-delete-workspace";
import { DeleteConfirmationDialog } from "@/components/web/delete-confirmation-dialog";

export function WorkspaceProjects({
  organization,
  workspace,
  onProjectSelect,
  onProjectCreated,
  onProjectDeleted,
  onWorkspaceDeleted,
}: {
  organization: OrganizationSummary;
  workspace: OrganizationWorkspace;
  onProjectSelect: (project: OrganizationProject) => void;
  onProjectCreated: (project: OrganizationProject) => void;
  onProjectDeleted: (projectId: string) => void;
  onWorkspaceDeleted: (workspaceId: string) => void;
}) {
  const [createProjectOpen, setCreateProjectOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<OrganizationProject | null>(null);
  const [deleteWorkspaceOpen, setDeleteWorkspaceOpen] = useState(false);
  const deleteProject = useDeleteProject();
  const deleteWorkspace = useDeleteWorkspace();

  function confirmDeleteProject() {
    if (!projectToDelete) return;
    deleteProject.mutate(projectToDelete.id, {
      onSuccess: () => {
        onProjectDeleted(projectToDelete.id);
        setProjectToDelete(null);
      },
    });
  }

  function confirmDeleteWorkspace() {
    deleteWorkspace.mutate(workspace.id, {
      onSuccess: () => {
        onWorkspaceDeleted(workspace.id);
        setDeleteWorkspaceOpen(false);
      },
    });
  }

  return (
    <>
      <DeleteConfirmationDialog
        isPending={deleteProject.isPending}
        onConfirm={confirmDeleteProject}
        onOpenChange={(open) => !open && !deleteProject.isPending && setProjectToDelete(null)}
        open={projectToDelete !== null}
        resource="project"
        resourceName={projectToDelete?.name ?? ""}
      />
      <DeleteConfirmationDialog
        isPending={deleteWorkspace.isPending}
        onConfirm={confirmDeleteWorkspace}
        onOpenChange={(open) => !open && !deleteWorkspace.isPending && setDeleteWorkspaceOpen(false)}
        open={deleteWorkspaceOpen}
        resource="workspace"
        resourceName={workspace.name}
      />
      <CreateProjectDialog
        onCreated={onProjectCreated}
        onOpenChange={setCreateProjectOpen}
        open={createProjectOpen}
        workspaceId={workspace.id}
      />
      <div className="mb-9">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          {organization.name} / Workspace
        </p>
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">{workspace.name}</h1>
          <Button
            aria-label={`Delete workspace ${workspace.name}`}
            className="text-muted-foreground hover:text-destructive"
            onClick={() => setDeleteWorkspaceOpen(true)}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <Trash2 />
          </Button>
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold">Projects</h2>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-muted-foreground">
            {workspace.projects.length} {workspace.projects.length === 1 ? "project" : "projects"}
          </span>
          <Button onClick={() => setCreateProjectOpen(true)} size="sm" type="button">
            <Plus />
            Create project
          </Button>
        </div>
      </div>

      {workspace.projects.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {workspace.projects.map((project) => (
            <Card className="relative p-0" key={project.id}>
              <Button
                aria-label={`Delete project ${project.name}`}
                className="absolute right-3 top-3 z-10 text-muted-foreground hover:text-destructive"
                onClick={() => setProjectToDelete(project)}
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <Trash2 />
              </Button>
              <Button
                className="group h-auto w-full flex-col items-stretch whitespace-normal p-5 text-left hover:bg-transparent"
                onClick={() => onProjectSelect(project)}
                type="button"
                variant="ghost"
              >
                <div className="flex w-full items-start justify-between">
                  <span className={`grid size-10 place-items-center rounded-lg`}>
                    <FolderKanban size={17} />
                  </span>
                  <ArrowUpRight className="text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <span className="mt-5 text-sm font-semibold">{project.name}</span>
                <span className="mt-1.5 min-h-10 text-xs leading-5 text-muted-foreground">
                  {project.description}
                </span>
                <CardContent className="mt-5 flex w-full flex-wrap items-center justify-between gap-2 border-t px-0 pt-3 pb-0">
                  <span className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                    <ListTodo size={13} />
                    {(project.tasks ?? []).filter((task) => !task.done).length} open tasks
                  </span>
                  <MemberAvatars people={["AM", "JL"]} />
                </CardContent>
              </Button>
            </Card>
          ))}
        </div>
      ) : (
        <Empty className="rounded-xl border bg-card">
          <EmptyHeader>
            <EmptyMedia variant="icon"><FolderKanban /></EmptyMedia>
            <EmptyTitle>No projects yet</EmptyTitle>
            <EmptyDescription>Create a project to start organizing work here.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </>
  );
}
