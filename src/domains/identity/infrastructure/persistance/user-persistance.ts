import { prisma } from "@/infrastructure/database/prisma";
import { UserRepository } from "../../domain/repositories/user-repository";
import { userResponse } from "../../domain/types/user.types";
import { ApiError } from "../../../../../shared/api-error";

export const userRepository:UserRepository = {
   async create(data) {
      try {
        return await prisma.user.create({
      data,
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true
      }
    });
      } catch (error:any) {
        throw new ApiError(400,error.message)
      } 
  },
  findById: function (id: string): Promise<userResponse> {
    throw new Error("Function not implemented.");
  },
  findByEmail: function (id: string): Promise<userResponse> {
    throw new Error("Function not implemented.");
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