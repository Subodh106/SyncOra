import { prisma } from "@/infrastructure/database/prisma";
import { UserRepository } from "../../domain/repositories/user-repository";
import { userResponse } from "../../domain/types/user.types";
import { ApiError } from "../../../../../shared/api-error";
import { userSelect } from "../database/user-select";

export const userRepository:UserRepository = {
   async create(data) {
      try {
        const user = await prisma.user.create({
      data,
      select: userSelect
    });
    console.log(user);
    return user;
      } catch (error:any) {
        throw new ApiError(500,error.message).toResponse();
      } 
  },
  findById: function (id: string): Promise<userResponse> {
    throw new Error("Function not implemented.");
  },
  async findByEmail(email:string){
    try {
      return await prisma.user.findUnique(
        {
          where:{
            email:email
          },
          select:userSelect
        }
      )
    } catch (error:any) {
        throw new ApiError(500,error.message).toResponse();
    }
  },
  findAll: function (): Promise<userResponse[]> {
    throw new Error("Function not implemented.");
  },
  deleteAll: function (): Promise<void> {
    throw new Error("Function not implemented.");
  },
  deleteById: function (id: string): Promise<void> {
    throw new Error("Function not implemented.");
  }
}