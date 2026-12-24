import type { Prisma } from "@/generated/prisma/client";

export const activeUserContextSelect = (userId: string) => ({
    user: {
        select: {
            id: true,
            username: true,
            email: true,
        },
    },
    activeOrganizationMemberShip: {
        select: {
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
                                select: { role: true },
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
                                        select: { role: true },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
    },
} satisfies Prisma.activeUserContextSelect);
