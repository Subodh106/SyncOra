import { ArrowUpRight, FolderKanban, ListTodo, Plus } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import type { OrganizationProject, OrganizationSummary, OrganizationWorkspace } from "../types/organization-ui.types";
import { MemberAvatars } from "./member-avatars";
import { CreateProjectDialog } from "@/domains/projects/presentation/components/create-project-dialog";

export function WorkspaceProjects({
  organization,
  workspace,
  onProjectSelect,
  onProjectCreated,
}: {
  organization: OrganizationSummary;
  workspace: OrganizationWorkspace;
  onProjectSelect: (project: OrganizationProject) => void;
  onProjectCreated: (project: OrganizationProject) => void;
}) {
  const [createProjectOpen, setCreateProjectOpen] = useState(false);
  return (
    <>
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
        <h1 className="text-3xl font-semibold tracking-tight">{workspace.name}</h1>
        <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">{workspace.description}</p>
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
            <Card className="p-0" key={project.id}>
              <Button
                className="group h-auto w-full flex-col items-stretch whitespace-normal p-5 text-left hover:bg-transparent"
                onClick={() => onProjectSelect(project)}
                type="button"
                variant="ghost"
              >
                <div className="flex w-full items-start justify-between">
                  <span className={`grid size-10 place-items-center rounded-lg ${project.statusColor}`}>
                    <FolderKanban size={17} />
                  </span>
                  <ArrowUpRight className="text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <span className="mt-5 text-sm font-semibold">{project.name}</span>
                <span className="mt-1.5 min-h-10 text-xs leading-5 text-muted-foreground">
                  {project.description}
                </span>
                <CardContent className="mt-5 flex w-full flex-wrap items-center justify-between gap-2 border-t px-0 pt-3 pb-0">
                  <Badge className={project.statusColor} variant="secondary">{project.status}</Badge>
                  <span className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                    <ListTodo size={13} />
                    {project.tasks.filter((task) => !task.done).length} open tasks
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
