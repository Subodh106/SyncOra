import { NextRequest } from "next/server";
import { apiWrapper } from "../../../../../shared/api-wrapper";
import { setToken } from "@/domains/identity/application/use-case/set-token";
import { loginUser } from "@/domains/identity/application/services/user.service";
import { issueToken } from "@/domains/identity/application/use-case/issue-token";
import { ApiResponse } from "../../../../../shared/api-response";

export const POST = apiWrapper(async(req)=>{
    const {email,password}= await req.json();
    const userRes = await loginUser(email,password);
    const token = await issueToken(userRes?.id);
    const response = new ApiResponse(200,"User login successfully",userRes);
    return setToken(response,token);
})