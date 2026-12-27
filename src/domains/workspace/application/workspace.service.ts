import { ApiError } from "../../../../shared/api/api-error";
import { Roles } from "@/generated/prisma/enums";
import { userRepository } from "@/domains/identity/infrastructure/persistance/user-persistance";
import { workspaceRepository } from "../infrastructure/persistance/workspace.persistance";

export async function createWorkspace(name: string, organizationId: string, userId: string) {
  if (!name?.trim()) throw new ApiError(400, "Workspace name is required");
  if (!organizationId) throw new ApiError(400, "Organization is required");

  const organization = await workspaceRepository.findOrganizationById(organizationId);
  if (!organization) throw new ApiError(404, "Organization not found");

  const membership = await workspaceRepository.findOrganizationMembership(organizationId, userId);
  if (!membership) throw new ApiError(403, "You are not a member of this organization");

  const existing = await workspaceRepository.findByName(organizationId, name.trim());
  if (existing) throw new ApiError(409, "A workspace with this name already exists");

  const { workspace, membership: workspaceMembership } =
    await workspaceRepository.createWithMembership({
      name: name.trim(),
      organizationId,
      userId,
      role: Roles.ADMIN,
    });
  await userRepository.updateActiveUserContext(userId, {
    activeOrganizationMemberShipId: membership.id,
    activeWorkspaceMemberShipId: workspaceMembership.id,
    activeProjectMemberShipId: null,
  });

  return {
    id: workspace.id,
    name: workspace.name,
    description: "A new workspace for your team.",
    color: "bg-blue-100 text-blue-700",
    projects: [],
  };
}

export async function deleteWorkspace(workspaceId: string, userId: string) {
  if (!workspaceId) throw new ApiError(400, "Workspace is required");

  const workspace = await workspaceRepository.findById(workspaceId);
  if (!workspace) throw new ApiError(404, "Workspace not found");

  const [organizationMembership, workspaceAccess] = await Promise.all([
    workspaceRepository.findOrganizationMembership(workspace.organizationId, userId),
    workspaceRepository.findWorkspaceAccess(workspaceId, userId),
  ]);
  if (organizationMembership?.role !== Roles.ADMIN && workspaceAccess?.role !== Roles.ADMIN) {
    throw new ApiError(403, "You do not have permission to delete this workspace");
  }

  const deleted = await workspaceRepository.deleteById(workspaceId);
  if (!deleted) throw new ApiError(404, "Workspace not found");
  return { id: workspaceId };
}
