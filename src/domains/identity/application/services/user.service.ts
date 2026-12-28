import { userRepository } from "../../infrastructure/persistance/user-persistance"
import { ApiError } from "../../../../../shared/api/api-error";
import { userResponse } from "../../domain/types/user.types";

export async function getActiveUserContext (userId:string){
  const activeUserContext = await userRepository.findActiveUserContextByUserId(userId);
  if(!activeUserContext){
    throw new ApiError(404,"User context not found");
  }
  return activeUserContext;
}

export async function getAllUser(search:string|null){
  const users:userResponse[] =await userRepository.findAll(search);
  return users;
}