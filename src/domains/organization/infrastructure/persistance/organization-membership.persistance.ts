import { prisma } from "@/infrastructure/database/prisma";
import { OrganizationMemberShipReporistory } from "../../domain/repository/organization-membership.repository";
import { organizationMemberShipResponse } from "../../domain/types/organization-membership.types";
import { organizationMemberShipSelect } from "../database/organization-membership-select";

export const organizationMemberShipRepository:OrganizationMemberShipReporistory={
    async create(data) {
        return await prisma.organizationMember.create({
            data,
            select: organizationMemberShipSelect
        });
    },
    findById: function (id: string): Promise<organizationMemberShipResponse> {
        throw new Error("Function not implemented.");
    },
    findByUserId: function (id: string): Promise<organizationMemberShipResponse> {
        throw new Error("Function not implemented.");
    },
    deleteAll: function (): Promise<void> {
        throw new Error("Function not implemented.");
    },
    deleteById: function (id: string): Promise<void> {
        throw new Error("Function not implemented.");
    }
}