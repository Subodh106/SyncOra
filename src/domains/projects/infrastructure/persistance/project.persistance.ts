import { prisma } from "@/infrastructure/database/prisma";
import type { ProjectRepository } from "../../domain/repository/project.repository";
import {
  organizationMembershipSelect,
  projectIdSelect,
  projectMembershipSelect,
  projectSelect,
  projectWorkspaceSelect,
  workspaceMembershipSelect,
} from "../database/project-select";

export const projectRepository: ProjectRepository = {
  async findWorkspaceById({ id }) {
    return prisma.workspace.findUnique({
      where: { id },
      select: projectWorkspaceSelect,
    });
  },
  async findProjectById(id) {
    return prisma.project.findUnique({
      where: { id },
      select: projectSelect,
    });
  },
  async findWorkspaceMembership({ workspaceId, userId }) {
    return prisma.workspaceMember.findFirst({
      where: { workspaceId, userId },
      select: workspaceMembershipSelect,
    });
  },
  async findProjectAccess({ projectId, userId }) {
    const membership = await prisma.projectMember.findFirst({
      where: { projectId, userId },
      select: { role: true },
    });
    return membership?.role ?? null;
  },
  async findWorkspaceAccess({ workspaceId, userId }) {
    const membership = await prisma.workspaceMember.findFirst({
      where: { workspaceId, userId },
      select: { role: true },
    });
    return membership?.role ?? null;
  },
  async findOrganizationAccess({ organizationId, userId }) {
    const membership = await prisma.organizationMember.findFirst({
      where: { organizationId, userId },
      select: { role: true },
    });
    return membership?.role ?? null;
  },
  async findOrganizationMembership({ organizationId, userId }) {
    return prisma.organizationMember.findFirst({
      where: { organizationId, userId },
      select: organizationMembershipSelect,
    });
  },
  async findByName({ workspaceId, name }) {
    return prisma.project.findFirst({
      where: { workspaceId, name },
      select: projectIdSelect,
    });
  },
  async createWithMembership({ name, workspaceId, userId }) {
    const result = await prisma.project.create({
      data: {
        name,
        workspaceId,
        createdAt: new Date(),
        updatedAt: new Date(),
        projectMembers: {
          create: {
            userId,
            role: "ADMIN",
          },
        },
      },
      select: {
        ...projectSelect,
        projectMembers: {
          where: { userId },
          select: projectMembershipSelect,
        },
      },
    });
    const membership = result.projectMembers[0];
    if (!membership) {
      throw new Error("Project membership was not created");
    }
    return {
      project: {
        id: result.id,
        name: result.name,
        workspaceId: result.workspaceId,
      },
      membership,
    };
  },
  async deleteById(id) {
    return prisma.$transaction(async (transaction) => {
      const project = await transaction.project.findUnique({
        where: { id },
        select: { projectMembers: { select: { id: true } } },
      });
      if (!project) return false;

      const membershipIds = project.projectMembers.map(({ id }) => id);
      if (membershipIds.length > 0) {
        await transaction.activeUserContext.updateMany({
          where: { activeProjectMemberShipId: { in: membershipIds } },
          data: { activeProjectMemberShipId: null },
        });
      }
      const deleted = await transaction.project.deleteMany({ where: { id } });
      return deleted.count === 1;
    });
  },
};
