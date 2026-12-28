"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { AvatarGroup, Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { OrganizationSidebar } from "./organization-sidebar";
import { OrganizationOverview } from "./organization-overview";
import { WorkspaceProjects } from "@/domains/workspace/presentation/components/workspace-projects";
import { ProjectDetail } from "@/domains/projects/presentation/components/project-detail";
import type { CreatedOrganization } from "../features/organization.api";
import type {
  OrganizationProject,
  OrganizationSummary,
  OrganizationWorkspace,
} from "../types/organization-ui.types";
import { useGetCurrentUser } from "@/domains/identity/presentation/hooks/queryHooks/use-current-user";

export function OrganizationPage() {
  const [organizations, setOrganizations] = useState<OrganizationSummary[]>([]);
  const [activeOrganizationId, setActiveOrganizationId] = useState("");
  const [expandedOrganizationId, setExpandedOrganizationId] = useState("");
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [hasWorkspaceSelection, setHasWorkspaceSelection] = useState(false);
  const [hasProjectSelection, setHasProjectSelection] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const { data, isPending } = useGetCurrentUser();

  console.log(data?.data?.activeOrganizationMemberShip)
  const backendOrganization = data?.data.activeOrganizationMemberShip?.organization;
  const backendOrganizations: OrganizationSummary[] = backendOrganization
    ? [{
        id: backendOrganization.id,
        name: backendOrganization.name,
        workspaces: backendOrganization.workspaces,
      }]
    : [];
  const resolvedOrganizations = organizations.length > 0 ? organizations : backendOrganizations;
  const backendActiveOrganizationId = backendOrganization?.id ?? "";
  const resolvedActiveOrganizationId = activeOrganizationId || backendActiveOrganizationId;
  const resolvedExpandedOrganizationId = expandedOrganizationId || backendActiveOrganizationId;
  const resolvedActiveWorkspaceId =
    hasWorkspaceSelection ? activeWorkspaceId : data?.data.activeWorkspaceMemberShip?.workspace.id ?? null;
  const resolvedActiveProjectId =
    hasProjectSelection ? activeProjectId : data?.data.activeProjectMemberShip?.projects.id ?? null;

  const activeOrganization =
    resolvedOrganizations.find((organization) => organization.id === resolvedActiveOrganizationId) ??
    resolvedOrganizations[0] ??
    null;
  const activeWorkspace =
    activeOrganization?.workspaces.find((workspace) => workspace.id === resolvedActiveWorkspaceId) ?? null;
  const activeProject =
    activeWorkspace?.projects.find((project) => project.id === resolvedActiveProjectId) ?? null;

  function selectOrganization(organization: OrganizationSummary) {
    setActiveOrganizationId(organization.id);
    setExpandedOrganizationId(organization.id);
    setActiveWorkspaceId(null);
    setActiveProjectId(null);
    setHasWorkspaceSelection(true);
    setHasProjectSelection(true);
  }

  function selectWorkspace(workspace: OrganizationWorkspace) {
    setActiveWorkspaceId(workspace.id);
    setActiveProjectId(null);
    setHasWorkspaceSelection(true);
    setHasProjectSelection(true);
  }

  function selectProject(project: OrganizationProject) {
    setActiveProjectId(project.id);
    setHasProjectSelection(true);
  }

  function handleOrganizationCreated(created: CreatedOrganization) {
    const organization: OrganizationSummary = {
      id: created.id,
      name: created.name,
      workspaces: [],
    };
    setOrganizations((current) => [
      organization,
      ...current.filter((existing) => existing.id !== organization.id),
    ]);
    selectOrganization(organization);
  }

  function handleWorkspaceCreated(organizationId: string, workspace: OrganizationWorkspace) {
    setOrganizations((current) =>
      (current.length > 0 ? current : resolvedOrganizations).map((organization) =>
        organization.id === organizationId
          ? { ...organization, workspaces: [...organization.workspaces, workspace] }
          : organization,
      ),
    );
    const organization = resolvedOrganizations.find((item) => item.id === organizationId);
    if (organization) selectOrganization(organization);
    setActiveWorkspaceId(workspace.id);
    setHasWorkspaceSelection(true);
  }

  function handleProjectCreated(
    organizationId: string,
    workspaceId: string,
    project: OrganizationProject,
  ) {
    setOrganizations((current) =>
      (current.length > 0 ? current : resolvedOrganizations).map((organization) =>
        organization.id === organizationId
          ? {
              ...organization,
              workspaces: organization.workspaces.map((workspace) =>
                workspace.id === workspaceId
                  ? { ...workspace, projects: [...workspace.projects, project] }
                  : workspace,
              ),
            }
          : organization,
      ),
    );
  }

  function handleWorkspaceDeleted(organizationId: string, workspaceId: string) {
    setOrganizations((current) =>
      (current.length > 0 ? current : resolvedOrganizations).map((organization) =>
        organization.id === organizationId
          ? {
              ...organization,
              workspaces: organization.workspaces.filter((workspace) => workspace.id !== workspaceId),
            }
          : organization,
      ),
    );
    if (resolvedActiveWorkspaceId === workspaceId) {
      setActiveWorkspaceId(null);
      setActiveProjectId(null);
      setHasWorkspaceSelection(true);
      setHasProjectSelection(true);
    }
  }

  function handleProjectDeleted(organizationId: string, workspaceId: string, projectId: string) {
    setOrganizations((current) =>
      (current.length > 0 ? current : resolvedOrganizations).map((organization) =>
        organization.id === organizationId
          ? {
              ...organization,
              workspaces: organization.workspaces.map((workspace) =>
                workspace.id === workspaceId
                  ? { ...workspace, projects: workspace.projects.filter((project) => project.id !== projectId) }
                  : workspace,
              ),
            }
          : organization,
      ),
    );
    if (resolvedActiveProjectId === projectId) {
      setActiveProjectId(null);
      setHasProjectSelection(true);
    }
  }

  function toggleOrganization(organization: OrganizationSummary) {
    if (organization.id === activeOrganizationId) {
      setExpandedOrganizationId((current) => current === organization.id ? "" : organization.id);
      return;
    }
    selectOrganization(organization);
  }

  function selectOrganizationFromMobile(organization: OrganizationSummary) {
    selectOrganization(organization);
    setMobileSidebarOpen(false);
  }

  function selectWorkspaceFromMobile(workspace: OrganizationWorkspace) {
    selectWorkspace(workspace);
    setMobileSidebarOpen(false);
  }

  function selectProjectFromMobile(project: OrganizationProject) {
    selectProject(project);
    setMobileSidebarOpen(false);
  }

  if(isPending||!data){
    return (
      <main className="grid min-h-screen place-items-center text-sm text-muted-foreground">
        Loading...
      </main>
    );
  }

  return (
    <Sheet onOpenChange={setMobileSidebarOpen} open={mobileSidebarOpen}>
      <main className="flex min-h-screen flex-col bg-background text-foreground md:flex-row">
        <div className="hidden md:block">
          <OrganizationSidebar
            data={data.data}
            activeOrganizationId={resolvedActiveOrganizationId}
            activeProjectId={resolvedActiveProjectId}
            activeWorkspaceId={resolvedActiveWorkspaceId}
            expandedOrganizationId={resolvedExpandedOrganizationId}
            onOrganizationSelect={selectOrganization}
            onOrganizationToggle={toggleOrganization}
            onProjectSelect={selectProject}
            onOrganizationCreated={handleOrganizationCreated}
            onWorkspaceCreated={handleWorkspaceCreated}
            onWorkspaceSelect={selectWorkspace}
            organizations={resolvedOrganizations}
          />
        </div>
        <SheetContent
          className="w-[min(20rem,85vw)] gap-0 border-r p-0 sm:max-w-sm"
          side="left"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Organization navigation</SheetTitle>
          </SheetHeader>
          <OrganizationSidebar
            data ={data?.data}
            activeOrganizationId={resolvedActiveOrganizationId}
            activeProjectId={resolvedActiveProjectId}
            activeWorkspaceId={resolvedActiveWorkspaceId}
            expandedOrganizationId={resolvedExpandedOrganizationId}
            onOrganizationSelect={selectOrganizationFromMobile}
            onOrganizationToggle={toggleOrganization}
            onProjectSelect={selectProjectFromMobile}
            onOrganizationCreated={(organization) => {
              handleOrganizationCreated(organization);
              setMobileSidebarOpen(false);
            }}
            onWorkspaceCreated={(organizationId, workspace) => {
              handleWorkspaceCreated(organizationId, workspace);
              setMobileSidebarOpen(false);
            }}
            onWorkspaceSelect={selectWorkspaceFromMobile}
            organizations={resolvedOrganizations}
          />
        </SheetContent>
        <section className="min-w-0 flex-1">
          <header className="flex h-14 items-center justify-between border-b px-3 sm:px-9">
            <div className="flex min-w-0 items-center gap-2">
              <Button
                aria-label="Open sidebar"
                className="md:hidden"
                onClick={() => setMobileSidebarOpen(true)}
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <Menu />
              </Button>
              <div className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
                <span className="truncate">{activeOrganization?.name ?? "No organization"}</span>
                {activeWorkspace && <><span aria-hidden="true">/</span><span className="truncate">{activeWorkspace.name}</span></>}
                {activeProject && <><span aria-hidden="true">/</span><span className="truncate text-foreground">{activeProject.name}</span></>}
              </div>
            </div>
            <AvatarGroup>
              {["AM", "JL", "SK"].map((person, index) => (
                <Avatar key={person} size="sm">
                  <AvatarFallback className={["bg-[#8e7bd1] text-white", "bg-[#db9b78] text-white", "bg-[#72a89a] text-white"][index]}>
                    {person}
                  </AvatarFallback>
                </Avatar>
              ))}
            </AvatarGroup>
          </header>

          <div className="mx-auto max-w-280 px-4 pb-10 pt-7 sm:px-9 sm:pb-14 sm:pt-11">
            {!activeOrganization ? (
              <div className="rounded-xl border bg-card px-6 py-12 text-center">
                <h1 className="text-lg font-semibold">Create an organization</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Use the account menu to create your organization and get started.
                </p>
              </div>
            ) : activeProject && activeWorkspace ? (
              <ProjectDetail
                key={activeProject.id}
                organization={activeOrganization}
                project={activeProject}
                workspace={activeWorkspace}
                onProjectDeleted={(projectId) =>
                  handleProjectDeleted(activeOrganization.id, activeWorkspace.id, projectId)
                }
              />
            ) : activeWorkspace ? (
              <WorkspaceProjects
                onProjectSelect={selectProject}
                onProjectDeleted={(projectId) =>
                  handleProjectDeleted(activeOrganization.id, activeWorkspace.id, projectId)
                }
                onWorkspaceDeleted={(workspaceId) =>
                  handleWorkspaceDeleted(activeOrganization.id, workspaceId)
                }
                onProjectCreated={(project) =>
                  handleProjectCreated(activeOrganization?.id ?? "", activeWorkspace.id, project)
                }
                organization={activeOrganization}
                workspace={activeWorkspace}
              />
            ) : (
              <OrganizationOverview
                onWorkspaceSelect={selectWorkspace}
                onWorkspaceCreated={(workspace) =>
                  handleWorkspaceCreated(activeOrganization?.id ?? "", workspace)
                }
                onWorkspaceDeleted={(workspaceId) =>
                  handleWorkspaceDeleted(activeOrganization.id, workspaceId)
                }
                organization={activeOrganization}
              />
            )}
          </div>
        </section>
      </main>
    </Sheet>
  );
}
