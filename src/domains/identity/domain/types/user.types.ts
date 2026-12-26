import type { Prisma } from "@/generated/prisma/client";

export type userResponse={
    id:string;
    username:string;
    email:string;
    createdAt:Date;
    updatedAt:Date
}

export type inputUser ={
    username:string;
    email:string;
    passwordHash:string;
}

export type hashAndEmail = {
    id:string;
    email:string,
    passwordHash:string
}

export type loginUserType = {
    email:string,
    password:string
}

export type registerUserType = {
    email:string,
    username:string,
    password:string
}

type ActiveProjectContext = Pick<Prisma.ProjectGetPayload<true>, "id" | "name"> & {
    projectMembers: Pick<Prisma.projectMemberGetPayload<true>, "id" | "role">[];
};

type ActiveWorkspaceContext = Pick<Prisma.workspaceGetPayload<true>, "id" | "name"> & {
    workspaceMembers: Pick<Prisma.workspaceMemberGetPayload<true>, "id" | "role">[];
    projects: ActiveProjectContext[];
};

type ActiveOrganizationMembershipContext = Pick<Prisma.organizationMemberGetPayload<true>, "id" | "role"> & {
    organization: Pick<Prisma.organizationGetPayload<true>, "id" | "name"> & {
        workspaces: ActiveWorkspaceContext[];
    };
};

type ActiveWorkspaceMembershipContext = Pick<Prisma.workspaceMemberGetPayload<true>, "id" | "role"> & {
    workspace: Pick<Prisma.workspaceGetPayload<true>, "id" | "name" | "organizationId">;
};

type ActiveProjectMembershipContext = Pick<Prisma.projectMemberGetPayload<true>, "id" | "role"> & {
    projects: Pick<Prisma.ProjectGetPayload<true>, "id" | "name" | "workspaceId">;
};

export type activeUserContextType = {
    user: Pick<Prisma.usersGetPayload<true>, "id" | "username" | "email">;
    activeOrganizationMemberShipId: string | null;
    activeWorkspaceMemberShipId: string | null;
    activeProjectMemberShipId: string | null;
    activeOrganizationMemberShip: ActiveOrganizationMembershipContext | null;
    activeWorkspaceMemberShip: ActiveWorkspaceMembershipContext | null;
    activeProjectMemberShip: ActiveProjectMembershipContext | null;
};

export type activeUserContextResponse = activeUserContextType;

export type activeUserContextUpdate = Partial<
    Pick<
        Prisma.activeUserContextGetPayload<true>,
        "activeOrganizationMemberShipId"
        | "activeWorkspaceMemberShipId"
        | "activeProjectMemberShipId"
    >
>;