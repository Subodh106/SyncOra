import type { Prisma } from "@/generated/prisma/client";

export const projectSelect = {
  id: true,
  name: true,
  workspaceId: true,
} satisfies Prisma.ProjectSelect;

export const projectIdSelect = {
  id: true,
} satisfies Prisma.ProjectSelect;

export const projectMembershipSelect = {
  id: true,
} satisfies Prisma.projectMemberSelect;

export const projectWorkspaceSelect = {
  id: true,
  organizationId: true,
} satisfies Prisma.workspaceSelect;

export const workspaceMembershipSelect = {
  id: true,
} satisfies Prisma.workspaceMemberSelect;

export const organizationMembershipSelect = {
  id: true,
} satisfies Prisma.organizationMemberSelect;
