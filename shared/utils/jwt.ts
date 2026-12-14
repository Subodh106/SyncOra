import { createSecretKey } from "crypto";
import { jwtVerify } from "jose";
import { ApiError } from "../api/api-error";

const ISSUER = process.env.ISSUER || "http://localhost:3000";
const AUDIENCE = process.env.AUDIENCE || "http://localhost:3000";
const TOKEN_TTL = process.env.TOKEN_TTL || "86400s"; // e.g. "1d", "12h"
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("JWT_SECRET is not configured");


const secretKey = createSecretKey(JWT_SECRET, "utf-8");


export async function verifyToken(token:string):Promise<string>{
    const {payload} = await jwtVerify(token,secretKey,{
        algorithms:["HS256"],
        issuer:ISSUER,
        audience:AUDIENCE,
        requiredClaims:["sub","iat","exp"]
    });
    if(!payload.sub){
        throw new Error("Invalid subject");
    }
    const userId = payload.sub;
    return userId;
}