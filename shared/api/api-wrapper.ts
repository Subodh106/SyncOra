import { NextRequest, NextResponse } from "next/server";
import { ApiError } from "./api-error";

type Handler = (
  req: NextRequest,
  ctx: { params: Promise<Record<string, string>> }
) => Promise<NextResponse>;

export function apiWrapper(handler: Handler) {
  return async (
    req: NextRequest,
    ctx: { params: Promise<Record<string, string>> }
  ): Promise<NextResponse> => {
    try {
      return await handler(req, ctx);
    } catch (error) {
      if (error instanceof ApiError) {
        return error.toResponse();
      }

      // Wrap any unexpected error into the same shape
      return ApiError.toResponse(
        new ApiError(500, "Internal Server Error", {
          detail: error instanceof Error ? error.message : String(error),
        })
      );
    }
  };
}   
