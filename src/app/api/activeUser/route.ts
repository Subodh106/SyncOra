import { userRepository } from "@/domains/identity/infrastructure/persistance/user-persistance";
import { apiWrapper } from "../../../../shared/api/api-wrapper";
import { auth } from "../../../../shared/middleware/auth.middleware";
import { getActiveUserContext } from "@/domains/identity/application/services/user.service";
import { ApiResponse } from "../../../../shared/api/api-response";

export const GET = apiWrapper(auth(async(_,auth)=>{
    const response = await getActiveUserContext(auth);
    return  new ApiResponse(200,"User context fetched successfully",response);
}))
