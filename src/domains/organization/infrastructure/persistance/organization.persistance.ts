import { prisma } from "@/infrastructure/database/prisma";
import { OrganizationRepository } from "../../domain/repository/organization.repository";
import { organizationSelect } from "../database/organization-select";

export const organizationRepository:OrganizationRepository ={
    async create(data){
        return await prisma.organization.create({
            data,
            select:organizationSelect
        })
       
    },
    async findById(id){
        return await prisma.organization.findUnique({
            where:{
                id
            },
            select:organizationSelect
        })
    },
    async findAll(){
        return await prisma.organization.findMany({select:organizationSelect});
    },
    async findByCreatedBy(createdBy){
        return await prisma.organization.findMany({
            where:{
                createdBy
                },
        select:organizationSelect
        })
    },
    async findByOrganizationName(name) {
        return await prisma.organization.findFirst({
            where:{
                name
            },
            select:organizationSelect
        })
    },
   async deleteAll(){
        await prisma.organization.deleteMany();
   },
   async deleteById(id){
        await prisma.organization.delete({
            where:{
                id
            }
        })
   } 
}