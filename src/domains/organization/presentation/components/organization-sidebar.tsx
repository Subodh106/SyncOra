"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  ChevronDown,
  ChevronRight,
  FolderKanban,
  Sparkles,
  Plus,
  UserPlus,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CreateOrganizationDialog } from "./create-organization-dialog";
import type { CreatedOrganization } from "../features/organization.api";
import type {
  OrganizationProject,
  OrganizationSummary,
  OrganizationWorkspace,
} from "../types/organization-ui.types";
import { CreateWorkspaceDialog } from "@/domains/workspace/presentation/components/create-workspace-dialog";
import { activeUserContextType } from "@/domains/identity/domain/types/user.types";
import { AddMemberSheet } from "./add-member";

type OrganizationSidebarProps = {
  data: activeUserContextType,
  organizations: OrganizationSummary[];
  activeOrganizationId: string;
  expandedOrganizationId: string;
  activeWorkspaceId: string | null;
  activeProjectId: string | null;
  onOrganizationSelect: (organization: OrganizationSummary) => void;
  onOrganizationToggle: (organization: OrganizationSummary) => void;
  onWorkspaceSelect: (workspace: OrganizationWorkspace) => void;
  onProjectSelect: (project: OrganizationProject) => void;
  onOrganizationCreated: (organization: CreatedOrganization) => void;
  onWorkspaceCreated: (organizationId: string, workspace: OrganizationWorkspace) => void;
};

