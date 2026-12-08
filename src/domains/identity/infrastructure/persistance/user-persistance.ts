import { prisma } from "@/infrastructure/database/prisma";
import { UserRepository } from "../../domain/repositories/user-repository";
import { userResponse } from "../../domain/types/user.types";
import { ApiError } from "../../../../../shared/api-error";
import { userSelect } from "../database/user-select";

export const userRepository:UserRepository = {
   async create(data) {
      try {
        console.log("in create ")
        const user = await prisma.users.create({
      data,
      select:userSelect
    });
    console.log("after create")
    console.log(user);
    return user;
      } catch (error:any) {
        console.log('error:',error.message)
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
        throw new ApiError(500,"Database error",error).toResponse();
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