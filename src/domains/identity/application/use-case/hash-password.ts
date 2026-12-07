import { randomBytes, scrypt } from "crypto";

export function hashPassowrd(password:string):string{
    const salt = randomBytes(16).toString("hex");
    const hash = '';
    return hash;
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
//   const derivedKey = (await scrypt(password, salt, KEY_LENGTH)) as Buffer;
    return "ad"
//   return `scrypt$${salt}$${derivedKey.toString("hex")}`;
}