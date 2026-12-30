import { NextRequest, NextResponse } from "next/server"
import { ApiError } from "../api/api-error";
import { verifyToken } from "../utils/jwt";



type authHander = (
    request:NextRequest,
    auth:string,
    pathVariable?: string
) => Promise<NextResponse>

export function auth(handler:authHander){
    return async(
        request:NextRequest,
        ctx?: { params?: Promise<Record<string, string>> }
    )=>{
        const token = request.cookies.get("token")?.value;
        if(!token){
            throw new ApiError(401,"unauthorized user");
        }
        const auth = await verifyToken(token);
        const params = ctx?.params ? await ctx.params : undefined;
        const pathVariable = params ? Object.values(params)[0] : undefined;
        if (pathVariable === undefined) {
            return await handler(request,auth);
        }
        return await handler(request,auth,pathVariable);
    }
}