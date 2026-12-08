import { ApiError } from "next/dist/server/api-utils"
import bcrypt from "bcryptjs"

const COST: number = parseInt(process.env.BCRYPT_COST||"10",10)
const MAX_LENGTH = 72;
export default  function hashPassword(password:string){
    if(typeof password!=="string"||password.length==0){
        throw new ApiError(400,"Password must be non-empty");
    }
    if(Buffer.byteLength(password,"utf-16le")>MAX_LENGTH){
        throw new ApiError(400,"Password exceeds 72-byte bcrypt limit");
    }
    return bcrypt.hash(password,COST);
}