import { NextResponse } from "next/server";

export  function setToken(res:NextResponse,token:string):NextResponse{
    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 1 * 24 * 3600, // 1 day
    });
    return res;
}