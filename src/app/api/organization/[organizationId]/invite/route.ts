import { inviteUser } from "@/domains/invitation/application/service/invitation.service";
import { ApiResponse } from "../../../../../../shared/api/api-response";
import { ApiError } from "../../../../../../shared/api/api-error";
import { apiWrapper } from "../../../../../../shared/api/api-wrapper";
import { auth } from "../../../../../../shared/middleware/auth.middleware";
import { InvitationType } from "@/generated/prisma/enums";

export const POST = apiWrapper(auth(async(request,auth,organizationId)=>{
    if (organizationId === undefined) {
        throw new ApiError(400, "organizationId is required");
    }
    const body: unknown = await request.json();
    if (
        typeof body !== "object" ||
        body === null ||
        !("userId" in body) ||
        typeof body.userId !== "string" ||
        body.userId.trim().length === 0
    ) {
        throw new ApiError(400, "userId is required");
    }
    const response = await inviteUser(auth,body.userId.trim(),organizationId,InvitationType.ORGANIZATION);
    return new ApiResponse(201,"Invitation created successfully",response);
}))