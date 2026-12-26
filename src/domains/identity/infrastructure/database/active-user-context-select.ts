import type { Prisma } from "@/generated/prisma/client";

export const activeUserContextSelect = (userId: string) => ({
    activeOrganizationMemberShipId: true,
    activeWorkspaceMemberShipId: true,
    activeProjectMemberShipId: true,
    user: {
        select: {
            id: true,
            username: true,
            email: true,
        },
    },
    activeOrganizationMemberShip: {
        select: {
            id: true,
            role: true,
            organization: {
                select: {
                    id: true,
                    name: true,
                    workspaces: {
                        where: {
                            workspaceMembers: {
                                some: { userId },
                            },
                        },
                        select: {
                            id: true,
                            name: true,
                            workspaceMembers: {
                                where: { userId },
                                select: { id: true, role: true },
                            },
                            projects: {
                                where: {
                                    projectMembers: {
                                        some: { userId },
                                    },
                                },
                                select: {
                                    id: true,
                                    name: true,
                                    projectMembers: {
                                        where: { userId },
                                        select: { id: true, role: true },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
    },
    activeWorkspaceMemberShip: {
        select: {
            id: true,
            role: true,
            workspace: {
                select: {
                    id: true,
                    name: true,
                    organizationId: true,
                },
            },
        },
    },
    activeProjectMemberShip: {
        select: {
            id: true,
            role: true,
            projects: {
                select: {
                    id: true,
                    name: true,
                    workspaceId: true,
                },
            },
        },
    },
} satisfies Prisma.activeUserContextSelect);
