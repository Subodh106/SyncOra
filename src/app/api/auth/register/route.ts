import { NextRequest } from "next/server";
import { ApiError } from "../../../../../shared/api-error";
import { ApiResponse } from "../../../../../shared/api-response";
import { registerUser } from "@/domains/identity/application/services/user.service";

export async function POST(request: NextRequest) {
  try {
    const { email, name, password } = await request.json();
    const response = await registerUser(email, name, password);
    return new ApiResponse(201, "User registered successfully", response);
  } catch (error: unknown) {
    return ApiError.toResponse(error)
  }
}