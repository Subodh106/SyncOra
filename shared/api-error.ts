import { NextResponse } from "next/server";

type ApiErrorOptions = {
  headers?: HeadersInit;
  extra?: Record<string, unknown>;
};

export class ApiError extends NextResponse {
  readonly success = false;
  readonly message: string;
  readonly data?: unknown;

  constructor(
    status: number,
    message: string,
    data?: unknown,
    options: ApiErrorOptions = {},
  ) {
    super(
      JSON.stringify({
        ...options.extra,
        success: false,
        status,
        message,
        data,
      }),
      {
        status,
        headers: {
          "Content-Type": "application/json",
          ...Object.fromEntries(new Headers(options.headers)),
        },
      },
    );
    this.message = message;
    this.data = data;
  }

  static from(error: unknown): ApiError {
    if (error instanceof ApiError) {
      return error;
    }

    return new ApiError(500, "Internal server error");
  }
}
