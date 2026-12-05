import { registerUser } from "@/domains/identity/application/services/user.service";
import { NextRequest, NextResponse } from "next/server";
import { ApiResponse } from "../../../../../shared/api-response";

export async function POST(request : NextRequest,response:NextResponse){
  try {
    const {email,username ,password}=await request.json();
    const response = registerUser(email,username,password);
    return new ApiResponse(201,"User registered successfully",response);
  } catch (error:any) {
      throw new ApiError(500,error.message);
  }
}