import { createSecretKey } from "crypto";
import { SignJWT } from "jose";

const ISSUER = process.env.ISSUER || "http://localhost:3000";
const AUDIENCE = process.env.AUDIENCE || "http://localhost:3000";
const TOKEN_TTL = process.env.TOKEN_TTL || "86400s"; // e.g. "1d", "12h"

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("JWT_SECRET is not configured");

console.log("ttl",TOKEN_TTL)

const secretKey = createSecretKey(JWT_SECRET, "utf-8");

export function issueToken(id: string): Promise<string> {
  return new SignJWT({ role: "user" })
    .setProtectedHeader({ alg: "HS256", kid: "auth-key-2026-01", typ: "at+jwt" })
    .setAudience(AUDIENCE)
    .setIssuer(ISSUER)
    .setSubject(id)
    .setIssuedAt(Date.now())
    .setExpirationTime(TOKEN_TTL) // duration string like "1d"
    .sign(secretKey);
}   