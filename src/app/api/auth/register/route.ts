import { NextRequest } from "next/server";
import { ApiError } from "../../../../../shared/api-error";
import { ApiResponse } from "../../../../../shared/api-response";
import { registerUser } from "@/domains/identity/application/services/user.service";
import { issueToken } from "@/domains/identity/application/use-case/issue-token";

export async function POST(request: NextRequest) {
  try {
    const { email, name, password } = await request.json();
    console.log("Email , name , password:",email,name,password)
    const response = await registerUser(email, name, password);
    console.log("response")
    const token = await issueToken(response.id)
    console.log(response.id,response.email,response.name)
    const res = new ApiResponse(201, "User registered successfully", response);
    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 1 * 24 * 3600, // 1 day
    });
    return res;
  } catch (error: unknown) {
    return ApiError.toResponse(error)
  }
}