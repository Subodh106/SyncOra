import { use } from "react"
import { userRepository } from "../../infrastructure/persistance/user-persistance"
import { ApiError } from "next/dist/server/api-utils";

export async function getActiveUserContext (userId:string){
  const activeUserContext = await userRepository.findActiveUserContextByUserId(userId);
  if(!activeUserContext){
    throw new ApiError(404,"User context doesn't found");
  }
  console.log(activeUserContext);
  return activeUserContext;
}