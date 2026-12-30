import { prisma } from "@/infrastructure/database/prisma";
import { UserRepository } from "../../domain/repositories/user-repository";
import { activeUserContextSelect } from "../database/active-user-context-select";
import { hashAndEmailSelect, userSelect } from "../database/user-select";

export const userRepository:UserRepository = {
   async create(data) {
        return await prisma.users.create({
      data,
      select:userSelect
    });
  },
  async findById(id:string){
    return await prisma.users.findUnique({
      where:{
        id
      },
      select:userSelect
    })
  },
  async findHashByEmail(email:string){
    return await prisma.users.findUnique({
      where:{
        email
      },
      select:hashAndEmailSelect
    })
  },
  async findByEmail(email:string){
      return await prisma.users.findUnique(
        {
          where:{
            email
          },
          select:userSelect
        }
      )
  },
  async findAll(search){
    return await prisma.users.findMany({
      where: search
        ? {
            OR: [
              { username: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } },
            ],
          }
        : undefined,
      select:userSelect
    });
  },
  async deleteAll(){
    await prisma.users.deleteMany();
  },
  async deleteById(id:string){
    await prisma.users.delete({
      where:{
        id
      }
    })
  },
  async createActiveUserContext(userId){
    await prisma.activeUserContext.upsert({
      where: { userId },
      create: { userId },
      update: {},
    });
  },
  async updateActiveUserContext(userId, data){
    await prisma.activeUserContext.upsert({
      where: { userId },
      create: { userId, ...data },
      update: data,
    });
  },
  async findActiveUserContextByUserId(userId){
    return await prisma.activeUserContext.findUnique({
      where: {
        userId,
      },
      select: activeUserContextSelect(userId),
    });
  }
}