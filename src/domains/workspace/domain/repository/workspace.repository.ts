import type { Roles } from "@/generated/prisma/enums";

export type WorkspaceRecord = {
  id: string;
  name: string;
  organizationId: string;
};

export type WorkspaceMembershipRecord = {
  id: string;
};

export type WorkspaceAccessRecord = {
  role: Roles;
};

export interface WorkspaceRepository {
  findOrganizationById(id: string): Promise<{ id: string } | null>;
  findById(id: string): Promise<WorkspaceRecord | null>;
  findOrganizationMembership(
    organizationId: string,
    userId: string,
  ): Promise<(WorkspaceMembershipRecord & WorkspaceAccessRecord) | null>;
  findWorkspaceAccess(workspaceId: string, userId: string): Promise<WorkspaceAccessRecord | null>;
  findByName(organizationId: string, name: string): Promise<{ id: string } | null>;
  createWithMembership(data: {
    name: string;
    organizationId: string;
    userId: string;
    role: Roles;
  }): Promise<{ workspace: WorkspaceRecord; membership: WorkspaceMembershipRecord }>;
  deleteById(id: string): Promise<boolean>;
}