export function OrganizationSidebar({
  data,
  organizations,
  activeOrganizationId,
  expandedOrganizationId,
  activeWorkspaceId,
  activeProjectId,
  onOrganizationSelect,
  onOrganizationToggle,
  onWorkspaceSelect,
  onProjectSelect,
  onOrganizationCreated,
  onWorkspaceCreated,
}: OrganizationSidebarProps) {
  const [createOrganizationOpen, setCreateOrganizationOpen] = useState(false);
  const [addMemberOpen, setAddMemberOpen] = useState(false);
  const [createWorkspaceOrganizationId, setCreateWorkspaceOrganizationId] = useState<string | null>(null);
  const username = data.user.username;
  const userInitial = username.trim().charAt(0).toUpperCase() || "U";
  const activeOrganization = organizations.find(
    (organization) => organization.id === activeOrganizationId,
  );

  return (
    <aside className="flex h-full min-h-0 w-full shrink-0 flex-col bg-muted/30 md:sticky md:top-0 md:h-screen md:min-h-screen md:w-68 md:border-r">
      <div className="flex items-center px-5 pb-5 pt-6">
        <Link className="flex items-center gap-2.5" href="/" aria-label="SyncOra home">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles size={16} strokeWidth={1.8} />
          </span>
          <span className="text-sm font-semibold tracking-tight">syncora</span>
        </Link>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger className="mx-3 mb-4 flex w-[calc(100%-1.5rem)] items-center gap-2.5 rounded-lg border bg-card px-3 py-2.5 text-left text-xs transition hover:bg-accent">
          <Avatar size="sm">
            <AvatarFallback className="bg-muted text-[10px] font-semibold">{userInitial}</AvatarFallback>
          </Avatar>
          <span className="min-w-0 flex-1">
            <span className="block truncate font-medium">{username}</span>
            <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">
              Personal workspace
            </span>
          </span>
          <ChevronDown className="text-muted-foreground" size={14} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-64">
          <DropdownMenuGroup>
            <DropdownMenuLabel>{username}</DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setCreateOrganizationOpen(true)}>
            <Building2 />
            Create organization
          </DropdownMenuItem>
          {data.activeOrganizationMemberShip?.role === "ADMIN" && activeOrganization && (
            <DropdownMenuItem onClick={() => setAddMemberOpen(true)}>
              <UserPlus />
              Add member
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      {data?.activeOrganizationMemberShip?.role==="ADMIN"&&<CreateOrganizationDialog
        onCreated={onOrganizationCreated}
        onOpenChange={setCreateOrganizationOpen}
        open={createOrganizationOpen}
      />}
      {activeOrganization && data.activeOrganizationMemberShip?.role === "ADMIN" && (
        <AddMemberSheet
          currentUser={data.user}
          onOpenChange={setAddMemberOpen}
          open={addMemberOpen}
          organizationName={activeOrganization.name}
        />
      )}

      {createWorkspaceOrganizationId && (
        <CreateWorkspaceDialog
          organizationId={createWorkspaceOrganizationId}
          onCreated={(workspace) => onWorkspaceCreated(createWorkspaceOrganizationId, workspace)}
          onOpenChange={(open) => !open && setCreateWorkspaceOrganizationId(null)}
          open
        />
      )}
      <Separator />

      <ScrollArea className="min-h-0 flex-1 px-3 py-4">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Organizations
        </p>
        <div className="space-y-1">
          {organizations.map((organization) => {
            const isActive = organization.id === activeOrganizationId;
            const isExpanded = organization.id === expandedOrganizationId;
            return (
              <div key={organization.id}>
                <div className={`flex items-center rounded-md ${isActive ? "bg-accent" : ""}`}>
                  <Button
                    aria-label={`${isExpanded ? "Collapse" : "Expand"} ${organization.name}`}
                    className="shrink-0 text-muted-foreground"
                    onClick={() => onOrganizationToggle(organization)}
                    size="icon-sm"
                    type="button"
                    variant="ghost"
                  >
                    {isExpanded ? <ChevronDown /> : <ChevronRight />}
                  </Button>
                  <Button
                    className="min-w-0 flex-1 justify-start gap-2.5 px-2 text-left"
                    onClick={() => onOrganizationSelect(organization)}
                    type="button"
                    variant="ghost"
                  >
                    <span className={`grid size-6 shrink-0 place-items-center rounded-md text-[10px] font-semibold bg-green-400 text-white`}>
                      {organization.name.charAt(0)}
                    </span>
                    <span className={`truncate text-xs ${isActive ? "font-semibold" : "font-medium"}`}>
                      {organization.name}
                    </span>
                  </Button>
                </div>

                {isExpanded && isActive && (
                  <div className="ml-4 mt-1 border-l pl-3">
                    <div className="mb-2 flex items-center justify-between px-2">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        Workspaces
                      </p>
                      <Button
                        aria-label={`Create workspace in ${organization.name}`}
                        className="text-muted-foreground"
                        onClick={() => setCreateWorkspaceOrganizationId(organization.id)}
                        size="icon-sm"
                        type="button"
                        variant="ghost"
                      >
                        <Plus />
                      </Button>
                    </div>
                    {organization.workspaces.map((workspace) => {
                      const isWorkspaceActive = workspace.id === activeWorkspaceId;
                      return (
                        <div key={workspace.id}>
                          <Button
                            className={`mb-0.5 w-full justify-start gap-2 px-2 text-left ${isWorkspaceActive ? "bg-card font-medium shadow-sm" : "text-muted-foreground"
                              }`}
                            onClick={() => onWorkspaceSelect(workspace)}
                            type="button"
                            variant="ghost"
                          >
                            <FolderKanban className="" />
                            <span className="truncate text-xs">{workspace.name}</span>
                            <span className="ml-auto text-[10px] text-muted-foreground">
                              {workspace.projects.length}
                            </span>
                          </Button>
                          {isWorkspaceActive && workspace.projects.length > 0 && (
                            <div className="mb-2 ml-4 mt-1 space-y-0.5 border-l pl-3">
                              {workspace.projects.map((project) => (
                                <Button
                                  className={`h-7 w-full justify-start gap-2 px-2 text-[11px] ${activeProjectId === project.id
                                      ? "bg-accent font-medium"
                                      : "text-muted-foreground"
                                    }`}
                                  key={project.id}
                                  onClick={() => onProjectSelect(project)}
                                  type="button"
                                  variant="ghost"
                                >
                                  <span className={`size-2 rounded-sm   `} />
                                  <span className="truncate">{project.name}</span>
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </aside>
  );
}