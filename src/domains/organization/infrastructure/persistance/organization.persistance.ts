import { prisma } from "@/infrastructure/database/prisma";
import { OrganizationRepository } from "../../domain/repository/organization.repository";
import { organizationSelect } from "../database/organization-select";

export const organizationRepository:OrganizationRepository ={
    async create(data){
        console.log(data)
        return await prisma.organization.create({
            data,
            select:organizationSelect
        })
       
    },
    async findById(id){
        return await prisma.organization.findUnique({
            where:{
                id:id
            },
            select:organizationSelect
        })
    },
    async findAll(){
        return await prisma.organization.findMany({select:organizationSelect});
    },
    async findByCreated(createdBy){
        return await prisma.organization.findMany({
            where:{
                createdBy:createdBy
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
                id:id
            }
        })
   } 
}