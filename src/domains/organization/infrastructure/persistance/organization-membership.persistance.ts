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
    async findById(id) {
        return await prisma.organizationMember.findFirst({
            where:{
                id
            },
            select:organizationMemberShipSelect
        })
    },
    async findByUserId(id){
        return await prisma.organizationMember.findFirst({
            where:{
                userId:id
            },
            select:organizationMemberShipSelect
        })
    },
    async deleteAll(){
        await prisma.organizationMember.deleteMany();
    },
    async deleteById(id) {
         await prisma.organizationMember.delete({
            where:{
                id
            }
        })
    },
}