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
import { WorkspaceProjects } from "./workspace-projects";
import { ProjectDetail } from "./project-detail";
import { demoOrganizations } from "../data/demo-organizations";
import type { CreatedOrganization } from "../features/organization.api";
import type {
  OrganizationProject,
  OrganizationSummary,
  OrganizationWorkspace,
} from "../types/organization-ui.types";
import { useGetCurrentUser } from "@/domains/identity/presentation/hooks/use-current-user";

export function OrganizationPage() {
  const [organizations, setOrganizations] = useState(demoOrganizations);
  const [activeOrganizationId, setActiveOrganizationId] = useState("syncora");
  const [expandedOrganizationId, setExpandedOrganizationId] = useState("syncora");
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const { data, isPending } = useGetCurrentUser();

  const activeOrganization =
    organizations.find((organization) => organization.id === activeOrganizationId) ??
    organizations[0];
  const activeWorkspace =
    activeOrganization.workspaces.find((workspace) => workspace.id === activeWorkspaceId) ?? null;
  const activeProject =
    activeWorkspace?.projects.find((project) => project.id === activeProjectId) ?? null;

  function selectOrganization(organization: OrganizationSummary) {
    setActiveOrganizationId(organization.id);
    setExpandedOrganizationId(organization.id);
    setActiveWorkspaceId(null);
    setActiveProjectId(null);
  }

  function selectWorkspace(workspace: OrganizationWorkspace) {
    setActiveWorkspaceId(workspace.id);
    setActiveProjectId(null);
  }

  function selectProject(project: OrganizationProject) {
    setActiveProjectId(project.id);
  }

  function handleOrganizationCreated(created: CreatedOrganization) {
    const organization: OrganizationSummary = {
      id: created.id,
      name: created.name,
      initials: created.name.trim().charAt(0).toUpperCase(),
      color: "bg-violet-600",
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
      current.map((organization) =>
        organization.id === organizationId
          ? { ...organization, workspaces: [...organization.workspaces, workspace] }
          : organization,
      ),
    );
    selectOrganization(organizations.find((organization) => organization.id === organizationId) ?? activeOrganization);
    setActiveWorkspaceId(workspace.id);
  }

  function handleProjectCreated(
    organizationId: string,
    workspaceId: string,
    project: OrganizationProject,
  ) {
    setOrganizations((current) =>
      current.map((organization) =>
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

  if(isPending){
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
            user={data?.data?.user}
            activeOrganizationId={activeOrganization.id}
            activeProjectId={activeProject?.id ?? null}
            activeWorkspaceId={activeWorkspace?.id ?? null}
            expandedOrganizationId={expandedOrganizationId}
            onOrganizationSelect={selectOrganization}
            onOrganizationToggle={toggleOrganization}
            onProjectSelect={selectProject}
            onOrganizationCreated={handleOrganizationCreated}
            onWorkspaceCreated={handleWorkspaceCreated}
            onWorkspaceSelect={selectWorkspace}
            organizations={organizations}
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
            user={data?.data?.user}
            activeOrganizationId={activeOrganization.id}
            activeProjectId={activeProject?.id ?? null}
            activeWorkspaceId={activeWorkspace?.id ?? null}
            expandedOrganizationId={expandedOrganizationId}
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
            organizations={organizations}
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
                <span className="truncate">{activeOrganization.name}</span>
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
            {activeProject && activeWorkspace ? (
              <ProjectDetail
                key={activeProject.id}
                organization={activeOrganization}
                project={activeProject}
                workspace={activeWorkspace}
              />
            ) : activeWorkspace ? (
              <WorkspaceProjects
                onProjectSelect={selectProject}
                onProjectCreated={(project) =>
                  handleProjectCreated(activeOrganization.id, activeWorkspace.id, project)
                }
                organization={activeOrganization}
                workspace={activeWorkspace}
              />
            ) : (
              <OrganizationOverview
                onWorkspaceSelect={selectWorkspace}
                onWorkspaceCreated={(workspace) =>
                  handleWorkspaceCreated(activeOrganization.id, workspace)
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
