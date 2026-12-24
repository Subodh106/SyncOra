import { NextRequest } from "next/server";

import { registerUser } from "@/domains/identity/application/services/auth.service";
import { issueToken } from "@/domains/identity/application/use-case/issue-token";
import { setToken } from "@/domains/identity/application/use-case/set-token";
import { ApiResponse } from "../../../../../shared/api/api-response";
import { apiWrapper } from "../../../../../shared/api/api-wrapper";

export const POST = apiWrapper(async (req) => {
  const { email, username, password } = await req.json();
  const response = await registerUser(email, username, password);
  const token = await issueToken(response.id);
  const res = new ApiResponse(201, "User registered successfully", response);
  return setToken(res, token);
});   