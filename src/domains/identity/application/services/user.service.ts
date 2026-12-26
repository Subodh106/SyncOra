import { userRepository } from "../../infrastructure/persistance/user-persistance"
import { ApiError } from "../../../../../shared/api/api-error";

export async function getActiveUserContext (userId:string){
  const activeUserContext = await userRepository.findActiveUserContextByUserId(userId);
  if(!activeUserContext){
    throw new ApiError(404,"User context not found");
  }
  return activeUserContext;
}