import { createOrganization } from "@/domains/organization/application/services/organization.service";
import { ApiResponse } from "../../../../shared/api/api-response";
import { apiWrapper } from "../../../../shared/api/api-wrapper";
import { auth } from "../../../../shared/middleware/auth.middleware";

export const POST = apiWrapper(auth(async(req,auth)=>{
    console.log(auth)
    const{name} = await req.json();
    const response = await createOrganization(name,auth);
    return new ApiResponse(201,"Organization created successfully",response);
}));