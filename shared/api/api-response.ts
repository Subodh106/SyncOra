import { NextResponse } from "next/server";

class ApiResponse<T> extends NextResponse {
  readonly success = true;
  readonly message: string;
  readonly data?: T;

  constructor(status: number, message: string, data?: T) {
    super(
      JSON.stringify({ success: true, status, message, data }),
      { status, headers: { "Content-Type": "application/json" } }
    );
    this.message = message;
    this.data = data;
  }
}

export { ApiResponse };