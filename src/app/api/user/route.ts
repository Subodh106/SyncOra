import { getAllUser } from "@/domains/identity/application/services/user.service";
import { ApiResponse } from "../../../../shared/api/api-response";
import { apiWrapper } from "../../../../shared/api/api-wrapper";
import { auth } from "../../../../shared/middleware/auth.middleware";

export const GET = apiWrapper(auth(async(request)=>{
    const search = request.nextUrl.searchParams.get("search")?.trim() ?? "";
    const response = await getAllUser(search);
    return new ApiResponse(200,"User fetched successfully",response);
}))