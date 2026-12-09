import { NextResponse } from "next/server";

type ApiErrorOptions = {
  headers?: HeadersInit;
  extra?: Record<string, unknown>;
};

export class ApiError extends Error {
  readonly success = false;
  readonly status: number;
  readonly data?: unknown;
  readonly headers?: HeadersInit;
  readonly extra: Record<string, unknown>;

  constructor(
    status: number,
    message: string,
    data?: unknown,
    options: ApiErrorOptions = {},
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
    this.headers = options.headers;
    this.extra = options.extra ?? {};
  }

  toResponse(): NextResponse {
    return ApiError.toResponse(this);
  }

  static toResponse(error:unknown): NextResponse {
      const apiError =
    error instanceof ApiError
      ? error
      : new ApiError(500, error instanceof Error ?  error.message:"");
    return NextResponse.json(
      {
        ...apiError.extra,
        success: false,
        status: apiError.status,
        message: apiError.message,
        data: apiError.data,
      },
      { status: apiError.status, headers: apiError.headers },
    );
  }
}
