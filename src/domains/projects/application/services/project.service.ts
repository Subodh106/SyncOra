import { ApiError } from "../../../../../shared/api/api-error";
import { Roles } from "@/generated/prisma/enums";
import { userRepository } from "@/domains/identity/infrastructure/persistance/user-persistance";
import { projectRepository } from "../../infrastructure/persistance/project.persistance";

export async function createProject(name: string, workspaceId: string, userId: string) {
  if (!name?.trim()) throw new ApiError(400, "Project name is required");
  if (!workspaceId) throw new ApiError(400, "Workspace is required");

  const workspace = await projectRepository.findWorkspaceById({ id: workspaceId });
  if (!workspace) throw new ApiError(404, "Workspace not found");

  const membership = await projectRepository.findWorkspaceMembership({ workspaceId, userId });
  if (!membership) throw new ApiError(403, "You are not a member of this workspace");

  const organizationMembership = await projectRepository.findOrganizationMembership({
    organizationId: workspace.organizationId,
    userId,
  });
  if (!organizationMembership) {
    throw new ApiError(403, "You are not a member of this workspace's organization");
  }

  const existing = await projectRepository.findByName({ workspaceId, name: name.trim() });
  if (existing) throw new ApiError(409, "A project with this name already exists");

  const { project, membership: projectMembership } = await projectRepository.createWithMembership({
    name: name.trim(),
    workspaceId,
    userId,
  });
  await userRepository.updateActiveUserContext(userId, {
    activeOrganizationMemberShipId: organizationMembership.id,
    activeWorkspaceMemberShipId: membership.id,
    activeProjectMemberShipId: projectMembership.id,
  });

  return {
    id: project.id,
    name: project.name,
    description: "A new project ready for planning.",
    status: "Planning",
    statusColor: "bg-amber-100 text-amber-700",
    tasks: [],
    meetings: [],
    discussions: [],
  };
}

export async function deleteProject(projectId: string, userId: string) {
  if (!projectId) throw new ApiError(400, "Project is required");

  const project = await projectRepository.findProjectById(projectId);
  if (!project) throw new ApiError(404, "Project not found");

  const workspace = await projectRepository.findWorkspaceById({ id: project.workspaceId });
  if (!workspace) throw new ApiError(404, "Workspace not found");

  const [projectRole, workspaceRole, organizationRole] = await Promise.all([
    projectRepository.findProjectAccess({ projectId, userId }),
    projectRepository.findWorkspaceAccess({ workspaceId: project.workspaceId, userId }),
    projectRepository.findOrganizationAccess({ organizationId: workspace.organizationId, userId }),
  ]);
  if (
    projectRole !== "ADMIN" &&
    workspaceRole !== Roles.ADMIN &&
    organizationRole !== Roles.ADMIN
  ) {
    throw new ApiError(403, "You do not have permission to delete this project");
  }

  const deleted = await projectRepository.deleteById(projectId);
  if (!deleted) throw new ApiError(404, "Project not found");
  return { id: projectId };
}
