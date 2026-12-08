import { createSecretKey } from "crypto";
import {SignJWT} from "jose";
import { ApiError } from "next/dist/server/api-utils";

const ISSUER=process.env.ISSUER||"http://localhost:3000"
const AUDIENCE=process.env.AUDIENCE||"http://localhost:3000"
const TOKEN_TTL=process.env.TOKEN_TTL||1*24*3600;
const JWT_SECRET = process.env.JWT_SECRET || " secret"
if(!JWT_SECRET) throw new ApiError(500,"Secret isn't configured");

const secretKey = createSecretKey(Buffer.from(JWT_SECRET))

export function issueToken(id:string):Promise<string>{
    return new SignJWT({
        role:"user"
    })
    .setProtectedHeader({
        alg: 'HS256',
        kid: 'auth-key-2026-01',
        typ: 'at+jwt' })
    .setAudience(AUDIENCE)
    .setIssuer(ISSUER)
    .setSubject(id)
    .setIssuedAt()
    .setExpirationTime(TOKEN_TTL)
    .sign(secretKey)
}