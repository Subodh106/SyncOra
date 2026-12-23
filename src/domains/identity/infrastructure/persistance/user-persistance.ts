import { prisma } from "@/infrastructure/database/prisma";
import { UserRepository } from "../../domain/repositories/user-repository";
import { userResponse } from "../../domain/types/user.types";
import { ApiError } from "../../../../../shared/api/api-error";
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
  async findAll(){
    return await prisma.users.findMany({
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
    await prisma.activeUserContext.create({
      data:{
        userId
      }
    })
  }
}