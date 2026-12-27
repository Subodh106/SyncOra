import { prisma } from "@/infrastructure/database/prisma";
import type { WorkspaceRepository } from "../../domain/repository/workspace.repository";

export const workspaceRepository: WorkspaceRepository = {
  async findOrganizationById(id) {
    return prisma.organization.findUnique({
      where: { id },
      select: { id: true },
    });
  },
  async findById(id) {
    return prisma.workspace.findUnique({
      where: { id },
      select: { id: true, name: true, organizationId: true },
    });
  },
  async findOrganizationMembership(organizationId, userId) {
    return prisma.organizationMember.findFirst({
      where: { organizationId, userId },
      select: { id: true, role: true },
    });
  },
  async findWorkspaceAccess(workspaceId, userId) {
    return prisma.workspaceMember.findFirst({
      where: { workspaceId, userId },
      select: { role: true },
    });
  },
  async findByName(organizationId, name) {
    return prisma.workspace.findFirst({
      where: { organizationId, name },
      select: { id: true },
    });
  },
  async createWithMembership({ name, organizationId, userId, role }) {
    const result = await prisma.workspace.create({
      data: {
        name,
        organizationId,
        workspaceMembers: {
          create: {
            userId,
            role,
          },
        },
      },
      select: {
        id: true,
        name: true,
        organizationId: true,
        workspaceMembers: {
          where: { userId },
          select: { id: true },
        },
      },
    });
    const membership = result.workspaceMembers[0];
    if (!membership) {
      throw new Error("Workspace membership was not created");
    }
    return {
      workspace: {
        id: result.id,
        name: result.name,
        organizationId: result.organizationId,
      },
      membership,
    };
  },
  async deleteById(id) {
    return prisma.$transaction(async (transaction) => {
      const workspace = await transaction.workspace.findUnique({
        where: { id },
        select: {
          workspaceMembers: { select: { id: true } },
          projects: {
            select: {
              projectMembers: { select: { id: true } },
            },
          },
        },
      });
      if (!workspace) return false;

      const workspaceMembershipIds = workspace.workspaceMembers.map(({ id }) => id);
      const projectMembershipIds = workspace.projects.flatMap((project) =>
        project.projectMembers.map(({ id }) => id),
      );

      if (workspaceMembershipIds.length > 0) {
        await transaction.activeUserContext.updateMany({
          where: { activeWorkspaceMemberShipId: { in: workspaceMembershipIds } },
          data: {
            activeWorkspaceMemberShipId: null,
            activeProjectMemberShipId: null,
          },
        });
      }
      if (projectMembershipIds.length > 0) {
        await transaction.activeUserContext.updateMany({
          where: { activeProjectMemberShipId: { in: projectMembershipIds } },
          data: { activeProjectMemberShipId: null },
        });
      }
      const deleted = await transaction.workspace.deleteMany({ where: { id } });
      return deleted.count === 1;
    });
  },
};
