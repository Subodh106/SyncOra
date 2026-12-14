import { NextRequest, NextResponse } from "next/server"
import { ApiError } from "../api/api-error";
import { verifyToken } from "../utils/jwt";



type authHander = (
    request:NextRequest,
    auth:string
) => Promise<NextResponse>

export function auth(handler:authHander){
    return async(request:NextRequest)=>{
        const token = request.cookies.get("token")?.value;
        if(!token){
            throw new ApiError(401,"unauthorized user");
        }
        const auth = await verifyToken(token);
        return await handler(request,auth);
    }

}